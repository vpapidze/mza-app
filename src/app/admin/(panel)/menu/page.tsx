import {
  createItemAction,
  createSectionAction,
  deleteItemAction,
  deleteSectionAction,
  updateItemAction,
  updateSectionAction,
} from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";

export default async function AdminMenuPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { error, saved } = await searchParams;
  const supabase = await createClient();
  const { data: sections } = await supabase
    .from("menu_sections")
    .select("id, kicker, title, sort_order, menu_items(*)")
    .order("sort_order", { ascending: true });

  const sorted = (sections ?? []).map((s) => ({
    ...s,
    menu_items: (s.menu_items ?? []).slice().sort(
      (a: { sort_order: number }, b: { sort_order: number }) =>
        a.sort_order - b.sort_order,
    ),
  }));

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold">მენიუ</h1>
        <p className="mt-1 text-sm text-zinc-500">
          სექციებისა და კერძების რედაქტირება. სურათის მისამართი შეიძლება იყოს{" "}
          <code className="font-mono">/dish.jpg</code>.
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

      <section className="rounded-lg border border-zinc-200 bg-white p-6">
        <h2 className="font-medium">სექციის დამატება</h2>
        <form
          action={createSectionAction}
          className="mt-4 grid gap-3 sm:grid-cols-4"
        >
          <input
            name="kicker"
            placeholder="01"
            className="rounded border border-zinc-300 px-3 py-2 text-sm"
          />
          <input
            name="title"
            placeholder="სათაური"
            required
            className="rounded border border-zinc-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <input
            name="sort_order"
            type="number"
            defaultValue={sorted.length + 1}
            placeholder="რიგი"
            className="rounded border border-zinc-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded bg-zinc-900 px-4 py-2 text-sm text-white sm:col-span-4 sm:w-fit"
          >
            სექციის დამატება
          </button>
        </form>
      </section>

      {sorted.map((section) => (
        <section
          key={section.id}
          className="space-y-6 rounded-lg border border-zinc-200 bg-white p-6"
        >
          <form
            action={updateSectionAction}
            className="grid gap-3 border-b border-zinc-100 pb-6 sm:grid-cols-4"
          >
            <input type="hidden" name="id" value={section.id} />
            <input
              name="kicker"
              defaultValue={section.kicker}
              className="rounded border border-zinc-300 px-3 py-2 text-sm"
            />
            <input
              name="title"
              defaultValue={section.title}
              className="rounded border border-zinc-300 px-3 py-2 text-sm sm:col-span-2"
            />
            <input
              name="sort_order"
              type="number"
              defaultValue={section.sort_order}
              className="rounded border border-zinc-300 px-3 py-2 text-sm"
            />
            <div className="flex gap-2 sm:col-span-4">
              <button
                type="submit"
                className="rounded bg-zinc-900 px-4 py-2 text-sm text-white"
              >
                სექციის განახლება
              </button>
              <button
                formAction={deleteSectionAction}
                type="submit"
                className="rounded border border-red-300 px-4 py-2 text-sm text-red-700"
              >
                სექციის წაშლა
              </button>
            </div>
          </form>

          <ul className="space-y-6">
            {section.menu_items.map(
              (item: {
                id: string;
                name: string;
                description: string;
                price: string;
                tag: string | null;
                image_url: string | null;
                sort_order: number;
              }) => (
                <li key={item.id} className="rounded border border-zinc-100 p-4">
                  <form
                    action={updateItemAction}
                    className="grid gap-2 sm:grid-cols-2"
                  >
                    <input type="hidden" name="id" value={item.id} />
                    <input
                      name="name"
                      defaultValue={item.name}
                      placeholder="დასახელება"
                      className="rounded border border-zinc-300 px-3 py-2 text-sm"
                    />
                    <input
                      name="price"
                      defaultValue={item.price}
                      placeholder="ფასი"
                      className="rounded border border-zinc-300 px-3 py-2 text-sm"
                    />
                    <textarea
                      name="description"
                      defaultValue={item.description}
                      rows={2}
                      placeholder="აღწერა"
                      className="rounded border border-zinc-300 px-3 py-2 text-sm sm:col-span-2"
                    />
                    <input
                      name="tag"
                      defaultValue={item.tag ?? ""}
                      placeholder="ტეგი"
                      className="rounded border border-zinc-300 px-3 py-2 text-sm"
                    />
                    <input
                      name="image_url"
                      defaultValue={item.image_url ?? ""}
                      placeholder="/image.jpg"
                      className="rounded border border-zinc-300 px-3 py-2 text-sm"
                    />
                    <input
                      name="sort_order"
                      type="number"
                      defaultValue={item.sort_order}
                      placeholder="რიგი"
                      className="rounded border border-zinc-300 px-3 py-2 text-sm"
                    />
                    <div className="flex gap-2 sm:col-span-2">
                      <button
                        type="submit"
                        className="rounded bg-zinc-900 px-3 py-1.5 text-sm text-white"
                      >
                        კერძის შენახვა
                      </button>
                      <button
                        formAction={deleteItemAction}
                        type="submit"
                        className="rounded border border-red-300 px-3 py-1.5 text-sm text-red-700"
                      >
                        წაშლა
                      </button>
                    </div>
                  </form>
                </li>
              ),
            )}
          </ul>

          <form
            action={createItemAction}
            className="grid gap-2 rounded border border-dashed border-zinc-300 p-4 sm:grid-cols-2"
          >
            <input type="hidden" name="section_id" value={section.id} />
            <p className="text-sm font-medium sm:col-span-2">კერძის დამატება</p>
            <input
              name="name"
              placeholder="დასახელება"
              required
              className="rounded border border-zinc-300 px-3 py-2 text-sm"
            />
            <input
              name="price"
              placeholder="ფასი"
              className="rounded border border-zinc-300 px-3 py-2 text-sm"
            />
            <textarea
              name="description"
              placeholder="აღწერა"
              rows={2}
              className="rounded border border-zinc-300 px-3 py-2 text-sm sm:col-span-2"
            />
            <input
              name="tag"
              placeholder="ტეგი"
              className="rounded border border-zinc-300 px-3 py-2 text-sm"
            />
            <input
              name="image_url"
              placeholder="/image.jpg"
              className="rounded border border-zinc-300 px-3 py-2 text-sm"
            />
            <input
              name="sort_order"
              type="number"
              defaultValue={(section.menu_items.length || 0) + 1}
              placeholder="რიგი"
              className="rounded border border-zinc-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded bg-zinc-900 px-4 py-2 text-sm text-white sm:col-span-2 sm:w-fit"
            >
              კერძის დამატება
            </button>
          </form>
        </section>
      ))}
    </div>
  );
}
