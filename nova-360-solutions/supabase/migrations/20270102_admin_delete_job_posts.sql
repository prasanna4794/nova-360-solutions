-- Allow authenticated admins to delete job openings.
-- The existing "Admins manage job posts" RLS policy limits deletes to admins.
grant delete on table public.job_posts to authenticated;
