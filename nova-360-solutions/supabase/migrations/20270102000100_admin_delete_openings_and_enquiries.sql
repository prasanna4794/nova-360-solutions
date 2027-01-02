-- Enable deletes for authenticated administrators only.
-- Keep older employee enquiry tables compatible with the optional resume flow.
alter table public.employee_enquiries
  add column if not exists resume_path text;

grant delete on table public.job_posts to authenticated;
grant delete on table public.employee_enquiries to authenticated;

drop policy if exists "Admins delete job posts" on public.job_posts;
create policy "Admins delete job posts"
on public.job_posts
for delete
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins delete enquiries" on public.employee_enquiries;
create policy "Admins delete enquiries"
on public.employee_enquiries
for delete
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
