create extension if not exists pgcrypto;
create table if not exists public.loan_applications (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  network text not null check (network in ('MTN MoMo','Orange Money')),
  amount integer not null check (amount between 1000 and 300000),
  purpose text not null,
  duration_days integer not null check (duration_days in (15,30,60,90)),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.loan_applications enable row level security;
-- No public table policies: all database access is performed server-side using the service role key.
