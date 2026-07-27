"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  localeFlags,
  localeHref,
  localeNames,
  locales,
  type Locale,
} from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={localeNames[locale]}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded border border-border/80 bg-background px-2 py-1.5 text-sm transition hover:border-foreground/30"
      >
        <span className="text-base leading-none" aria-hidden="true">
          {localeFlags[locale]}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          {locale.toUpperCase()}
        </span>
        <span
          className={`text-[10px] text-muted-foreground transition ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-50 mt-2 min-w-[10.5rem] overflow-hidden rounded border border-border bg-background py-1 shadow-lg"
        >
          {locales.map((l) => {
            const active = l === locale;
            return (
              <li key={l} role="option" aria-selected={active}>
                <Link
                  href={localeHref(l, pathname)}
                  hrefLang={l}
                  onClick={() => setOpen(false)}
                  className={
                    active
                      ? "flex items-center gap-2.5 bg-cream px-3 py-2.5 text-sm text-foreground"
                      : "flex items-center gap-2.5 px-3 py-2.5 text-sm text-foreground/80 transition hover:bg-cream/70 hover:text-foreground"
                  }
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    {localeFlags[l]}
                  </span>
                  <span>{localeNames[l]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function MobileLanguageFlags({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex items-center justify-center gap-6 pt-6">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={localeHref(l, pathname)}
            hrefLang={l}
            aria-label={localeNames[l]}
            aria-current={active ? "true" : undefined}
            onClick={onNavigate}
            className={
              active
                ? "scale-110 text-3xl leading-none ring-1 ring-gold/50 ring-offset-2 ring-offset-background"
                : "text-3xl leading-none opacity-70 transition hover:opacity-100"
            }
          >
            <span aria-hidden="true">{localeFlags[l]}</span>
          </Link>
        );
      })}
    </div>
  );
}
