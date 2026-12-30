import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Vihani Transoceanic Pvt. Ltd. Learn how we collect, use, store, protect, and disclose personal and business information.",
  alternates: {
    canonical: `${SITE.url}/privacy`,
  },
  openGraph: {
    title: "Privacy Policy | Vihani Transoceanic",
    description:
      "How Vihani Transoceanic Pvt. Ltd. collects, uses, stores, protects, and discloses information.",
    url: `${SITE.url}/privacy`,
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
