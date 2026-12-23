-- Run once in Supabase → SQL Editor.
-- 1) Only signed-in users may send contact messages (enforced in the database, not just the page).
drop policy if exists "Visitors can submit inquiries" on public.contact_messages;
drop policy if exists "Signed-in users can submit inquiries" on public.contact_messages;
create policy "Signed-in users can submit inquiries" on public.contact_messages
  for insert to authenticated with check (
    length(trim(sender_name)) between 1 and 120 and
    length(trim(sender_email)) between 3 and 254 and
    sender_email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' and
    length(trim(subject)) between 1 and 200 and
    length(trim(message)) between 1 and 10000
  );
revoke insert on public.contact_messages from anon;

-- 2) Let each signed-in user read their own row in admin_users (used to show the Administrator role).
drop policy if exists "Users can read own admin row" on public.admin_users;
create policy "Users can read own admin row" on public.admin_users
  for select to authenticated using (user_id = auth.uid());
grant select on public.admin_users to authenticated;
