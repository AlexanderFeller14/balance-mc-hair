import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { company } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung von Balance & Mc Hair gemäss revidiertem Schweizer Datenschutzgesetz (revDSG)."
};

export default function DatenschutzPage() {
  return (
    <>
      <PageIntro
        eyebrow="Rechtliches"
        title="Datenschutzerklärung (revDSG)"
        text="Diese Erklärung informiert über Art, Umfang und Zweck der Bearbeitung von Personendaten im Zusammenhang mit dieser Website."
      />

      <section className="mx-auto mt-10 w-full max-w-4xl space-y-6 px-5 pb-8 text-sm leading-relaxed text-ink/80 md:px-8">
        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">1. Verantwortliche Stelle</h2>
          <p className="mt-3">
            {company.legalName}
            <br />
            {company.address.street}, {company.address.zip} {company.address.city}, Schweiz
            <br />
            E-Mail: <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
            Telefon: <a href={company.phoneHref}>{company.phoneDisplay}</a>
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">2. Bearbeitete Personendaten</h2>
          <p className="mt-3">
            Beim Besuch der Website können technisch notwendige Verbindungsdaten (z. B. IP-Adresse, Datum/Uhrzeit,
            Browserinformationen) in Server-Logs verarbeitet werden. Wenn Sie das Kontaktformular verwenden, werden die von
            Ihnen eingegebenen Daten (z. B. Name, E-Mail, Telefonnummer, Nachricht) zur Bearbeitung Ihrer Anfrage verwendet.
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">3. Zweck und Rechtsgrundlage</h2>
          <p className="mt-3">
            Die Datenbearbeitung erfolgt zur Bereitstellung der Website, zur Kommunikation mit Interessentinnen und
            Interessenten sowie zur Wahrung berechtigter Interessen an einem sicheren und stabilen Betrieb. Die Bearbeitung
            richtet sich nach dem revidierten Datenschutzgesetz der Schweiz (revDSG).
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">4. Weitergabe an Dritte</h2>
          <p className="mt-3">
            Eine Weitergabe erfolgt nur, soweit dies für den technischen Betrieb erforderlich ist (z. B. Hosting-Provider)
            oder eine gesetzliche Pflicht besteht.
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">5. Speicherdauer</h2>
          <p className="mt-3">
            Personendaten werden nur so lange aufbewahrt, wie es für den jeweiligen Zweck erforderlich ist oder gesetzliche
            Aufbewahrungspflichten bestehen.
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">6. Ihre Rechte</h2>
          <p className="mt-3">
            Sie haben im Rahmen des revDSG insbesondere das Recht auf Auskunft, Berichtigung und, sofern anwendbar, Löschung
            oder Einschränkung der Bearbeitung Ihrer Personendaten. Anfragen richten Sie bitte an die oben genannte
            Kontaktadresse.
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">7. Datensicherheit</h2>
          <p className="mt-3">
            Es werden angemessene technische und organisatorische Massnahmen getroffen, um Personendaten vor unbefugtem
            Zugriff, Verlust oder Missbrauch zu schützen.
          </p>
        </article>

        <article className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
          <h2 className="font-display text-2xl text-ink">8. Aktualisierung</h2>
          <p className="mt-3">Diese Datenschutzerklärung kann bei Änderungen der Website oder der Rechtslage angepasst werden.</p>
        </article>
      </section>
    </>
  );
}
