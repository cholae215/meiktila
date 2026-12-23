# Supabase setup

The site shows the DOCX-backed places that have real photos in local demo mode until the project URL and public anon key are filled in. Photo-less listings are excluded. Local changes and messages stay in that browser only.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run `schema.sql`, then run `seed.sql`. Run `add_new_venues.sql` to persist curated venues, refresh corrected map pins, and update the Meiktila Lake image and Tea For You description. Re-run it after location or catalogue corrections. The site also displays curated local venues when their rows are not in Supabase yet.
3. Run `migration_login.sql`, `migration_v2.sql`, and `migration_user_favorites.sql` in the SQL Editor. They configure authenticated feedback, account profiles, and per-user saved places. If sign-up reports that registration needs setup, rerun `migration_v2.sql`; it creates the profile trigger and username/phone availability RPCs, then refreshes the API schema cache.
4. In `js/supabase-config.js`, set `url` to the project URL and `anonKey` to the project's public anon key.
5. In Supabase Authentication settings, enable public sign-ups and require email confirmation. There are no preset administrator credentials; create each administrator account yourself in Authentication → Users with a password you choose and `username`, `full_name`, and a valid `phone` set in user metadata.
6. Add the administrator user to the allowlist from the SQL Editor, replacing the email:

   ```sql
   insert into public.admin_users (user_id, email)
   select id, email
   from auth.users
   where lower(email) = lower('admin@example.com')
   on conflict (user_id) do update set email = excluded.email;
   ```

7. Deploy both username-based login functions and set their shared private secret:

   ```sh
   supabase functions deploy admin-login --no-verify-jwt
   supabase functions deploy user-login --no-verify-jwt
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

   `SUPABASE_URL` and `SUPABASE_ANON_KEY` are available to the hosted function. Keep the service-role key in function secrets only; never add it to the browser config.
8. Serve the site over HTTPS and test public browsing, account registration, username/password sign-in, favorite saving, contact submissions, and an allowlisted admin login.

Only the public anon key belongs in the browser config. Never put a service-role key in the site. Row-level security in `schema.sql` allows public reads and restricts catalog edits and inbox access to allowlisted administrators. The contact form stores feedback in Supabase; it does not email an office. Add CAPTCHA or equivalent abuse protection before using it on a public production site.

The local demo administrator is only a convenience for testing on one device; it is not a production authentication system. Use Supabase Auth and the `admin_users` allowlist for a deployed site.

## v2 upgrade
Run `migration_v2.sql` once. It adds the `profiles` table (unique username, email and phone), an automatic profile trigger, live availability checks, and admin-only functions used by `users.html`. Accounts created before v2 have no profile row; ask those users to re-register or insert profiles for them manually.
