import { updateSettingsAction } from "@/app/admin/actions";
import { getSiteSettings } from "@/lib/data";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { error, saved } = await searchParams;
  const s = await getSiteSettings();

  const fields: { name: string; label: string; value: string }[] = [
    { name: "phone", label: "ტელეფონი (tel ბმული)", value: s.phone },
    {
      name: "phone_display",
      label: "ტელეფონი (საჩვენებელი)",
      value: s.phone_display,
    },
    { name: "email", label: "ელფოსტა", value: s.email },
    { name: "facebook", label: "Facebook ბმული", value: s.facebook },
    {
      name: "address_street",
      label: "ქუჩა · ქართული",
      value: s.address_street,
    },
    {
      name: "address_street_en",
      label: "ქუჩა · English",
      value: s.address_street_en,
    },
    {
      name: "address_street_ru",
      label: "ქუჩა · Русский",
      value: s.address_street_ru ?? "",
    },
    { name: "address_city", label: "ქალაქი · ქართული", value: s.address_city },
    {
      name: "address_city_en",
      label: "ქალაქი · English",
      value: s.address_city_en,
    },
    {
      name: "address_city_ru",
      label: "ქალაქი · Русский",
      value: s.address_city_ru ?? "",
    },
    {
      name: "address_country",
      label: "ქვეყანა · ქართული",
      value: s.address_country,
    },
    {
      name: "address_country_en",
      label: "ქვეყანა · English",
      value: s.address_country_en,
    },
    {
      name: "address_country_ru",
      label: "ქვეყანა · Русский",
      value: s.address_country_ru ?? "",
    },
    {
      name: "hours_weekday",
      label: "საათები · სამუშაო დღეები",
      value: s.hours_weekday,
    },
    {
      name: "hours_weekend",
      label: "საათები · შაბათ-კვირა",
      value: s.hours_weekend,
    },
    {
      name: "map_embed_query",
      label: "Google Maps მოთხოვნა",
      value: s.map_embed_query,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">პარამეტრები</h1>
        <p className="mt-1 text-sm text-zinc-500">
          საკონტაქტო მონაცემები სამ ენაზე (მისამართი).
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
            <textarea
              name={f.name}
              rows={2}
              defaultValue={f.value}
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
