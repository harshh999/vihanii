import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ProductsIndexContent from "./ProductsIndexContent";

export const metadata: Metadata = {
  title: "Industrial Packaging Products",
  description:
    "Browse Vihani Transoceanic's industrial packaging range: FIBC jumbo bags, PP woven sacks, BOPP laminated bags, PP fabric rolls, tarpaulins, HDPE/LDPE products, and geotextiles.",
  alternates: {
    canonical: `${SITE.url}/products`,
  },
  openGraph: {
    title: "Industrial Packaging Products | Vihani Transoceanic",
    description:
      "FIBC jumbo bags, PP woven sacks, BOPP bags, PP fabric rolls, tarpaulins, HDPE/LDPE products, and geotextiles for global supply chains.",
    url: `${SITE.url}/products`,
  },
};

export default function ProductsIndexPage() {
  return <ProductsIndexContent />;
}
