-- Run in Supabase SQL Editor for the Nova 360 openings and employee portal.
-- To promote the first admin, create an account, then run the UPDATE shown in README.md.

create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(trim(name)) between 1 and 80),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.job_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  industry text not null,
  hiring_partner text not null,
  salary_text text,
  salary_note text,
  benefits text[] not null default '{}',
  eligibility text,
  locations text[] not null default '{}',
  image_url text,
  published boolean not null default false,
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.employee_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('NV-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  job_post_id uuid references public.job_posts(id) on delete set null,
  name text not null,
  email text not null,
  mobile text not null,
  industry text not null,
  experience text,
  education text,
  preferred_location text,
  skills text,
  message text not null,
  status text not null default 'New' check (status in ('New','In Review','Contacted','Shortlisted','Closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists job_posts_published_idx on public.job_posts (published, created_at desc);
create index if not exists employee_enquiries_owner_created_idx on public.employee_enquiries (created_by, created_at desc);
create index if not exists employee_enquiries_status_idx on public.employee_enquiries (status, created_at desc);

alter table public.industries enable row level security;
alter table public.job_posts enable row level security;
alter table public.employee_enquiries enable row level security;

drop policy if exists "Anyone can read active industries" on public.industries;
create policy "Anyone can read active industries" on public.industries for select to anon, authenticated using (active or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins manage industries" on public.industries;
create policy "Admins manage industries" on public.industries for all to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin') with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Anyone can view published job posts" on public.job_posts;
create policy "Anyone can view published job posts" on public.job_posts for select to anon, authenticated using (published or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins manage job posts" on public.job_posts;
create policy "Admins manage job posts" on public.job_posts for all to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin') with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Employees submit their own enquiries" on public.employee_enquiries;
create policy "Employees submit their own enquiries" on public.employee_enquiries for insert to authenticated with check (created_by = auth.uid());
drop policy if exists "Employees and admins read enquiries" on public.employee_enquiries;
create policy "Employees and admins read enquiries" on public.employee_enquiries for select to authenticated using (created_by = auth.uid() or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins update enquiry status" on public.employee_enquiries;
create policy "Admins update enquiry status" on public.employee_enquiries for update to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin') with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

grant select on public.industries to anon, authenticated;
grant insert, update on public.industries to authenticated;
grant select on public.job_posts to anon, authenticated;
grant insert, update on public.job_posts to authenticated;
grant select, insert on public.employee_enquiries to authenticated;
grant update (status) on public.employee_enquiries to authenticated;

insert into public.industries (name) values
  ('Manufacturing'), ('Automotive'), ('Engineering'), ('Construction'),
  ('Information Technology'), ('Healthcare'), ('Logistics'), ('Retail'),
  ('Hospitality'), ('Corporate'), ('Other')
on conflict (name) do nothing;
