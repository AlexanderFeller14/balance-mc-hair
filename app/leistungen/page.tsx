import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Leistungen",
  description: "Alle Friseurleistungen von Balance & Mc Hair in Lyssach für Damen, Herren und Kinder im Überblick."
};

export default function LeistungenPage() {
  return (
    <>
      <PageIntro
        eyebrow="Unser Angebot"
        title="Leistungen für Damen, Herren und Kinder"
        text="Von klassischem Schnitt bis zu festlichen Stylings: Wir beraten persönlich und setzen jeden Look präzise um."
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((group) => (
            <article key={group.title} className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
              <h2 className="font-display text-3xl text-ink">{group.title}</h2>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-ink/75">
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
