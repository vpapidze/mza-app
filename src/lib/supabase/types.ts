import type { Locale } from "@/lib/i18n";

export type SiteSettings = {
  id: number;
  phone: string;
  phone_display: string;
  email: string;
  facebook: string;
  address_street: string;
  address_street_en: string;
  address_street_ru?: string | null;
  address_city: string;
  address_city_en: string;
  address_city_ru?: string | null;
  address_country: string;
  address_country_en: string;
  address_country_ru?: string | null;
  hours_weekday: string;
  hours_weekend: string;
  map_embed_query: string;
  updated_at?: string;
};

export type MenuItemRow = {
  id: string;
  section_id: string;
  name: string;
  name_en?: string | null;
  name_ru?: string | null;
  description: string;
  description_en?: string | null;
  description_ru?: string | null;
  price: string;
  tag: string | null;
  tag_en?: string | null;
  tag_ru?: string | null;
  image_url: string | null;
  sort_order: number;
};

export type MenuSectionRow = {
  id: string;
  kicker: string;
  kicker_en?: string | null;
  kicker_ru?: string | null;
  title: string;
  title_en?: string | null;
  title_ru?: string | null;
  sort_order: number;
  menu_items?: MenuItemRow[];
};

export type MenuSectionView = {
  id: string;
  kicker: string;
  title: string;
  items: {
    id: string;
    name: string;
    desc: string;
    price: string;
    tag?: string;
    img?: string;
  }[];
};

export function pickLocalized(
  locale: Locale,
  ka: string,
  en?: string | null,
  ru?: string | null,
): string {
  if (locale === "en" && en?.trim()) return en;
  if (locale === "ru" && ru?.trim()) return ru;
  return ka;
}

export function localizedAddress(s: SiteSettings, locale: Locale) {
  return {
    street: pickLocalized(
      locale,
      s.address_street,
      s.address_street_en,
      s.address_street_ru,
    ),
    city: pickLocalized(
      locale,
      s.address_city,
      s.address_city_en,
      s.address_city_ru,
    ),
    country: pickLocalized(
      locale,
      s.address_country,
      s.address_country_en,
      s.address_country_ru,
    ),
  };
}
