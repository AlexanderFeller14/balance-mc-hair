import Link from "next/link";
import { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { company, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Friseursalon in Lyssach",
  description:
    "Balance & Mc Hair ist Ihr Friseursalon in Lyssach für Damen, Herren und Kinder. Termine online buchen oder direkt anrufen."
};

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-10 pt-10 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:pt-16">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Salon in Lyssach</p>
          <h1 className="mt-5 max-w-xl font-display text-5xl leading-tight text-ink md:text-6xl">
            {company.heroClaim}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            Ob frischer Alltagsschnitt, neue Farbe oder Event-Styling: Unser Team gestaltet Looks, die zu Ihrem Stil und
            Alltag passen.
          </p>
          <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-br from-ink via-mint to-ink px-6 py-8 text-cream shadow-card">
            <div className="pointer-events-none absolute -right-24 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-2xl" />
            <p className="text-sm uppercase tracking-[0.2em] text-cream/70">Termin & Beratung</p>
            <h2 className="mt-3 max-w-xl font-display text-2xl leading-tight md:text-3xl">
              Bereit für einen neuen Look? Wir freuen uns auf Ihre Anfrage.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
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
        </div>

        <aside className="reveal-delay rounded-[2rem] border border-ink/10 bg-white p-6 shadow-card">
          <Image
            src="/salon-hero.svg"
            alt="Stilisierte Salon-Illustration für Balance & Mc Hair in Lyssach"
            width={560}
            height={320}
            className="h-auto w-full rounded-2xl border border-ink/10 bg-cream"
            priority
          />
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-ink/55">Öffnungszeiten</p>
          <ul className="mt-5 space-y-3 text-sm text-ink/75">
            {company.openingHours.map((entry) => (
              <li key={entry.day} className="flex items-center justify-between border-b border-ink/8 pb-3 last:border-none last:pb-0">
                <span>{entry.day}</span>
                <span className="font-semibold text-ink">{entry.hours}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl bg-canvas p-4 text-sm text-ink/80">
            <p className="font-semibold">Adresse</p>
            <p>
              {company.address.street}, {company.address.zip} {company.address.city}
            </p>
          </div>
        </aside>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pt-8 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {company.usp.map((point) => (
            <article key={point} className="rounded-3xl border border-ink/10 bg-cream p-6 shadow-soft">
              <p className="text-sm leading-relaxed text-ink/80">{point}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-6xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Leistungen</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink">Für jeden Stil die passende Behandlung</h2>
          </div>
          <Link href="/leistungen" className="text-sm font-semibold text-ink/80 underline-offset-4 hover:underline">
            Alle Leistungen ansehen
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map((group) => (
            <article key={group.title} className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
              <h3 className="font-display text-2xl">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink/75">
                {group.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
