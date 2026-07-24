"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { to: "/", label: "მთავარი" },
  { to: "/menu", label: "მენიუ" },
  { to: "/about", label: "ჩვენ შესახებ" },
  { to: "/contact", label: "კონტაქტი" },
] as const;

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-display text-2xl leading-none tracking-tight text-foreground">
            მზა
          </span>
          <span className="hidden font-mono text-2xl uppercase tracking-tight text-muted-foreground sm:inline">
            · MZA
          </span>
        </Link>
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              className={
                isActive(pathname, n.to)
                  ? "text-sm text-gold"
                  : "text-sm text-foreground/80 transition-colors hover:text-gold"
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          aria-label="მენიუ"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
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
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col px-6 py-6">
            {nav.map((n) => (
              <Link
                key={n.to}
                href={n.to}
                onClick={() => setOpen(false)}
                className="border-b border-border/40 py-4 font-display text-2xl"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
