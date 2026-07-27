import type { Locale } from "@/lib/i18n";
import { menuSections as fallbackMenu } from "@/lib/menu";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import type {
  MenuSectionView,
  SiteSettings,
} from "@/lib/supabase/types";
import { pickLocalized } from "@/lib/supabase/types";

export function defaultSiteSettings(): SiteSettings {
  return {
    id: 1,
    phone: siteConfig.phone,
    phone_display: siteConfig.phoneDisplay,
    email: siteConfig.email,
    facebook: siteConfig.facebook,
    address_street: siteConfig.address.street,
    address_street_en: siteConfig.address.streetEn,
    address_street_ru: "Проспект Фарнаваза Мепе N22",
    address_city: siteConfig.address.city,
    address_city_en: siteConfig.address.cityEn,
    address_city_ru: "Тбилиси",
    address_country: siteConfig.address.country,
    address_country_en: siteConfig.address.countryEn,
    address_country_ru: "Грузия",
    hours_weekday: "ორშ – პარ · 08:00 — 23:00",
    hours_weekend: "შაბ – კვი · 09:00 — 00:00",
    map_embed_query: "Parnavaz Mepe Avenue 22, Tbilisi, Georgia",
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return defaultSiteSettings();
    return data as SiteSettings;
  } catch {
    return defaultSiteSettings();
  }
}

const MENU_SELECT_I18N =
  "id, kicker, kicker_en, kicker_ru, title, title_en, title_ru, sort_order, menu_items(*)";
const MENU_SELECT_BASE =
  "id, kicker, title, sort_order, menu_items(*)";

function isMissingColumnError(message: string | undefined): boolean {
  return Boolean(
    message &&
      (message.includes("does not exist") || message.includes("42703")),
  );
}

export type RawMenuSection = {
  id: string;
  kicker: string;
  kicker_en?: string | null;
  kicker_ru?: string | null;
  title: string;
  title_en?: string | null;
  title_ru?: string | null;
  sort_order: number;
  menu_items?: unknown[] | null;
};

/** Loads menu sections; falls back if i18n columns are not migrated yet. */
export async function fetchRawMenuSections(): Promise<{
  sections: RawMenuSection[];
  error: string | null;
  missingI18nColumns: boolean;
}> {
  const supabase = await createClient();
  const i18n = await supabase
    .from("menu_sections")
    .select(MENU_SELECT_I18N)
    .order("sort_order", { ascending: true })
    .order("sort_order", {
      referencedTable: "menu_items",
      ascending: true,
    });

  if (!i18n.error) {
    return {
      sections: (i18n.data ?? []) as RawMenuSection[],
      error: null,
      missingI18nColumns: false,
    };
  }

  if (isMissingColumnError(i18n.error.message)) {
    const base = await supabase
      .from("menu_sections")
      .select(MENU_SELECT_BASE)
      .order("sort_order", { ascending: true })
      .order("sort_order", {
        referencedTable: "menu_items",
        ascending: true,
      });

    if (base.error) {
      return {
        sections: [],
        error: base.error.message,
        missingI18nColumns: true,
      };
    }

    return {
      sections: (base.data ?? []) as RawMenuSection[],
      error: null,
      missingI18nColumns: true,
    };
  }

  return {
    sections: [],
    error: i18n.error.message,
    missingI18nColumns: false,
  };
}

function staticFallbackMenu(): MenuSectionView[] {
  return fallbackMenu.map((s, i) => ({
    id: `fallback-${i}`,
    kicker: s.kicker,
    title: s.title,
    items: s.items.map((it, j) => ({
      id: `fallback-${i}-${j}`,
      name: it.name,
      desc: it.desc,
      price: it.price,
      tag: it.tag,
      img: it.img,
    })),
  }));
}

export async function getMenuSections(
  locale: Locale = "ka",
): Promise<MenuSectionView[]> {
  try {
    const { sections, error } = await fetchRawMenuSections();

    if (error || !sections.length) {
      return staticFallbackMenu();
    }

    return sections.map((s) => ({
      id: s.id,
      kicker: pickLocalized(locale, s.kicker, s.kicker_en, s.kicker_ru),
      title: pickLocalized(locale, s.title, s.title_en, s.title_ru),
      items: ((s.menu_items ?? []) as Array<{
        id: string;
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
      }>)
        .slice()
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((it) => ({
          id: it.id,
          name: pickLocalized(locale, it.name, it.name_en, it.name_ru),
          desc: pickLocalized(
            locale,
            it.description,
            it.description_en,
            it.description_ru,
          ),
          price: it.price,
          tag:
            pickLocalized(locale, it.tag ?? "", it.tag_en, it.tag_ru) ||
            undefined,
          img: it.image_url ?? undefined,
        })),
    }));
  } catch {
    return staticFallbackMenu();
  }
}
