import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/admin" className="font-semibold tracking-tight">
              მზა ადმინ
            </Link>
            <nav className="flex gap-4 text-sm text-zinc-600">
              <Link href="/admin" className="hover:text-zinc-900">
                მთავარი
              </Link>
              <Link href="/admin/menu" className="hover:text-zinc-900">
                მენიუ
              </Link>
              <Link href="/admin/translations" className="hover:text-zinc-900">
                ტექსტები
              </Link>
              <Link href="/admin/settings" className="hover:text-zinc-900">
                პარამეტრები
              </Link>
              <Link href="/" className="hover:text-zinc-900">
                საიტის ნახვა
              </Link>
            </nav>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-50"
            >
              გასვლა
            </button>
          </form>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
    </>
  );
}
