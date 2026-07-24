import { updateTranslationsAction } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";
import {
  translationDefaults,
  translationGroups,
} from "@/lib/translations/defaults";

export default async function AdminTranslationsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; group?: string }>;
}) {
  const { error, saved, group: groupParam } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("translations").select("key, value");

  const current: Record<string, string> = { ...translationDefaults };
  for (const row of data ?? []) {
    if (row.key) current[row.key] = row.value ?? "";
  }

  const activeGroup =
    translationGroups.find((g) => g.id === groupParam) ?? translationGroups[0];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">ტექსტები</h1>
        <p className="mt-1 text-sm text-zinc-500">
          საიტის ყველა ტექსტის რედაქტირება. ხაზგასმისთვის გამოიყენეთ{" "}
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
        className="space-y-6 rounded-lg border border-zinc-200 bg-white p-6"
      >
        <h2 className="text-lg font-medium">{activeGroup.title}</h2>
        {activeGroup.keys.map((key) => (
          <label key={key} className="block text-sm">
            <span className="mb-1 block font-mono text-xs text-zinc-500">
              {key}
            </span>
            <input type="hidden" name="key" value={key} />
            <textarea
              name="value"
              rows={Math.min(
                8,
                Math.max(3, Math.ceil((current[key]?.length ?? 0) / 60)),
              )}
              defaultValue={current[key] ?? ""}
              className="w-full rounded border border-zinc-300 px-3 py-2 font-sans text-sm leading-relaxed outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </label>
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
