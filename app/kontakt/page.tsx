import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { company } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktieren Sie Balance & Mc Hair in Lyssach per Formular, Telefon oder E-Mail."
};

export default function KontaktPage() {
  return (
    <>
      <PageIntro
        eyebrow="Kontakt"
        title="Jetzt Termin oder Beratung anfragen"
        text="Senden Sie uns Ihre Anfrage online oder kontaktieren Sie uns direkt per Telefon und E-Mail."
      />

      <section className="mx-auto mt-10 grid w-full max-w-6xl gap-6 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <ContactForm />

        <aside className="space-y-4">
          <article className="rounded-[1.5rem] border border-ink/10 bg-white p-6 shadow-soft">
            <h2 className="font-display text-2xl">Direkter Kontakt</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              <li>
                Telefon: <a className="font-semibold hover:underline" href={company.phoneHref}>{company.phoneDisplay}</a>
              </li>
              <li>
                E-Mail: <a className="font-semibold hover:underline" href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                Mc Hair: <a className="font-semibold hover:underline" href={company.phoneMcHairHref}>{company.phoneMcHairDisplay}</a>
              </li>
              <li>
                Belush Spa: <a className="font-semibold hover:underline" href={company.phoneBelushHref}>{company.phoneBelushDisplay}</a>
              </li>
            </ul>
          </article>

          <article className="rounded-[1.5rem] border border-ink/10 bg-cream p-6 shadow-soft">
            <h2 className="font-display text-2xl">Adresse</h2>
            <p className="mt-4 text-sm text-ink/80">
              {company.address.street}
              <br />
              {company.address.zip} {company.address.city}
            </p>
            <a
              className="mt-4 inline-flex rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream"
              href={company.mapUrl}
            >
              Route planen
            </a>
          </article>
        </aside>
      </section>
    </>
  );
}
