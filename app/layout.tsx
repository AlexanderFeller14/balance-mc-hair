import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL(company.website),
  title: {
    default: "Balance & Mc Hair | Friseursalon in Lyssach",
    template: "%s | Balance & Mc Hair"
  },
  description:
    "Balance & Mc Hair in Lyssach bietet moderne Frisuren für Damen, Herren und Kinder. Termin online buchen oder direkt anrufen.",
  openGraph: {
    type: "website",
    locale: "de_CH",
    url: company.website,
    siteName: company.name,
    title: "Balance & Mc Hair | Friseursalon in Lyssach",
    description:
      "Schnitt, Farbe, Styling und Brautfrisuren in Lyssach. Persönliche Beratung und zentrale Lage an der Bernstrasse 3-5.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Balance & Mc Hair in Lyssach"
      }
    ]
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de-CH" suppressHydrationWarning>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
