import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import IndustriesContent from "./IndustriesContent";

export const metadata: Metadata = {
  title: "Industries Served",
  description:
    "Vihani Transoceanic serves agriculture, cement, fertilizer / chemical, food grains, mining, and construction industries with engineered bulk packaging solutions.",
  alternates: {
    canonical: `${SITE.url}/industries`,
  },
  openGraph: {
    title: "Industries Served | Vihani Transoceanic",
    description:
      "Specialised industrial packaging for agriculture, cement, fertilizer / chemical, food grains, mining, and construction.",
    url: `${SITE.url}/industries`,
  },
};

export default function IndustriesPage() {
  return <IndustriesContent />;
}
