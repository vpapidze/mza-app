import { menuSections as fallbackMenu } from "@/lib/menu";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import type {
  MenuSectionView,
  SiteSettings,
} from "@/lib/supabase/types";

export function defaultSiteSettings(): SiteSettings {
  return {
    id: 1,
    phone: siteConfig.phone,
    phone_display: siteConfig.phoneDisplay,
    email: siteConfig.email,
    facebook: siteConfig.facebook,
    address_street: siteConfig.address.street,
    address_street_en: siteConfig.address.streetEn,
    address_city: siteConfig.address.city,
    address_city_en: siteConfig.address.cityEn,
    address_country: siteConfig.address.country,
    address_country_en: siteConfig.address.countryEn,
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

export async function getMenuSections(): Promise<MenuSectionView[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("menu_sections")
      .select("id, kicker, title, sort_order, menu_items(*)")
      .order("sort_order", { ascending: true })
      .order("sort_order", {
        referencedTable: "menu_items",
        ascending: true,
      });

    if (error || !data?.length) {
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

    return data.map((s) => ({
      id: s.id,
      kicker: s.kicker,
      title: s.title,
      items: (s.menu_items ?? [])
        .slice()
        .sort(
          (a: { sort_order: number }, b: { sort_order: number }) =>
            a.sort_order - b.sort_order,
        )
        .map(
          (it: {
            id: string;
            name: string;
            description: string;
            price: string;
            tag: string | null;
            image_url: string | null;
          }) => ({
            id: it.id,
            name: it.name,
            desc: it.description,
            price: it.price,
            tag: it.tag ?? undefined,
            img: it.image_url ?? undefined,
          }),
        ),
    }));
  } catch {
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
}
