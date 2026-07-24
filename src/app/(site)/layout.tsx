import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getTranslations, t } from "@/lib/translations";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tr = await getTranslations();

  return (
    <>
      <SiteHeader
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
      <SiteFooter />
    </>
  );
}
