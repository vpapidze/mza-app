import type { Metadata } from "next";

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
  alternates: { canonical: "/about" },
  openGraph: {
    title: "ჩვენ შესახებ · მზა",
    description: "მზას ისტორია, გუნდი და ფილოსოფია.",
    url: "/about",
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

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            ჩვენ შესახებ
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] lg:text-8xl">
            ახალი თავი, <em className="italic text-forest">ერთი მაგიდა</em>.
          </h1>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <img
            src="/interior.jpg"
            alt="მზას ინტერიერი"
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
              დასაწყისი
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05]">
              პატარა კუთხე ფარნავაზ მეფის გამზირზე.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>
              მზა ახლახან გაიხსნა — თბილისში, ფარნავაზ მეფის გამზირზე, ერთი პატარა
              ოთახში, სადაც ხუთი მაგიდა და ერთი ღუმელი ერთვის. ჩვენი მიზანია
              გავხადოთ ქართული სამზარეულო ისეთივე ცოცხალი, როგორიც ის ბებიის
              სამზარეულოში იყო.
            </p>
            <p>
              ჩვენ ახალი ვართ, მაგრამ იდეა მკაფიოა: მარტივი პროდუქტი, გულით
              მომზადებული. ერთხელ ეწვიეთ — გვინდა, სამუდამოდ დაბრუნდეთ.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-forest text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
            ღირებულებები
          </p>
          <h2 className="mt-6 font-display text-5xl leading-[1.25] lg:text-6xl">
            რას ვნიშნავთ სიტყვაში „მზა".
          </h2>
          <div className="mt-20 grid gap-12 md:grid-cols-3">
            {[
              {
                n: "I",
                t: "ადგილობრივი",
                d: "80%-ზე მეტი ჩვენი პროდუქტისა 200 კმ-ის რადიუსში იწარმოება — კახეთი, ქართლი, სამცხე.",
              },
              {
                n: "II",
                t: "სეზონური",
                d: "მენიუ ყოველ თვე იცვლება. ვამზადებთ იმას, რაც სეზონზეა, არა იმას, რაც შემოგვაქვს.",
              },
              {
                n: "III",
                t: "ხელნაკეთი",
                d: "პური, ცომი, სოუსები, ტკბილეული — ყოველდღე, ადგილზე. არავითარი ნახევარფაბრიკატი.",
              },
            ].map((v) => (
              <div
                key={v.t}
                className="border-t border-primary-foreground/20 pt-8"
              >
                <p className="font-display text-3xl italic text-gold">{v.n}</p>
                <h3 className="mt-4 font-display text-3xl">{v.t}</h3>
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
              alt="საკონდიტრო"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-24 lg:px-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              გუნდი
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05]">
              ხელი, რომელიც <em className="italic text-forest">იცნობს</em>.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              ჩვენი სამზარეულოს გუნდი აერთიანებს საფრანგეთისა და საქართველოს
              კულინარიის გამოცდილებას. საკონდიტრო განყოფილება ეყრდნობა გორის
              საკონდიტრო ტრადიციას — ყოველდღე, ადგილზე.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              მცირე, დაკავშირებული გუნდი — ერთი ღირებულებით მოქმედებს: პატივი
              პროდუქტისადმი, პატივი სტუმრისადმი.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-center px-6 py-24 lg:order-1 lg:px-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-gold">
              ყავის პროგრამა
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05]">
              საკუთარი <em className="italic text-forest">როსტერი</em>.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              ჩვენს ყავას ვხალავთ პატარა მიკრო-როსტერში, ისანში. ერთი წარმოშობის
              მარცვალი, პირდაპირი მიწოდება ეთიოპიიდან, კოლუმბიიდან, კენიიდან.
              კვირაში ორ ჯერ — ცოცხალი „კუპინგი" სტუმრებთან.
            </p>
          </div>
          <div className="relative order-1 min-h-[500px] lg:order-2">
            <img
              src="/coffee.jpg"
              alt="ესპრესო"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
