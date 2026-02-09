import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { company } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum von Balance & Mc Hair in Lyssach gemäss Schweizer Anforderungen."
};

export default function ImpressumPage() {
  return (
    <>
      <PageIntro
        eyebrow="Rechtliches"
        title="Impressum"
        text="Angaben gemäss den in der Schweiz üblichen Informationspflichten für Unternehmenswebsites."
      />

      <section className="mx-auto mt-10 w-full max-w-4xl space-y-6 px-5 pb-8 text-sm leading-relaxed text-ink/80 md:px-8">
        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">Anbieterin</h2>
          <p className="mt-3">
            {company.legalName}
            <br />
            {company.address.street}
            <br />
            {company.address.zip} {company.address.city}
            <br />
            Schweiz
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">Kontakt</h2>
          <p className="mt-3">
            Telefon: <a href={company.phoneHref}>{company.phoneDisplay}</a>
            <br />
            E-Mail: <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
            Website: <a href={company.website}>{company.website}</a>
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">Vertretungsberechtigte Person</h2>
          <p className="mt-3">[PLATZHALTER: Vor- und Nachname der verantwortlichen/vertretungsberechtigten Person]</p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">Haftungsausschluss</h2>
          <p className="mt-3">
            Trotz sorgfältiger inhaltlicher Kontrolle übernimmt die Anbieterin keine Gewähr hinsichtlich inhaltlicher
            Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen. Haftungsansprüche
            gegen die Anbieterin wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung
            beziehungsweise Nichtnutzung der veröffentlichten Informationen entstanden sind, werden im gesetzlich zulässigen
            Umfang ausgeschlossen.
          </p>
        </article>
      </section>
    </>
  );
}
