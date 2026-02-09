import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { PricesClient } from "./prices-client";

export const metadata: Metadata = {
  title: "Preise",
  description:
    "Preisübersicht für Coiffeur Balance und Coiffeur Mc Hair mit direkter Auswahl zwischen beiden Bereichen."
};

export default function PreisePage() {
  return (
    <>
      <PageIntro
        eyebrow="Preise"
        title="Preisübersicht"
        text="Wählen Sie den gewünschten Bereich und sehen Sie die jeweilige Preisliste direkt auf dieser Seite."
      />
      <PricesClient />
    </>
  );
}
