-- Multi-language migration. Run in Supabase SQL Editor AFTER using EN/RU.

-- Translations: add locale columns
alter table public.translations
  add column if not exists value_ka text,
  add column if not exists value_en text,
  add column if not exists value_ru text;

update public.translations
set value_ka = coalesce(nullif(value_ka, ''), value, '')
where value_ka is null or value_ka = '';

-- Menu sections
alter table public.menu_sections
  add column if not exists title_en text,
  add column if not exists title_ru text,
  add column if not exists kicker_en text,
  add column if not exists kicker_ru text;

-- Menu items
alter table public.menu_items
  add column if not exists name_en text,
  add column if not exists name_ru text,
  add column if not exists description_en text,
  add column if not exists description_ru text,
  add column if not exists tag_en text,
  add column if not exists tag_ru text;

-- Site settings (RU address)
alter table public.site_settings
  add column if not exists address_street_ru text default '',
  add column if not exists address_city_ru text default '',
  add column if not exists address_country_ru text default '';

update public.site_settings
set
  address_street_ru = coalesce(nullif(address_street_ru, ''), 'Проспект Фарнаваза Мепе N22'),
  address_city_ru = coalesce(nullif(address_city_ru, ''), 'Тбилиси'),
  address_country_ru = coalesce(nullif(address_country_ru, ''), 'Грузия')
where id = 1;
