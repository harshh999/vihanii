import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ManufacturingContent from "./ManufacturingContent";

export const metadata: Metadata = {
  title: {
    absolute: "Manufacturing & Quality | Vihani Transoceanic",
  },
  description:
    "How Vihani packaging is specified, checked and prepared for export. Technical data sheets and test certificates available on request.",
  alternates: {
    canonical: `${SITE.url}/manufacturing-quality`,
  },
};

export default function ManufacturingQualityPage() {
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
      <ManufacturingContent />
    </>
  );
}
