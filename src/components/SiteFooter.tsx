import { getSiteSettings } from "@/lib/data";
import type { Locale } from "@/lib/i18n";
import { localizedAddress } from "@/lib/supabase/types";
import { getTranslations, t } from "@/lib/translations";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const [s, tr] = await Promise.all([
    getSiteSettings(),
    getTranslations(locale),
  ]);
  const addr = localizedAddress(s, locale);

  return (
    <footer className="border-t border-border/60 bg-forest text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2">
          <p className="font-display text-4xl">{t(tr, "footer.brand")}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-primary-foreground/60">
            {t(tr, "footer.brandSubtitle")}
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            {t(tr, "footer.tagline")}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
            {t(tr, "footer.addressLabel")}
          </p>
          <p className="mt-4 text-sm text-primary-foreground/80">
            {addr.street}
            <br />
            {addr.city}, {addr.country}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
            {t(tr, "footer.hoursLabel")}
          </p>
          <p className="mt-4 text-sm text-primary-foreground/80">
            {s.hours_weekday}
            <br />
            {s.hours_weekend}
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-primary-foreground/50 sm:flex-row sm:items-center lg:px-10">
          <p>{t(tr, "footer.copyright", { year: new Date().getFullYear() })}</p>
          <p className="font-mono uppercase tracking-[0.2em]">
            {t(tr, "footer.madeIn")}
          </p>
        </div>
      </div>
    </footer>
  );
}
