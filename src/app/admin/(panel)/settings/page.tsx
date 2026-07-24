import { updateSettingsAction } from "@/app/admin/actions";
import { getSiteSettings } from "@/lib/data";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { error, saved } = await searchParams;
  const s = await getSiteSettings();

  const fields: { name: keyof typeof s; label: string }[] = [
    { name: "phone", label: "ტელეფონი (tel ბმული)" },
    { name: "phone_display", label: "ტელეფონი (საჩვენებელი)" },
    { name: "email", label: "ელფოსტა" },
    { name: "facebook", label: "Facebook ბმული" },
    { name: "address_street", label: "ქუჩა (ქართულად)" },
    { name: "address_street_en", label: "ქუჩა (ინგლისურად)" },
    { name: "address_city", label: "ქალაქი (ქართულად)" },
    { name: "address_city_en", label: "ქალაქი (ინგლისურად)" },
    { name: "address_country", label: "ქვეყანა (ქართულად)" },
    { name: "address_country_en", label: "ქვეყანა (ინგლისურად)" },
    { name: "hours_weekday", label: "საათები · სამუშაო დღეები" },
    { name: "hours_weekend", label: "საათები · შაბათ-კვირა" },
    { name: "map_embed_query", label: "Google Maps მოთხოვნა" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">პარამეტრები</h1>
        <p className="mt-1 text-sm text-zinc-500">
          საკონტაქტო მონაცემები საიტისა და SEO-სთვის.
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

      <form
        action={updateSettingsAction}
        className="space-y-4 rounded-lg border border-zinc-200 bg-white p-6"
      >
        {fields.map((f) => (
          <label key={f.name} className="block text-sm">
            <span className="mb-1 block text-zinc-600">{f.label}</span>
            <input
              name={f.name}
              defaultValue={String(s[f.name] ?? "")}
              className="w-full rounded border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </label>
        ))}
        <button
          type="submit"
          className="rounded bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700"
        >
          პარამეტრების შენახვა
        </button>
      </form>
    </div>
  );
}
