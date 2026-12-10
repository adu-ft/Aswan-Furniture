-- Run this in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/pnxoqswelandysjvpbpt/sql/new

create table if not exists public.customer_leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  phone text not null,
  source text not null default 'welcome_popup',
  page_url text,
  created_at timestamptz not null default now()
);

alter table public.customer_leads
  add column if not exists name text;

create index if not exists customer_leads_created_at_idx
  on public.customer_leads (created_at desc);

-- Enable Row Level Security
alter table public.customer_leads enable row level security;

-- Grant table privileges required alongside RLS policies
grant usage on schema public to anon, authenticated;
grant insert on table public.customer_leads to anon, authenticated;
grant select, delete on table public.customer_leads to authenticated;

-- Allow website visitors (anon / authenticated) to submit their phone number
drop policy if exists "Allow public lead inserts" on public.customer_leads;
create policy "Allow public lead inserts"
  on public.customer_leads
  for insert
  to anon, authenticated
  with check (char_length(trim(phone)) >= 10);

-- Allow only authenticated admin users (app_metadata.role = 'admin') to view & delete leads
drop policy if exists "Allow admin lead reads" on public.customer_leads;
create policy "Allow admin lead reads"
  on public.customer_leads
  for select
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Allow admin lead deletes" on public.customer_leads;
create policy "Allow admin lead deletes"
  on public.customer_leads
  for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- Private admin credentials store (not exposed via Data API)
create schema if not exists private;

create table if not exists private.admin_credentials (
  username text primary key,
  password_hash text not null,
  updated_at timestamptz not null default now()
);

alter table private.admin_credentials enable row level security;

-- Seed or rotate admin password in SQL Editor (replace CHANGE_ME before running):
-- insert into private.admin_credentials (username, password_hash)
-- values ('admin', extensions.crypt('CHANGE_ME', extensions.gen_salt('bf')))
-- on conflict (username) do update
--   set password_hash = excluded.password_hash, updated_at = now();

create or replace function public.admin_get_leads(
  p_username text,
  p_password text
)
returns table (
  id uuid,
  name text,
  phone text,
  source text,
  page_url text,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from private.admin_credentials c
    where c.username = trim(coalesce(p_username, ''))
      and c.password_hash = extensions.crypt(coalesce(p_password, ''), c.password_hash)
  ) then
    raise exception 'Invalid username or password' using errcode = '42501';
  end if;

  return query
    select l.id, l.name, l.phone, l.source, l.page_url, l.created_at
    from public.customer_leads l
    order by l.created_at desc
    limit 1000;
end;
$$;

grant execute on function public.admin_get_leads(text, text) to anon, authenticated;

-- Storefront product catalog & gallery metadata (public read-only for visitors)
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null check (category in ('Living', 'Bedroom', 'Storage', 'Dining')),
  subcategories text[] not null default '{}'::text[],
  wood text not null,
  price integer not null check (price > 0),
  compare_at_price integer not null check (compare_at_price >= price),
  image_url text not null,
  gallery_urls jsonb not null default '[]'::jsonb,
  variants jsonb not null default '[]'::jsonb,
  tag text,
  dimensions text not null,
  lead_time text not null,
  description text not null,
  display_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_display_order_idx
  on public.products (category, display_order);

alter table public.products enable row level security;

grant usage on schema public to anon, authenticated;
grant select on table public.products to anon, authenticated;
grant all on table public.products to service_role;

drop policy if exists "Allow public catalog reads" on public.products;
create policy "Allow public catalog reads"
  on public.products
  for select
  to anon, authenticated
  using (true);

