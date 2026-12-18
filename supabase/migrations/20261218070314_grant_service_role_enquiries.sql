-- Allow Supabase secret / service_role server key to insert and manage contact enquiries
grant usage on schema public to service_role;
grant all on table public.enquiries to service_role;

-- Ensure browser-facing roles cannot read or tamper with client enquiries directly
revoke all on table public.enquiries from anon, authenticated;
