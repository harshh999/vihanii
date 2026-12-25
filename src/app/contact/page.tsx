import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ContactFormClient from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact Vihani Transoceanic Pvt. Ltd. for industrial packaging quotations. Reach Dhrutika at dhrutika@vihanitransoceanic.com or +91 9898424246, or sales@vihanitransoceanic.com.",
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
