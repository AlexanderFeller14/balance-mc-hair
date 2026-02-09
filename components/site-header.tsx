"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="font-display text-lg tracking-tight text-ink">
          Balance <span className="text-accent">&</span> Mc Hair
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden gap-1 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active ? "bg-ink text-cream" : "text-ink/75 hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/kontakt"
          className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-cream shadow-soft ring-1 ring-ink/10 transition hover:-translate-y-0.5 hover:bg-mint"
        >
          Anfrage senden
        </Link>
      </div>
      <nav aria-label="Mobile Navigation" className="mx-auto flex w-full max-w-6xl gap-2 overflow-x-auto px-5 pb-4 md:hidden">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm ${
                active ? "bg-ink text-cream" : "bg-ink/5 text-ink/80"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
