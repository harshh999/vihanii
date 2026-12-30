import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CurtainLayout from "@/components/layout/CurtainLayout";
import SmoothScroll from "@/components/SmoothScroll";
import { I18nProvider } from "@/lib/i18n/LanguageContext";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Vihani Transoceanic | FIBC Jumbo Bags, PP Woven Sacks & Geotextiles",
    template: "%s | Vihani Transoceanic",
  },
  description:
    "Export manufacturer and supplier of FIBC jumbo bags, PP woven sacks, BOPP laminated bags, PP fabric rolls, and geotextiles for global industrial supply chains.",
  keywords: [
    "FIBC jumbo bags manufacturer",
    "FIBC bags supplier India",
    "PP woven sacks manufacturer",
    "BOPP laminated bags manufacturer",
    "PP woven fabric manufacturer",
    "Industrial packaging manufacturer",
    "Geotextile manufacturer",
    "Bulk packaging solutions",
    "HDPE LDPE packaging products",
    "Industrial packaging exporter",
  ],
  authors: [{ name: "Vihani Transoceanic Pvt. Ltd." }],
  openGraph: {
    type: "website",
    siteName: "Vihani Transoceanic Pvt. Ltd.",
    locale: "en_US",
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/images/logo/vihani-logo-header.png`,
    email: SITE.contactEmail,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.contactPhone,
      email: SITE.contactEmail,
      contactType: "sales",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.countryCode,
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
  };

  return (
    <html lang="en" dir="ltr">
      <head>
        <script
          id="gtm-script"
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KVW2FJJ5"
        />
        <script
          id="gtm-datalayer"
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-primary-text font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#005B7F] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <SmoothScroll>
          <I18nProvider>
            <Navbar />
            <CurtainLayout footer={<Footer />}>
              {children}
            </CurtainLayout>
          </I18nProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
