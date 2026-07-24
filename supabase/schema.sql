-- Run this in Supabase SQL Editor (Dashboard → SQL → New query)

create extension if not exists "pgcrypto";

-- Site settings (single row)
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  phone text not null default '',
  phone_display text not null default '',
  email text not null default '',
  facebook text not null default '',
  address_street text not null default '',
  address_street_en text not null default '',
  address_city text not null default '',
  address_city_en text not null default '',
  address_country text not null default '',
  address_country_en text not null default '',
  hours_weekday text not null default 'ორშ – პარ · 08:00 — 23:00',
  hours_weekend text not null default 'შაბ – კვი · 09:00 — 00:00',
  map_embed_query text not null default 'Parnavaz Mepe Avenue 22, Tbilisi, Georgia',
  updated_at timestamptz not null default now()
);

-- Menu
create table if not exists public.menu_sections (
  id uuid primary key default gen_random_uuid(),
  kicker text not null default '',
  title text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.menu_sections(id) on delete cascade,
  name text not null,
  description text not null default '',
  price text not null default '',
  tag text,
  image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists menu_sections_sort_idx on public.menu_sections (sort_order);
create index if not exists menu_items_section_sort_idx on public.menu_items (section_id, sort_order);

-- RLS
alter table public.site_settings enable row level security;
alter table public.menu_sections enable row level security;
alter table public.menu_items enable row level security;

-- Public read
drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read menu_sections" on public.menu_sections;
create policy "Public read menu_sections"
  on public.menu_sections for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read menu_items" on public.menu_items;
create policy "Public read menu_items"
  on public.menu_items for select
  to anon, authenticated
  using (true);

-- Authenticated write
drop policy if exists "Auth write site_settings" on public.site_settings;
create policy "Auth write site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Auth write menu_sections" on public.menu_sections;
create policy "Auth write menu_sections"
  on public.menu_sections for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Auth write menu_items" on public.menu_items;
create policy "Auth write menu_items"
  on public.menu_items for all
  to authenticated
  using (true)
  with check (true);

-- Seed settings
insert into public.site_settings (
  id, phone, phone_display, email, facebook,
  address_street, address_street_en, address_city, address_city_en,
  address_country, address_country_en, map_embed_query
) values (
  1,
  '+995551588522',
  '+995 551 58 85 22',
  'beqapapidze92@gmail.com',
  'https://www.facebook.com/profile.php?id=61592118841230',
  'ფარნავაზ მეფის გამზირი N22',
  'Parnavaz Mepe Avenue 22',
  'თბილისი',
  'Tbilisi',
  'საქართველო',
  'Georgia',
  'Parnavaz Mepe Avenue 22, Tbilisi, Georgia'
) on conflict (id) do nothing;
