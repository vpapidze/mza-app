import { loginAction } from "@/app/admin/actions";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-lg border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold">ადმინ შესვლა</h1>
        <p className="mt-1 text-sm text-zinc-500">მზა · ავტორიზაცია</p>

        {error && (
          <p className="mt-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <form action={loginAction} className="mt-6 space-y-4">
          <label className="block text-sm">
            <span className="mb-1 block text-zinc-600">ელფოსტა</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-zinc-600">პაროლი</span>
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700"
          >
            შესვლა
          </button>
        </form>
      </div>
    </div>
  );
}
