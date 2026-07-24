import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ count: sectionCount }, { count: itemCount }] = await Promise.all([
    supabase.from("menu_sections").select("*", { count: "exact", head: true }),
    supabase.from("menu_items").select("*", { count: "exact", head: true }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">მთავარი</h1>
        <p className="mt-1 text-sm text-zinc-500">
          შესული ხართ როგორც {user?.email}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/menu"
          className="rounded-lg border border-zinc-200 bg-white p-6 hover:border-zinc-400"
        >
          <p className="text-sm text-zinc-500">მენიუს სექციები</p>
          <p className="mt-2 text-3xl font-semibold">{sectionCount ?? 0}</p>
          <p className="mt-1 text-sm text-zinc-500">
            სულ {itemCount ?? 0} კერძი
          </p>
        </Link>
        <Link
          href="/admin/translations"
          className="rounded-lg border border-zinc-200 bg-white p-6 hover:border-zinc-400"
        >
          <p className="text-sm text-zinc-500">ტექსტები</p>
          <p className="mt-2 text-lg font-medium">საიტის ყველა ტექსტი</p>
          <p className="mt-1 text-sm text-zinc-500">რედაქტირება →</p>
        </Link>
        <Link
          href="/admin/settings"
          className="rounded-lg border border-zinc-200 bg-white p-6 hover:border-zinc-400"
        >
          <p className="text-sm text-zinc-500">საიტის პარამეტრები</p>
          <p className="mt-2 text-lg font-medium">ტელეფონი, მისამართი, საათები</p>
          <p className="mt-1 text-sm text-zinc-500">კონტაქტის რედაქტირება →</p>
        </Link>
      </div>

      {(sectionCount === 0 || sectionCount === null) && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          მენიუ ჯერ ცარიელია. გაუშვით{" "}
          <code className="font-mono">supabase/schema.sql</code> და{" "}
          <code className="font-mono">supabase/seed.sql</code> Supabase SQL
          Editor-ში, შემდეგ შექმენით Auth მომხმარებელი შესვლისთვის.
        </div>
      )}
    </div>
  );
}
