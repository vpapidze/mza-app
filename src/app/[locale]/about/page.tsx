import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmText } from "@/components/EmText";
import { isLocale, type Locale } from "@/lib/i18n";
import { getTranslations, t } from "@/lib/translations";

export const metadata: Metadata = {
  title: "ჩვენ შესახებ",
  description:
    "მზას ისტორია — თბილისური კაფე-რესტორანი, რომელიც აერთიანებს ქართულ ტრადიციას და თანამედროვე გემოვნებას.",
  keywords: [
    "მზა ჩვენ შესახებ",
    "ქართული კაფე ისტორია",
    "რესტორანი თბილისი",
    "MZA about",
    "Georgian restaurant story",
  ],
  openGraph: {
    title: "ჩვენ შესახებ · მზა",
    description: "მზას ისტორია, გუნდი და ფილოსოფია.",
    type: "website",
    images: [{ url: "/interior.jpg", alt: "მზას ინტერიერი" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ჩვენ შესახებ · მზა",
    description: "მზას ისტორია, გუნდი და ფილოსოფია.",
    images: ["/interior.jpg"],
  },
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const tr = await getTranslations(locale);

  const values = [1, 2, 3].map((n) => ({
    n: t(tr, `about.values.item${n}.numeral`),
    title: t(tr, `about.values.item${n}.title`),
    d: t(tr, `about.values.item${n}.body`),
  }));

  return (
    <>
      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            {t(tr, "about.hero.kicker")}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] lg:text-8xl">
            <EmText text={t(tr, "about.hero.title")} />
          </h1>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <img
            src="/interior.jpg"
            alt={t(tr, "about.hero.imageAlt")}
            width={1600}
            height={1000}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-32 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              {t(tr, "about.beginning.kicker")}
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05]">
              {t(tr, "about.beginning.title")}
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>{t(tr, "about.beginning.body1")}</p>
            <p>{t(tr, "about.beginning.body2")}</p>
          </div>
        </div>
      </section>

      <section className="bg-forest text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            {t(tr, "about.values.kicker")}
          </p>
          <h2 className="mt-6 font-display text-5xl leading-[1.25] lg:text-6xl">
            {t(tr, "about.values.title")}
          </h2>
          <div className="mt-20 grid gap-12 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="border-t border-primary-foreground/20 pt-8"
              >
                <p className="font-display text-3xl italic text-gold">{v.n}</p>
                <h3 className="mt-4 font-display text-3xl">{v.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
                  {v.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="relative min-h-[500px]">
            <img
              src="/pastry.jpg"
              alt={t(tr, "about.team.imageAlt")}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-24 lg:px-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              {t(tr, "about.team.kicker")}
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05]">
              <EmText text={t(tr, "about.team.title")} />
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              {t(tr, "about.team.body1")}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {t(tr, "about.team.body2")}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-center px-6 py-24 lg:order-1 lg:px-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              {t(tr, "about.coffee.kicker")}
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05]">
              <EmText text={t(tr, "about.coffee.title")} />
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              {t(tr, "about.coffee.body")}
            </p>
          </div>
          <div className="relative order-1 min-h-[500px] lg:order-2">
            <img
              src="/coffee.jpg"
              alt={t(tr, "about.coffee.imageAlt")}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
