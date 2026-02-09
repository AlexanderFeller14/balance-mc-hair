import Link from "next/link";
import { company } from "@/lib/site-data";

export function CtaBand() {
  return (
    <section className="mx-auto mt-16 w-full max-w-6xl px-5 md:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-br from-ink via-mint to-ink px-6 py-10 text-cream shadow-card md:px-12">
        <div className="pointer-events-none absolute -right-24 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-2xl" />
        <p className="text-sm uppercase tracking-[0.2em] text-cream/70">Termin & Beratung</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight md:text-4xl">
          Bereit für einen neuen Look? Wir freuen uns auf Ihre Anfrage.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/kontakt"
            className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-cream ring-1 ring-cream/35 transition hover:-translate-y-0.5 hover:bg-cream hover:text-ink"
          >
            Kontaktformular öffnen
          </Link>
          <a
            href={company.phoneHref}
            className="rounded-full border border-cream/35 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream hover:text-ink"
          >
            Balance anrufen
          </a>
          <a
            href={company.phoneMcHairHref}
            className="rounded-full border border-cream/35 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream hover:text-ink"
          >
            Mc Hair anrufen
          </a>
        </div>
      </div>
    </section>
  );
}
