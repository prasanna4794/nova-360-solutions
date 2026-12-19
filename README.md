# Nova 360 Solutions

React + Vite website with public career openings and separate admin and employee portals backed by Supabase.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Backend setup

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in its SQL Editor. It creates industries, job posts, employee enquiries and access policies, and inserts starter industries.
2. Enable email signups in Supabase Authentication. Set the site URL and allowed redirect URLs for the local Vite address and production domain. Choose whether users need to confirm their email before signing in.
3. Copy `.env.example` to `.env.local` and add the Supabase project URL and **publishable key**. Never expose a secret/service-role key in a `VITE_` variable.
4. Create the first account at `/employee`. Promote that account in the Supabase SQL Editor with the query below (replace the email), then sign out and sign in at `/admin`:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'admin@example.com';
```

5. For local development set the environment values in `.env.local`. In Vercel, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` under Project Settings → Environment Variables and redeploy. Keep GoDaddy DNS pointed at Vercel and add the domain to Supabase Auth's allowed URLs.

## Separate user paths

- `/admin`: create, edit, publish, and unpublish career openings; manage industries; review employee enquiries and update their statuses.
- `/employee`: create an employee account, sign in, and track enquiry reference numbers and statuses.
- Public website: published job cards load dynamically under Current Openings. Employees can start an enquiry from a card or the enquiry form. The selected role and industry are attached to the enquiry.

Supabase row-level security limits employees to their own enquiry records and allows only admins to manage job posts, industries, and enquiry statuses. Admin permissions use protected Supabase `app_metadata`; regular signups cannot self-assign the admin role.

Job card artwork is currently entered as an image URL in the admin form. A managed upload flow can be added using Supabase Storage if desired. Email notifications and candidate resume uploads are not configured in this initial version.
