export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-forest text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2">
          <p className="font-display text-4xl">მზა</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-primary-foreground/60">
            MZA · Café & Restaurant
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            ქართული სამზარეულო, გადათარგმნილი თანამედროვე ენაზე. სეზონური,
            ადგილობრივი, გულით მომზადებული.
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
            მისამართი
          </p>
          <p className="mt-4 text-sm text-primary-foreground/80">
            ფარნავაზ მეფის გამზირი N22
            <br />
            თბილისი, საქართველო
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
            საათები
          </p>
          <p className="mt-4 text-sm text-primary-foreground/80">
            ორშ – პარ · 08:00 — 23:00
            <br />
            შაბ – კვი · 09:00 — 00:00
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-primary-foreground/50 sm:flex-row sm:items-center lg:px-10">
          <p>© {new Date().getFullYear()} მზა. ყველა უფლება დაცულია.</p>
          <p className="font-mono uppercase tracking-[0.2em]">Made in Tbilisi</p>
        </div>
      </div>
    </footer>
  );
}
