import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { teamIntro, teamMembers } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Lernen Sie Balance & Mc Hair in Lyssach kennen: persönliche Beratung, Leidenschaft und moderne Friseurarbeit."
};

export default function UeberUnsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Wer wir sind"
        title="Friseurhandwerk mit Herz und Stil"
        text="Balance & Mc Hair steht für einen persönlichen Service und echte Freude am Friseurberuf. Unser Team arbeitet mit Blick fürs Detail und nimmt sich Zeit für eine Beratung, die wirklich zu Ihnen passt."
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 md:px-8">
        <article className="rounded-3xl border border-ink/10 bg-cream p-7 shadow-soft">
          <h2 className="font-display text-3xl text-ink">{teamIntro.heading}</h2>
          <p className="mt-2 text-lg text-ink/80">{teamIntro.subheading}</p>
          <p className="mt-4 text-sm leading-relaxed text-ink/75">{teamIntro.text}</p>
        </article>
      </section>

      <section className="mx-auto mt-6 grid w-full max-w-6xl gap-5 px-5 md:grid-cols-2 md:px-8">
        {teamMembers.map((member, index) => (
          <article key={member.name} className="rounded-3xl border border-ink/10 bg-white p-3 shadow-soft">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={member.image}
                alt={member.imageAlt}
                fill
                className={`object-cover ${
                  index === 0
                    ? "object-[50%_26%]"
                    : index === 1
                      ? "object-[50%_24%]"
                      : index === 2
                        ? "object-[50%_30%]"
                        : "object-[50%_34%]"
                }`}
              />
            </div>
            <div className="px-3 pb-4 pt-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">{member.role}</p>
              <h3 className="mt-2 font-display text-2xl text-ink">{member.name}</h3>
              {member.bio ? <p className="mt-3 text-sm leading-relaxed text-ink/75">{member.bio}</p> : null}
            </div>
          </article>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
