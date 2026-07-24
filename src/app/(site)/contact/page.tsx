import type { Metadata } from "next";
import { EmText } from "@/components/EmText";
import { getSiteSettings } from "@/lib/data";
import { getTranslations, t } from "@/lib/translations";

export const metadata: Metadata = {
  title: "კონტაქტი",
  description:
    "დაგვიკავშირდით მისამართზე, ტელეფონით ან ელფოსტით. ფარნავაზ მეფის გამზირი N22, თბილისი.",
  keywords: [
    "მზა კონტაქტი",
    "რესტორანი თბილისი მისამართი",
    "ფარნავაზ მეფის გამზირი",
    "MZA contact",
    "Tbilisi restaurant address",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "კონტაქტი · მზა",
    description: "მისამართი, საათები და Facebook.",
    url: "/contact",
    type: "website",
    images: [{ url: "/hero.jpg", alt: "მზა · კონტაქტი" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "კონტაქტი · მზა",
    description: "მისამართი, საათები და Facebook.",
    images: ["/hero.jpg"],
  },
};

export default async function ContactPage() {
  const [s, tr] = await Promise.all([getSiteSettings(), getTranslations()]);
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(s.map_embed_query)}&z=16&ie=UTF8&output=embed`;

  return (
    <>
      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            {t(tr, "contact.hero.kicker")}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] lg:text-8xl">
            <EmText text={t(tr, "contact.hero.title")} />
          </h1>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                {t(tr, "contact.address.label")}
              </p>
              <p className="mt-4 font-display text-3xl leading-tight">
                {s.address_street}
                <br />
                {s.address_city}, {s.address_country}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                {t(tr, "contact.connect.label")}
              </p>
              <div className="mt-4 space-y-2">
                <a
                  href={`tel:${s.phone}`}
                  className="block font-display text-2xl hover:text-gold"
                >
                  {s.phone_display}
                </a>
                <a
                  href={`mailto:${s.email}`}
                  className="block font-display text-2xl hover:text-gold"
                >
                  {s.email}
                </a>
              </div>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                {t(tr, "contact.hours.label")}
              </p>
              <dl className="mt-4 max-w-md space-y-2 text-base">
                <div className="flex justify-between border-b border-border py-2">
                  <dt>{t(tr, "contact.hours.weekdayLabel")}</dt>
                  <dd className="font-display text-forest">
                    {s.hours_weekday.replace(/^.*?·\s*/, "") || s.hours_weekday}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-border py-2">
                  <dt>{t(tr, "contact.hours.weekendLabel")}</dt>
                  <dd className="font-display text-forest">
                    {s.hours_weekend.replace(/^.*?·\s*/, "") || s.hours_weekend}
                  </dd>
                </div>
              </dl>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                {t(tr, "contact.social.label")}
              </p>
              <div className="mt-4 flex gap-6 font-display text-lg">
                <a
                  href={s.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  {t(tr, "contact.social.facebook")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            {t(tr, "contact.map.kicker")}
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-2xl">
            <iframe
              title={t(tr, "contact.map.iframeTitle")}
              src={mapSrc}
              width="100%"
              height="480"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full bg-cream"
            />
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {s.address_street}, {s.address_city}, {s.address_country}
          </p>
        </div>
      </section>
    </>
  );
}
