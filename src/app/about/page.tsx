import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: {
    absolute: "About Vihani Transoceanic | Industrial packaging for export",
  },
  description:
    "Vihani supplies FIBC bulk bags, PP woven sacks, BOPP laminated bags, PP fabric rolls and geotextiles to industrial buyers worldwide, specified around the load.",
  alternates: {
    canonical: `${SITE.url}/about`,
  },
};

export default function AboutPage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.countryCode,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <AboutContent />
    </>
  );
}
