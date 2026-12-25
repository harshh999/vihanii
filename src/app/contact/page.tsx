import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ContactFormClient from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact Vihani Transoceanic Pvt. Ltd. for industrial packaging quotations and bulk enquiries. Reach us at dhrutika@vihanitransoceanic.com, sales@vihanitransoceanic.com, or 07945958624.",
  alternates: {
    canonical: `${SITE.url}/contact`,
  },
  openGraph: {
    title: "Contact & Request a Quote | Vihani Transoceanic",
    description:
      "Request a specification and quotation for FIBC jumbo bags, PP woven sacks, BOPP bags, and geotextiles.",
    url: `${SITE.url}/contact`,
  },
};

export default function ContactPage() {
  return <ContactFormClient />;
}
