import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmText } from "@/components/EmText";
import { getSiteSettings } from "@/lib/data";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { localizedAddress } from "@/lib/supabase/types";
import { getTranslations, t } from "@/lib/translations";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const [s, tr] = await Promise.all([
    getSiteSettings(),
    getTranslations(locale),
  ]);
  const addr = localizedAddress(s, locale);

  const signature = [
    {
      img: "/dish.jpg",
      kicker: t(tr, "home.signature.item1.kicker"),
      title: t(tr, "home.signature.item1.title"),
      price: t(tr, "home.signature.item1.price"),
      desc: t(tr, "home.signature.item1.desc"),
    },
    {
      img: "/breakfast.jpg",
      kicker: t(tr, "home.signature.item2.kicker"),
      title: t(tr, "home.signature.item2.title"),
      price: t(tr, "home.signature.item2.price"),
      desc: t(tr, "home.signature.item2.desc"),
    },
    {
      img: "/pastry.jpg",
      kicker: t(tr, "home.signature.item3.kicker"),
      title: t(tr, "home.signature.item3.title"),
      price: t(tr, "home.signature.item3.price"),
      desc: t(tr, "home.signature.item3.desc"),
    },
  ];

  const coffeeItems = [
    [t(tr, "home.coffee.item1.name"), t(tr, "home.coffee.item1.price")],
    [t(tr, "home.coffee.item2.name"), t(tr, "home.coffee.item2.price")],
    [t(tr, "home.coffee.item3.name"), t(tr, "home.coffee.item3.price")],
    [t(tr, "home.coffee.item4.name"), t(tr, "home.coffee.item4.price")],
  ];

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden">
        <img
          src="/hero.jpg"
          alt={t(tr, "home.hero.imageAlt")}
          width={1600}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pb-24 pt-40 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            {t(tr, "home.hero.kicker")}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] text-cream sm:text-7xl lg:text-[8rem]">
            <EmText
              text={t(tr, "home.hero.title")}
              emClassName="italic text-gold"
            />
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-cream/80">
            {t(tr, "home.hero.body")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={localizedPath(locale, "/menu")}
              className="inline-flex items-center gap-3 border border-gold bg-gold px-8 py-4 text-xs uppercase tracking-[0.25em] text-forest transition hover:bg-transparent hover:text-gold"
            >
              {t(tr, "home.hero.ctaMenu")}
            </Link>
            <Link
              href={localizedPath(locale, "/about")}
              className="inline-flex items-center gap-3 border border-cream/40 px-8 py-4 text-xs uppercase tracking-[0.25em] text-cream transition hover:border-cream"
            >
              {t(tr, "home.hero.ctaAbout")}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 right-6 z-10 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-cream/50 lg:right-10 lg:block">
          {t(tr, "home.hero.scrollHint")}
        </div>
      </section>

      <section className="border-y border-border bg-cream">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-32 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              {t(tr, "home.philosophy.kicker")}
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] lg:text-6xl">
              <EmText text={t(tr, "home.philosophy.title")} />
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
            <p>{t(tr, "home.philosophy.body1")}</p>
            <p>{t(tr, "home.philosophy.body2")}</p>
            <div className="mt-10 grid grid-cols-3 gap-8 border-t border-border pt-10">
              {[1, 2, 3].map((n) => (
                <div key={n}>
                  <p className="font-display text-4xl text-forest">
                    {t(tr, `home.philosophy.stat${n}.value`)}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {t(tr, `home.philosophy.stat${n}.label`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <div className="flex items-end justify-between border-b border-border pb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                {t(tr, "home.signature.kicker")}
              </p>
              <h2 className="mt-4 font-display text-5xl lg:text-6xl">
                {t(tr, "home.signature.title")}
              </h2>
            </div>
            <Link
              href={localizedPath(locale, "/menu")}
              className="hidden text-xs uppercase tracking-[0.25em] text-forest hover:text-gold md:inline-block"
            >
              {t(tr, "home.signature.cta")}
            </Link>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {signature.map((p) => (
              <article key={p.title} className="group">
                <div className="relative overflow-hidden bg-muted">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex items-baseline justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                    {p.kicker}
                  </p>
                  <p className="font-display text-lg text-forest">{p.price}</p>
                </div>
                <h3 className="mt-2 font-display text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="relative min-h-[500px]">
            <img
              src="/coffee.jpg"
              alt={t(tr, "home.coffee.imageAlt")}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-24 lg:px-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              {t(tr, "home.coffee.kicker")}
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] lg:text-6xl">
              <EmText
                text={t(tr, "home.coffee.title")}
                emClassName="italic text-gold"
              />
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-primary-foreground/70">
              {t(tr, "home.coffee.body")}
            </p>
            <div className="mt-10 space-y-4 border-t border-primary-foreground/20 pt-8">
              {coffeeItems.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between border-b border-primary-foreground/10 pb-3"
                >
                  <span className="text-sm">{k}</span>
                  <span className="font-display text-lg text-gold">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-4xl px-6 py-32 text-center lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            {t(tr, "home.press.kicker")}
          </p>
          <blockquote className="mt-8 text-balance font-display text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            {t(tr, "home.press.quote")}
          </blockquote>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {t(tr, "home.press.attribution")}
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                {t(tr, "home.visit.kicker")}
              </p>
              <h2 className="mt-6 font-display text-5xl leading-[1.05] lg:text-7xl">
                <EmText text={t(tr, "home.visit.title")} />
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-muted-foreground">
                {t(tr, "home.visit.body", { address: addr.street })}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={localizedPath(locale, "/contact")}
                  className="inline-flex items-center border border-forest bg-forest px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-transparent hover:text-forest"
                >
                  {t(tr, "home.visit.ctaContact")}
                </Link>
                <a
                  href={`tel:${s.phone}`}
                  className="inline-flex items-center border border-border px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition hover:border-forest"
                >
                  {s.phone_display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
