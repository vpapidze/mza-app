import type { Metadata } from "next";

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

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            კონტაქტი
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] lg:text-8xl">
            მოგესალმებით.{" "}
            <em className="italic text-forest">დაგელოდებით</em>.
          </h1>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                მისამართი
              </p>
              <p className="mt-4 font-display text-3xl leading-tight">
                ფარნავაზ მეფის გამზირი N22
                <br />
                თბილისი, საქართველო
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                დაკავშირება
              </p>
              <div className="mt-4 space-y-2">
                <a
                  href="tel:+995551588522"
                  className="block font-display text-2xl hover:text-gold"
                >
                  +995 551 58 85 22
                </a>
                <a
                  href="mailto:beqapapidze92@gmail.com"
                  className="block font-display text-2xl hover:text-gold"
                >
                  beqapapidze92@gmail.com
                </a>
              </div>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                სამუშაო საათები
              </p>
              <dl className="mt-4 max-w-md space-y-2 text-base">
                <div className="flex justify-between border-b border-border py-2">
                  <dt>ორშ – პარ</dt>
                  <dd className="font-display text-forest">08:00 — 23:00</dd>
                </div>
                <div className="flex justify-between border-b border-border py-2">
                  <dt>შაბ – კვი</dt>
                  <dd className="font-display text-forest">09:00 — 00:00</dd>
                </div>
              </dl>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                სოციალური
              </p>
              <div className="mt-4 flex gap-6 font-display text-lg">
                <a
                  href="https://www.facebook.com/profile.php?id=61592118841230"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            რუკა
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-2xl">
            <iframe
              title="მზა-ს მდებარეობა"
              src="https://maps.google.com/maps?q=Parnavaz+Mepe+Avenue+22,+Tbilisi,+Georgia&z=16&ie=UTF8&output=embed"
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
            ფარნავაზ მეფის გამზირი N22, თბილისი, საქართველო
          </p>
        </div>
      </section>
    </>
  );
}
