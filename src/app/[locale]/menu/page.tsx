import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmText } from "@/components/EmText";
import { getMenuSections } from "@/lib/data";
import { isLocale, type Locale } from "@/lib/i18n";
import { getTranslations, t } from "@/lib/translations";

export const metadata: Metadata = {
  title: "მენიუ",
  description:
    "მზას სეზონური მენიუ — ქართული კერძები, ავტორისეული ტკბილეული და სპეციალიზებული ყავა.",
  keywords: [
    "მზა მენიუ",
    "ქართული მენიუ",
    "ხინკალი",
    "ხაჭაპური",
    "სეზონური მენიუ თბილისი",
    "Georgian menu Tbilisi",
  ],
  openGraph: {
    title: "მენიუ · მზა",
    description: "სეზონური ქართული სამზარეულო თბილისში.",
    type: "website",
    images: [{ url: "/dish.jpg", alt: "მზას მენიუ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "მენიუ · მზა",
    description: "სეზონური ქართული სამზარეულო თბილისში.",
    images: ["/dish.jpg"],
  },
};

export default async function MenuPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const [menuSections, tr] = await Promise.all([
    getMenuSections(locale),
    getTranslations(locale),
  ]);

  return (
    <>
      <section className="relative pt-40 pb-24">
        <div className="absolute inset-0">
          <img
            src="/dish.jpg"
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            {t(tr, "menu.hero.kicker")}
          </p>
          <h1 className="mt-6 font-display text-6xl leading-[1.25] lg:text-8xl">
            <EmText text={t(tr, "menu.hero.title")} />
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t(tr, "menu.hero.body")}
          </p>
        </div>
      </section>

      <section className="bg-background pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {menuSections.map((s) => (
            <div
              key={s.id}
              className="grid gap-12 border-t border-border py-20 lg:grid-cols-12"
            >
              <header className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
                <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                  {s.kicker}
                </p>
                <h2 className="mt-4 font-display text-5xl">{s.title}</h2>
              </header>
              <ul className="space-y-12 lg:col-span-7 lg:col-start-6">
                {s.items.map((it) => (
                  <li
                    key={it.id}
                    className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2"
                  >
                    {it.img && (
                      <img
                        src={it.img}
                        alt={it.name}
                        loading="lazy"
                        width={1024}
                        height={640}
                        className="col-span-2 mb-2 aspect-[16/10] w-full object-cover"
                      />
                    )}
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-display text-2xl text-foreground">
                        {it.name}
                      </h3>
                      {it.tag && (
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold">
                          · {it.tag}
                        </span>
                      )}
                    </div>
                    <p className="font-display text-xl text-forest">{it.price}</p>
                    <p className="col-span-2 text-sm leading-relaxed text-muted-foreground">
                      {it.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="mt-16 border-t border-border pt-10 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            {t(tr, "menu.footer.disclaimer")}
          </p>
        </div>
      </section>
    </>
  );
}
