import { createClient } from "@/lib/supabase/server";
import { translationDefaults } from "./defaults";

export type Translations = Record<string, string>;

export async function getTranslations(): Promise<Translations> {
  const merged = { ...translationDefaults };
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("translations").select("key, value");
    if (error || !data) return merged;
    for (const row of data) {
      if (row.key && typeof row.value === "string") {
        merged[row.key] = row.value;
      }
    }
  } catch {
    // fall back to defaults
  }
  return merged;
}

export function t(
  translations: Translations,
  key: string,
  vars?: Record<string, string | number>,
): string {
  let value = translations[key] ?? translationDefaults[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      value = value.replaceAll(`{${k}}`, String(v));
    }
  }
  return value;
}
