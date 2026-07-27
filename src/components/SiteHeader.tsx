"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LanguageSwitcher,
  MobileLanguageFlags,
} from "@/components/LanguageSwitcher";
import { localizedPath, type Locale } from "@/lib/i18n";

type NavItem = { to: string; label: string };

type SiteHeaderProps = {
  locale: Locale;
  brand: string;
  brandSubtitle: string;
  menuAriaLabel: string;
  nav: NavItem[];
};

function isActive(pathname: string, locale: Locale, to: string) {
  const full = localizedPath(locale, to);
  if (to === "/") return pathname === full || pathname === `/${locale}`;
  return pathname === full || pathname.startsWith(`${full}/`);
}

export function SiteHeader({
  locale,
  brand,
  brandSubtitle,
  menuAriaLabel,
  nav,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 lg:px-10">
        <Link
          href={localizedPath(locale)}
          className="flex items-baseline gap-3"
        >
          <span className="font-display text-2xl leading-none tracking-tight text-foreground">
            {brand}
          </span>
          <span className="hidden font-mono text-2xl uppercase tracking-tight text-muted-foreground sm:inline">
            {brandSubtitle}
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex lg:gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              href={localizedPath(locale, n.to)}
              className={
                isActive(pathname, locale, n.to)
                  ? "text-sm text-gold"
                  : "text-sm text-foreground/80 transition-colors hover:text-gold"
              }
            >
              {n.label}
            </Link>
          ))}
          <LanguageSwitcher locale={locale} />
        </nav>
        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-label={menuAriaLabel}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
          >
            <span
              className={`h-px w-6 bg-foreground transition ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-6 bg-foreground transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-px w-6 bg-foreground transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col px-6 py-6">
            {nav.map((n) => (
              <Link
                key={n.to}
                href={localizedPath(locale, n.to)}
                onClick={() => setOpen(false)}
                className="border-b border-border/40 py-4 font-display text-2xl"
              >
                {n.label}
              </Link>
            ))}
            <MobileLanguageFlags
              locale={locale}
              onNavigate={() => setOpen(false)}
            />
          </nav>
        </div>
      )}
    </header>
  );
}
