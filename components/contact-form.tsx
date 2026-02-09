"use client";

import { FormEvent, useMemo, useState } from "react";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
};

const initialData: FormData = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  consent: false
};

export function ContactForm() {
  const [data, setData] = useState<FormData>(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const validationError = useMemo(() => {
    if (!data.fullName.trim()) return "Bitte geben Sie Ihren Namen ein.";
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    if (data.message.trim().length < 15) return "Ihre Nachricht sollte mindestens 15 Zeichen enthalten.";
    if (!data.consent) return "Bitte stimmen Sie der Datenverarbeitung zu.";
    return null;
  }, [data]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      if (typeof window !== "undefined" && !window.navigator.onLine) {
        throw new Error("Keine Internetverbindung erkannt.");
      }

      setSuccess(
        "Vielen Dank. Ihre Anfrage wurde im Demo-Frontend erfasst. Für den Livebetrieb kann dieses Formular mit einem Backend verbunden werden."
      );
      setData(initialData);
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : "Senden fehlgeschlagen.";
      setError(`Fehler: ${message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-[1.5rem] border border-ink/10 bg-white p-6 shadow-soft">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-ink/80">
          Name*
          <input
            value={data.fullName}
            onChange={(e) => setData((s) => ({ ...s, fullName: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-ink outline-none ring-accent/40 transition focus:ring"
            autoComplete="name"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-ink/80">
          E-Mail*
          <input
            type="email"
            value={data.email}
            onChange={(e) => setData((s) => ({ ...s, email: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-ink outline-none ring-accent/40 transition focus:ring"
            autoComplete="email"
            required
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-ink/80">
          Telefon
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => setData((s) => ({ ...s, phone: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-ink outline-none ring-accent/40 transition focus:ring"
            autoComplete="tel"
          />
        </label>
        <label className="space-y-2 text-sm text-ink/80">
          Gewünschte Leistung
          <input
            value={data.service}
            onChange={(e) => setData((s) => ({ ...s, service: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-ink outline-none ring-accent/40 transition focus:ring"
            placeholder="z. B. Schnitt & Farbe"
          />
        </label>
      </div>

      <label className="space-y-2 text-sm text-ink/80">
        Nachricht*
        <textarea
          value={data.message}
          onChange={(e) => setData((s) => ({ ...s, message: e.target.value }))}
          className="min-h-36 w-full rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-ink outline-none ring-accent/40 transition focus:ring"
          required
        />
      </label>

      <label className="flex items-start gap-3 rounded-xl border border-ink/10 bg-canvas px-4 py-3 text-sm text-ink/75">
        <input
          type="checkbox"
          checked={data.consent}
          onChange={(e) => setData((s) => ({ ...s, consent: e.target.checked }))}
          className="mt-0.5 h-4 w-4 rounded border-ink/30 text-accent focus:ring-accent"
          required
        />
        Ich stimme zu, dass meine Angaben zur Bearbeitung der Anfrage gemäss Datenschutzerklärung verarbeitet werden.
      </label>

      {error ? <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
      {success ? <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p> : null}

      <button
        disabled={submitting}
        className="w-full rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? "Wird gesendet ..." : "Anfrage absenden"}
      </button>
    </form>
  );
}
