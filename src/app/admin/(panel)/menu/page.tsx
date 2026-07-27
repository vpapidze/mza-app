import {
  createItemAction,
  createSectionAction,
  deleteItemAction,
  deleteSectionAction,
  updateItemAction,
  updateSectionAction,
} from "@/app/admin/actions";
import { fetchRawMenuSections } from "@/lib/data";

type Item = {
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
};

export default async function AdminMenuPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { error, saved } = await searchParams;
  const {
    sections,
    error: loadError,
    missingI18nColumns,
  } = await fetchRawMenuSections();

  const sorted = sections.map((s) => ({
    ...s,
    menu_items: ((s.menu_items ?? []) as Item[]).slice().sort(
      (a, b) => a.sort_order - b.sort_order,
    ),
  }));

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold">მენიუ</h1>
        <p className="mt-1 text-sm text-zinc-500">
          სექციები და კერძები სამ ენაზე (KA / EN / RU). ცარიელი EN/RU → ქართული.
        </p>
      </div>

      {missingI18nColumns && (
        <p className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          EN/RU სვეტები ჯერ არ არსებობს. Supabase SQL Editor-ში გაუშვით{" "}
          <code className="rounded bg-amber-100 px-1">supabase/i18n.sql</code>
          , შემდეგ განაახლეთ ეს გვერდი. ამ დროს ჩანს მხოლოდ ქართული ველები;
          EN/RU შენახვა შეიძლება შეცდომით დასრულდეს.
        </p>
      )}
      {saved && (
        <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          შენახულია.
        </p>
      )}
      {(error || loadError) && (
        <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error || loadError}
        </p>
      )}

      <section className="rounded-lg border border-zinc-200 bg-white p-6">
        <h2 className="font-medium">სექციის დამატება</h2>
        <form action={createSectionAction} className="mt-4 grid gap-3 sm:grid-cols-3">
          <input name="kicker" placeholder="კიკერი KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
          <input name="kicker_en" placeholder="Kicker EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
          <input name="kicker_ru" placeholder="Кикер RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
          <input name="title" placeholder="სათაური KA" required className="rounded border border-zinc-300 px-3 py-2 text-sm" />
          <input name="title_en" placeholder="Title EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
          <input name="title_ru" placeholder="Заголовок RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
          <input name="sort_order" type="number" defaultValue={sorted.length + 1} className="rounded border border-zinc-300 px-3 py-2 text-sm" />
          <button type="submit" className="rounded bg-zinc-900 px-4 py-2 text-sm text-white sm:col-span-3 sm:w-fit">
            სექციის დამატება
          </button>
        </form>
      </section>

      {sorted.map((section) => (
        <section key={section.id} className="space-y-6 rounded-lg border border-zinc-200 bg-white p-6">
          <form action={updateSectionAction} className="grid gap-3 border-b border-zinc-100 pb-6 sm:grid-cols-3">
            <input type="hidden" name="id" value={section.id} />
            <input name="kicker" defaultValue={section.kicker} placeholder="კიკერი KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="kicker_en" defaultValue={section.kicker_en ?? ""} placeholder="Kicker EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="kicker_ru" defaultValue={section.kicker_ru ?? ""} placeholder="Кикер RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="title" defaultValue={section.title} placeholder="სათაური KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="title_en" defaultValue={section.title_en ?? ""} placeholder="Title EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="title_ru" defaultValue={section.title_ru ?? ""} placeholder="Заголовок RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="sort_order" type="number" defaultValue={section.sort_order} className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <div className="flex gap-2 sm:col-span-3">
              <button type="submit" className="rounded bg-zinc-900 px-4 py-2 text-sm text-white">სექციის განახლება</button>
              <button formAction={deleteSectionAction} type="submit" className="rounded border border-red-300 px-4 py-2 text-sm text-red-700">სექციის წაშლა</button>
            </div>
          </form>

          <ul className="space-y-6">
            {section.menu_items.map((item) => (
              <li key={item.id} className="rounded border border-zinc-100 p-4">
                <form action={updateItemAction} className="grid gap-2 sm:grid-cols-3">
                  <input type="hidden" name="id" value={item.id} />
                  <textarea name="name" rows={2} defaultValue={item.name} placeholder="დასახელება KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <textarea name="name_en" rows={2} defaultValue={item.name_en ?? ""} placeholder="Name EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <textarea name="name_ru" rows={2} defaultValue={item.name_ru ?? ""} placeholder="Название RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <textarea name="description" rows={3} defaultValue={item.description} placeholder="აღწერა KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <textarea name="description_en" rows={3} defaultValue={item.description_en ?? ""} placeholder="Description EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <textarea name="description_ru" rows={3} defaultValue={item.description_ru ?? ""} placeholder="Описание RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <input name="tag" defaultValue={item.tag ?? ""} placeholder="ტეგი KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <input name="tag_en" defaultValue={item.tag_en ?? ""} placeholder="Tag EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <input name="tag_ru" defaultValue={item.tag_ru ?? ""} placeholder="Тег RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <input name="price" defaultValue={item.price} placeholder="ფასი" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <input name="image_url" defaultValue={item.image_url ?? ""} placeholder="/image.jpg" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <input name="sort_order" type="number" defaultValue={item.sort_order} className="rounded border border-zinc-300 px-3 py-2 text-sm" />
                  <div className="flex gap-2 sm:col-span-3">
                    <button type="submit" className="rounded bg-zinc-900 px-3 py-1.5 text-sm text-white">კერძის შენახვა</button>
                    <button formAction={deleteItemAction} type="submit" className="rounded border border-red-300 px-3 py-1.5 text-sm text-red-700">წაშლა</button>
                  </div>
                </form>
              </li>
            ))}
          </ul>

          <form action={createItemAction} className="grid gap-2 rounded border border-dashed border-zinc-300 p-4 sm:grid-cols-3">
            <input type="hidden" name="section_id" value={section.id} />
            <p className="text-sm font-medium sm:col-span-3">კერძის დამატება</p>
            <textarea name="name" rows={2} placeholder="დასახელება KA" required className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <textarea name="name_en" rows={2} placeholder="Name EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <textarea name="name_ru" rows={2} placeholder="Название RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <textarea name="description" rows={3} placeholder="აღწერა KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <textarea name="description_en" rows={3} placeholder="Description EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <textarea name="description_ru" rows={3} placeholder="Описание RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="tag" placeholder="ტეგი KA" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="tag_en" placeholder="Tag EN" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="tag_ru" placeholder="Тег RU" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="price" placeholder="ფასი" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="image_url" placeholder="/image.jpg" className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <input name="sort_order" type="number" defaultValue={section.menu_items.length + 1} className="rounded border border-zinc-300 px-3 py-2 text-sm" />
            <button type="submit" className="rounded bg-zinc-900 px-4 py-2 text-sm text-white sm:col-span-3 sm:w-fit">კერძის დამატება</button>
          </form>
        </section>
      ))}
    </div>
  );
}
