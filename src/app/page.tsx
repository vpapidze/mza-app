import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <img
          src="/hero.jpg"
          alt="მზას ინტერიერი"
          width={1600}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pb-24 pt-40 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            ახლადგახსნილი · Tbilisi
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] text-cream sm:text-7xl lg:text-[8rem]">
            მზა — <em className="italic text-gold">გემო</em>, რომელიც სახლს
            გახსენებთ.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-cream/80">
            ქართული სამზარეულო თანამედროვე მიდგომით. სეზონური პროდუქტი, ღვინის
            კარგი სია და დღის ნებისმიერ დროს — სწორად მოხალული ყავა.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-3 border border-gold bg-gold px-8 py-4 text-xs uppercase tracking-[0.25em] text-forest transition hover:bg-transparent hover:text-gold"
            >
              მენიუს ნახვა →
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 border border-cream/40 px-8 py-4 text-xs uppercase tracking-[0.25em] text-cream transition hover:border-cream"
            >
              ჩვენ შესახებ
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 right-6 z-10 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-cream/50 lg:right-10 lg:block">
          ↓ scroll
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="border-y border-border bg-cream">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-32 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              01 · ფილოსოფია
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] lg:text-6xl">
              მარტივი პროდუქტი.{" "}
              <em className="italic text-forest">გულით</em> მომზადებული.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
            <p>
              „მზა" ქართული სიტყვაა — მზად. მზად ვართ თქვენს მისაღებად, მზად არის
              კერძი, მზად არის მასპინძლობა. ჩვენი სამზარეულო ეყრდნობა ერთ იდეას:
              საუკეთესო ინგრედიენტი, უმცირესი ჩარევა, უდიდესი პატივისცემა.
            </p>
            <p>
              ვთანამშრომლობთ კახეთის მევენახეებთან, სამცხის ფერმერებთან და
              თბილისის ხელოსან მცხობელებთან. ყოველი კვირა — ახალი მენიუ, სეზონის
              მიხედვით.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-8 border-t border-border pt-10">
              <div>
                <p className="font-display text-4xl text-forest">32</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  ადგილობრივი მომწოდებელი
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-forest">14</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  სეზონური კერძი
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-forest">100%</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  ხელნაკეთი კერძი
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <div className="flex items-end justify-between border-b border-border pb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                02 · ხელწერა
              </p>
              <h2 className="mt-4 font-display text-5xl lg:text-6xl">
                ავტორისეული კერძები
              </h2>
            </div>
            <Link
              href="/menu"
              className="hidden text-xs uppercase tracking-[0.25em] text-forest hover:text-gold md:inline-block"
            >
              მთელი მენიუ →
            </Link>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: "/dish.jpg",
                kicker: "მთავარი",
                title: "ხინკალი კახური",
                price: "18 ₾",
                desc: "ხელით მოზელილი ცომი, ხბოს და ღორის ხორცი, ცოცხალი მწვანილი.",
              },
              {
                img: "/breakfast.jpg",
                kicker: "საუზმე",
                title: "აჭარული სახლში",
                price: "22 ₾",
                desc: "სულგუნის ორი ჯიში, კვერცხი, კარაქი — ცხელი, ღუმლიდან პირდაპირ.",
              },
              {
                img: "/pastry.jpg",
                kicker: "ტკბილეული",
                title: "ავტორისეული კრუასანი",
                price: "9 ₾",
                desc: "72-საათიანი ცომი, ფრანგული კარაქი, კახური თაფლის გლაზური.",
              },
            ].map((p) => (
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

      {/* COFFEE SPLIT */}
      <section className="bg-forest text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="relative min-h-[500px]">
            <img
              src="/coffee.jpg"
              alt="ესპრესო"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-24 lg:px-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              03 · ყავა
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] lg:text-6xl">
              მოხალული <em className="italic text-gold">თბილისში</em>.
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-primary-foreground/70">
              ჩვენი მიკრო-როსტერი ყოველკვირეულად ხალავს ერთი წარმოშობის მარცვალს
              ეთიოპიიდან, კოლუმბიიდან და ბრაზილიიდან. სუფთა გემო, სუფთა წარმოშობა.
            </p>
            <div className="mt-10 space-y-4 border-t border-primary-foreground/20 pt-8">
              {[
                ["ესპრესო", "6 ₾"],
                ["ფლეთ ვაითი", "9 ₾"],
                ["V60 ხელით ჩამოსხმული", "14 ₾"],
                ["ცივი წარმონაქმნი", "12 ₾"],
              ].map(([k, v]) => (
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

      {/* PRESS QUOTE */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-4xl px-6 py-32 text-center lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            04 · პრესა
          </p>
          <blockquote className="mt-8 text-balance font-display text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            „მზა თბილისში იმ იშვიათ ადგილთა შორისაა, სადაც სამზარეულო ტრადიციასაც
            პატივს სცემს და თანამედროვე ენაზეც ლაპარაკობს."
          </blockquote>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            — Georgian Journal · 2025
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
                05 · ვიზიტი
              </p>
              <h2 className="mt-6 font-display text-5xl leading-[1.05] lg:text-7xl">
                გელით <em className="italic text-forest">დღეს</em> საღამოს.
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-muted-foreground">
                მოგვძებნეთ ფარნავაზ მეფის გამზირზე. კვირაში ორჯერ — ღვინის საღამო
                კახელ მევენახეებთან ერთად.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center border border-forest bg-forest px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-transparent hover:text-forest"
                >
                  კონტაქტი
                </Link>
                <a
                  href="tel:+995551588522"
                  className="inline-flex items-center border border-border px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition hover:border-forest"
                >
                  +995 551 58 85 22
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
