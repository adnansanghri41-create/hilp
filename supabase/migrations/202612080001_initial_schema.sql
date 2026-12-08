-- Hilal Invest initial schema.
-- This migration creates application records only. It does not move money,
-- calculate returns, or connect to a brokerage/payment provider.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'investor' check (role in ('investor', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  asset_type text not null,
  currency text not null default 'PKR',
  principal numeric(18,2) not null default 0 check (principal >= 0),
  status text not null default 'pending' check (status in ('pending', 'active', 'matured', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  portfolio_id uuid references public.portfolios(id) on delete set null,
  transaction_type text not null check (transaction_type in ('deposit', 'withdrawal', 'profit', 'fee', 'adjustment')),
  amount numeric(18,2) not null check (amount > 0),
  currency text not null default 'PKR',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'cancelled')),
  reference text unique,
  description text,
  created_at timestamptz not null default now()
);

create index if not exists portfolios_user_id_idx on public.portfolios(user_id);
create index if not exists transactions_user_id_created_at_idx on public.transactions(user_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.portfolios enable row level security;
alter table public.transactions enable row level security;

-- Profiles: users can read their own profile and update only contact fields.
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles
for select to authenticated
using (id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "Admins read all profiles" on public.profiles;
create policy "Admins read all profiles" on public.profiles
for select to authenticated
using ((select public.is_admin()));

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- Restrict writable profile columns so users cannot promote themselves.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, phone) on public.profiles to authenticated;

-- Investor records are read-only through the client API. Trusted, audited
-- server workflows can be added later for authorized administrative actions.
drop policy if exists "Users read own portfolios" on public.portfolios;
create policy "Users read own portfolios" on public.portfolios
for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "Users read own transactions" on public.transactions;
create policy "Users read own transactions" on public.transactions
for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_admin()));

revoke all on public.portfolios from anon, authenticated;
revoke all on public.transactions from anon, authenticated;
grant select on public.portfolios to authenticated;
grant select on public.transactions to authenticated;

grant execute on function public.is_admin() to authenticated;
