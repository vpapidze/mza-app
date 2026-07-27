import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getTranslations, t } from "@/lib/translations";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const tr = await getTranslations(locale);

  return (
    <>
      <SiteHeader
        locale={locale}
        brand={t(tr, "nav.brand")}
        brandSubtitle={t(tr, "nav.brandSubtitle")}
        menuAriaLabel={t(tr, "nav.menuAriaLabel")}
        nav={[
          { to: "/", label: t(tr, "nav.home") },
          { to: "/menu", label: t(tr, "nav.menu") },
          { to: "/about", label: t(tr, "nav.about") },
          { to: "/contact", label: t(tr, "nav.contact") },
        ]}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale} />
    </>
  );
}
