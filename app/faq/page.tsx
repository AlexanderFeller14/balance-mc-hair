import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { faqs } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Häufige Fragen zu Terminen, Leistungen, Öffnungszeiten und Kontakt bei Balance & Mc Hair in Lyssach."
};

export default function FaqPage() {
  return (
    <>
      <PageIntro
        eyebrow="FAQ"
        title="Häufige Fragen"
        text="Die wichtigsten Informationen rund um Termine, Leistungen und Erreichbarkeit auf einen Blick."
      />

      <section className="mx-auto mt-10 w-full max-w-4xl px-5 md:px-8">
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border border-ink/10 bg-white p-5 shadow-soft" open>
              <summary className="cursor-pointer list-none text-lg font-semibold text-ink">{faq.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
