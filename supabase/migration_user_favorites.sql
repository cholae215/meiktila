-- Per-account saved attractions. Run after schema.sql and seed.sql.
create table if not exists public.user_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  attraction_id bigint not null references public.attractions(attraction_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, attraction_id)
);

alter table public.user_favorites enable row level security;
drop policy if exists "Users manage their own favorites" on public.user_favorites;
create policy "Users manage their own favorites" on public.user_favorites
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

grant select, insert, delete on public.user_favorites to authenticated;
