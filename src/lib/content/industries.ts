import type { Industry } from "@/types";

export const industries: Industry[] = [
  {
    slug: "agriculture",
    name: "Agriculture",
    description:
      "Durable packaging solutions for seeds, fertilizers, animal feed, and harvested produce. Our woven sacks and FIBC bags are designed to protect agricultural inputs and outputs during storage and transport across varying climate conditions.",
    requirements:
      "Agricultural packaging must manage moisture, UV exposure, and rough handling across supply chains that span farm, warehouse, and retail. Breathable constructions are preferred for grains; laminated options for fertilizers and chemicals.",
    productSlugs: [
      "fibc-jumbo-bags",
      "pp-woven-sacks-bags",
      "bopp-bags",
      "hdpe-ldpe-products",
      "tarpaulins",
    ],
    image: "/images/industries/agriculture.webp",
  },
  {
    slug: "cement",
    name: "Cement",
    description:
      "High-strength, moisture-resistant bags engineered for the cement and building materials industry. Available in block-bottom, pinch-bottom, and open-mouth configurations with premium BOPP print options for brand differentiation.",
    requirements:
      "Cement packaging requires high burst strength, excellent seam integrity, and moisture resistance. BOPP-laminated bags deliver retail-grade aesthetics while maintaining the structural load performance required for stacking and handling.",
    productSlugs: ["pp-woven-sacks-bags", "bopp-bags", "fibc-jumbo-bags"],
    image: "/images/industries/cement.webp",
  },
  {
    slug: "chemicals",
    name: "Fertilizer / Chemical",
    description:
      "Safe, reliable packaging for fertilizers, chemical powders, granules, and hazardous materials. Our FIBC bags include UN-certified options, and PE liners provide additional moisture and contamination barriers.",
    requirements:
      "Fertilizer and chemical packaging demands chemical compatibility, barrier integrity, and — for classified materials — UN certification. Liner configurations are tailored to the specific material handled, from inert minerals to regulated substances.",
    productSlugs: [
      "fibc-jumbo-bags",
      "pp-woven-sacks-bags",
      "hdpe-ldpe-products",
      "pp-pouches-flexible-packaging",
    ],
    image: "/images/industries/chemicals.webp",
  },
  {
    slug: "food-grains",
    name: "Food Grains",
    description:
      "Food-safe packaging for rice, wheat, pulses, sugar, and other consumable grains. Our bags meet food-contact standards and are available with breathable or laminated constructions to suit different storage needs.",
    requirements:
      "Food-grade packaging must be manufactured under clean conditions using food-contact grade resins. Breathable constructions prevent condensation in grain storage; laminated options maintain product presentation in retail environments.",
    productSlugs: [
      "pp-woven-sacks-bags",
      "bopp-bags",
      "fibc-jumbo-bags",
      "pp-pouches-flexible-packaging",
    ],
    image: "/images/industries/food-grains.webp",
  },
  {
    slug: "mining",
    name: "Mining",
    description:
      "Heavy-duty bulk containers and sacks for mineral ores, aggregates, and industrial powders. Engineered for high fill weights and rough handling conditions typical of mining and quarry operations.",
    requirements:
      "Mining applications involve abrasive materials, high fill weights, and mechanical handling. FIBC bags with reinforced loop construction and high safety factors are essential. Dustproof closures prevent leakage of fine mineral powders.",
    productSlugs: [
      "fibc-jumbo-bags",
      "pp-woven-sacks-bags",
      "tarpaulins",
      "geotextiles",
    ],
    image: "/images/industries/mining.webp",
  },
  {
    slug: "construction",
    name: "Construction",
    description:
      "Packaging and technical fabrics for construction sites, infrastructure development, and civil engineering. Our geotextiles, tarpaulins, and woven sacks support site operations from material handling to ground stabilization.",
    requirements:
      "Construction sites require packaging that withstands outdoor exposure, UV radiation, and mechanical stress. Geotextiles and tarpaulins complement the material packaging range for infrastructure and civil engineering projects.",
    productSlugs: [
      "geotextiles",
      "tarpaulins",
      "fibc-jumbo-bags",
      "pp-woven-sacks-bags",
    ],
    image: "/images/industries/construction.webp",
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
