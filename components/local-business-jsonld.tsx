import { company } from "@/lib/site-data";

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: company.name,
    image: `${company.website}og-image.svg`,
    url: company.website,
    telephone: "+41 34 448 40 00",
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.zip,
      addressLocality: company.address.city,
      addressCountry: "CH"
    },
    areaServed: company.serviceArea,
    openingHours: company.openingHoursSchema,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+41 34 448 40 00",
      contactType: "customer service",
      areaServed: "CH",
      availableLanguage: ["de", "fr", "en"]
    },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Damenfrisuren" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Herrenfrisuren" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kinderhaarschnitte" } }
    ]
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
