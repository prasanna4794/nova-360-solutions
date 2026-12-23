-- Allow authenticated admin accounts to delete employee enquiries.
-- Row-level security keeps this limited to users with app_metadata.role = admin.
grant delete on table public.employee_enquiries to authenticated;

drop policy if exists "Admins delete enquiries" on public.employee_enquiries;
create policy "Admins delete enquiries"
on public.employee_enquiries
for delete
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
