import { updateTranslationsAction } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";
import {
  translationDefaults,
  translationGroups,
} from "@/lib/translations/defaults";
import { translationDefaultsEn } from "@/lib/translations/defaults-en";
import { translationDefaultsRu } from "@/lib/translations/defaults-ru";

export default async function AdminTranslationsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; group?: string }>;
}) {
  const { error, saved, group: groupParam } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase
    .from("translations")
    .select("key, value, value_ka, value_en, value_ru");

  const currentKa: Record<string, string> = { ...translationDefaults };
  const currentEn: Record<string, string> = { ...translationDefaultsEn };
  const currentRu: Record<string, string> = { ...translationDefaultsRu };

  for (const row of data ?? []) {
    if (!row.key) continue;
    currentKa[row.key] = row.value_ka || row.value || currentKa[row.key] || "";
    currentEn[row.key] = row.value_en || currentEn[row.key] || "";
    currentRu[row.key] = row.value_ru || currentRu[row.key] || "";
  }

  const activeGroup =
    translationGroups.find((g) => g.id === groupParam) ?? translationGroups[0];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">ტექსტები</h1>
        <p className="mt-1 text-sm text-zinc-500">
          სამი ენა: ქართული (ნაგულისხმევი), English, Русский. ხაზგასმა:{" "}
          <code className="font-mono">*ტექსტი*</code>. ცვლადები:{" "}
          <code className="font-mono">{"{year}"}</code>,{" "}
          <code className="font-mono">{"{address}"}</code>.
        </p>
      </div>

      {saved && (
        <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          შენახულია.
        </p>
      )}
      {error && (
        <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {translationGroups.map((g) => (
          <a
            key={g.id}
            href={`/admin/translations?group=${g.id}`}
            className={
              g.id === activeGroup.id
                ? "rounded bg-zinc-900 px-3 py-1.5 text-sm text-white"
                : "rounded border border-zinc-300 px-3 py-1.5 text-sm hover:bg-white"
            }
          >
            {g.title}
          </a>
        ))}
      </div>

      <form
        action={updateTranslationsAction}
        className="space-y-8 rounded-lg border border-zinc-200 bg-white p-6"
      >
        <h2 className="text-lg font-medium">{activeGroup.title}</h2>
        {activeGroup.keys.map((key) => (
          <div key={key} className="space-y-3 border-b border-zinc-100 pb-6">
            <p className="font-mono text-xs text-zinc-500">{key}</p>
            <input type="hidden" name="key" value={key} />
            {(
              [
                ["value_ka", "ქართული (KA)", currentKa[key] ?? ""],
                ["value_en", "English (EN)", currentEn[key] ?? ""],
                ["value_ru", "Русский (RU)", currentRu[key] ?? ""],
              ] as const
            ).map(([name, label, val]) => (
              <label key={name} className="block text-sm">
                <span className="mb-1 block text-zinc-600">{label}</span>
                <textarea
                  name={name}
                  rows={Math.min(8, Math.max(3, Math.ceil(val.length / 60)))}
                  defaultValue={val}
                  className="w-full rounded border border-zinc-300 px-3 py-2 text-sm leading-relaxed outline-none focus:ring-2 focus:ring-zinc-400"
                />
              </label>
            ))}
          </div>
        ))}
        <button
          type="submit"
          className="rounded bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700"
        >
          ჯგუფის შენახვა
        </button>
      </form>
    </div>
  );
}
