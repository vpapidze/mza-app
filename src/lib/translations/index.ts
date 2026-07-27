import type { Locale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";
import { translationDefaults } from "./defaults";
import { translationDefaultsEn } from "./defaults-en";
import { translationDefaultsRu } from "./defaults-ru";

export type Translations = Record<string, string>;

const defaultsByLocale: Record<Locale, Record<string, string>> = {
  ka: translationDefaults,
  en: translationDefaultsEn,
  ru: translationDefaultsRu,
};

export async function getTranslations(
  locale: Locale = "ka",
): Promise<Translations> {
  const merged: Translations = {
    ...translationDefaults,
    ...defaultsByLocale[locale],
  };

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("translations")
      .select("key, value_ka, value_en, value_ru, value");

    if (error || !data) return merged;

    for (const row of data) {
      if (!row.key) continue;
      const fromLocale =
        locale === "en"
          ? row.value_en
          : locale === "ru"
            ? row.value_ru
            : row.value_ka;
      // legacy single `value` column as ka fallback
      const ka = row.value_ka || row.value || "";
      const chosen = (fromLocale && String(fromLocale).trim()) || ka;
      if (chosen) merged[row.key] = chosen;
    }
  } catch {
    // defaults
  }

  return merged;
}

export function t(
  translations: Translations,
  key: string,
  vars?: Record<string, string | number>,
): string {
  let value =
    translations[key] ??
    translationDefaults[key] ??
    key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      value = value.replaceAll(`{${k}}`, String(v));
    }
  }
  return value;
}

export type TranslationRow = {
  key: string;
  value_ka: string;
  value_en: string;
  value_ru: string;
};
