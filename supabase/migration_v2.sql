-- Run once in Supabase > SQL Editor (after schema.sql, seed.sql, migration_login.sql)
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null, username text not null, email text not null, phone text not null,
  is_active boolean not null default true, created_at timestamptz not null default now(),
  constraint profiles_username_fmt check (username ~ '^[A-Za-z0-9_]{3,20}$'),
  constraint profiles_phone_fmt check (phone ~ '^\+?[0-9]{7,15}$')
);
create unique index if not exists profiles_username_key on public.profiles (lower(username));
create unique index if not exists profiles_phone_key on public.profiles (phone);
create unique index if not exists profiles_email_key on public.profiles (lower(email));
alter table public.profiles enable row level security;
drop policy if exists "Own profile" on public.profiles;
create policy "Own profile" on public.profiles for select to authenticated using (user_id = (select auth.uid()));

-- Create the profile automatically on sign-up; unique/format rules are enforced by the database.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (user_id, full_name, username, email, phone)
  values (new.id, trim(coalesce(new.raw_user_meta_data->>'full_name','')), trim(coalesce(new.raw_user_meta_data->>'username','')),
          new.email, regexp_replace(coalesce(new.raw_user_meta_data->>'phone',''), '[ -]', '', 'g'));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Live availability checks for the sign-up form
create or replace function public.username_available(u text) returns boolean language sql stable security definer set search_path = '' as
$$ select not exists (select 1 from public.profiles where lower(username) = lower(trim(u))) $$;
create or replace function public.phone_available(p text) returns boolean language sql stable security definer set search_path = '' as
$$ select not exists (select 1 from public.profiles where phone = regexp_replace(p, '[ -]', '', 'g')) $$;
grant execute on function public.username_available(text), public.phone_available(text) to anon, authenticated;

-- Admin-only user management
create or replace function public.admin_list_users() returns table (user_id uuid, full_name text, username text, email text, phone text, is_active boolean, is_admin boolean, created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_site_admin() then raise exception 'Administrators only'; end if;
  return query select p.user_id, p.full_name, p.username, p.email, p.phone, p.is_active,
    exists (select 1 from public.admin_users a where a.user_id = p.user_id), p.created_at
  from public.profiles p order by p.created_at desc;
end $$;
create or replace function public.admin_set_user_active(uid uuid, active boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_site_admin() then raise exception 'Administrators only'; end if;
  update public.profiles set is_active = active where user_id = uid;
end $$;
create or replace function public.admin_set_user_role(uid uuid, make_admin boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_site_admin() then raise exception 'Administrators only'; end if;
  if uid = (select auth.uid()) then raise exception 'You cannot change your own role'; end if;
  if make_admin then insert into public.admin_users (user_id, email) select id, email from auth.users where id = uid on conflict (user_id) do nothing;
  else delete from public.admin_users where user_id = uid; end if;
end $$;
revoke all on function public.admin_list_users(), public.admin_set_user_active(uuid, boolean), public.admin_set_user_role(uuid, boolean) from public, anon;
grant execute on function public.admin_list_users(), public.admin_set_user_active(uuid, boolean), public.admin_set_user_role(uuid, boolean) to authenticated;

-- Disabled accounts cannot send inquiries
drop policy if exists "Signed-in users can submit inquiries" on public.contact_messages;
create policy "Signed-in users can submit inquiries" on public.contact_messages for insert to authenticated with check (
  not exists (select 1 from public.profiles where user_id = (select auth.uid()) and not is_active) and
  length(trim(sender_name)) between 1 and 120 and sender_email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' and
  length(trim(subject)) between 1 and 200 and length(trim(message)) between 1 and 10000);


-- Remove the six listings requested for deletion from existing Supabase data.
delete from public.nearby_places where source_key in (
  'gold-garden-restaurant', 'feel-express-restaurant', 'mr-lin-cafe',
  'meiktila-resort-hotel', 'mingalar-htila-hotel', 'honey-hotel'
);
delete from public.attractions where source_key in (
  'gold-garden-restaurant', 'feel-express-restaurant', 'mr-lin-cafe',
  'meiktila-resort-hotel', 'mingalar-htila-hotel', 'honey-hotel'
);

-- Correct the Shwe Myin Tin Pagoda location to the Meiktila-specific Plus Code area.
update public.attractions set latitude = 20.8720645, longitude = 95.8681799, address = 'VVC9+R7F၊ မိတ္ထီလာကန်အရှေ့ဘက် မင်းဝံတောင်ကုန်းပေါ်', location_note = 'Pin based on the Meiktila-specific place reference; exact entrance should be confirmed locally.' where source_key = 'shwe-myin-tin-pagoda';

notify pgrst, 'reload schema';
