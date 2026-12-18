-- Run this SQL once inside your Supabase project's SQL Editor
-- (https://supabase.com/dashboard -> SQL Editor -> New query)

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  full_name text not null,
  company text,
  email text not null,
  phone text not null,
  service text not null,
  timeline text not null,
  description text not null,
  budget text,
  reference_links text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

-- Lock down public/anon access; server API uses SUPABASE_SERVICE_ROLE_KEY
alter table public.enquiries enable row level security;

grant usage on schema public to service_role;
grant all on table public.enquiries to service_role;
revoke all on table public.enquiries from anon, authenticated;
