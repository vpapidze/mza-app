import Link from "next/link";
import { defaultLocale, localizedPath } from "@/lib/i18n";
import { getTranslations, t } from "@/lib/translations";

export default async function NotFound() {
  const locale = defaultLocale;
  const tr = await getTranslations(locale);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-gold">
          {t(tr, "notFound.code")}
        </p>
        <h1 className="mt-4 font-display text-5xl text-foreground">
          {t(tr, "notFound.title")}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {t(tr, "notFound.body")}
        </p>
        <Link
          href={localizedPath(locale)}
          className="mt-8 inline-flex items-center justify-center rounded-none border border-forest bg-forest px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-forest/90"
        >
          {t(tr, "notFound.cta")}
        </Link>
      </div>
    </div>
  );
}
