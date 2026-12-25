import type { Product } from "@/types";

export const products: Product[] = [
  {
    slug: "fibc-jumbo-bags",
    name: "FIBC / Jumbo Bags",
    category: "FIBC / Bulk Bags",
    tagline: "Engineered for the weight of industry.",
    description:
      "Our FIBC / Bulk Bags (Flexible Intermediate Bulk Container) are engineered for the efficient storage and transportation of bulk granular, powdered, and semi-flowable materials. Available in capacities from 500 kg to 2,000 kg and 90 GSM - 240 GSM fabric weights, they are manufactured using high-tenacity woven polypropylene fabric and can be supplied with a variety of filling and discharge options including top and bottom spouts, duffle tops, and full open tops. UN-certified variants are available for hazardous goods transport.",
    image: "/vihani-product-fibc-jumbo-bags.webp",
    applications: [
      "Cement and building materials",
      "Chemical powders and granules",
      "Agricultural grains and seeds",
      "Mining and mineral ores",
      "Food-grade bulk ingredients",
    ],
    specs: [
      { parameter: "Capacity Range", value: "500 kg – 2,000 kg" },
      { parameter: "Fabric GSM", value: "90 GSM - 240 GSM" },
      {
        parameter: "Bag Types",
        value: "U-panel, Circular, Baffle, Cross-corner",
      },
      {
        parameter: "Closure Options",
        value: "Spout top, Duffle top, Full open top",
      },
      { parameter: "Safety Factor", value: "5:1 (Single-Trip) / 6:1 (Multi-Trip)" },
      { parameter: "Raw Material", value: "100% Virgin PP Resin" },
      { parameter: "Coating", value: "Laminated / Unlaminated" },
      {
        parameter: "UN Certification",
        value: "Available for hazardous goods transport",
      },
      {
        parameter: "UV Stabilization",
        value: "200–1,200 KLY (tailored to geography)",
      },
    ],
    relatedSlugs: [
      "pp-woven-sacks-bags",
      "hdpe-ldpe-products",
      "geotextiles",
    ],
  },
  {
    slug: "pp-woven-sacks-bags",
    name: "PP Woven Sacks and Bags",
    category: "Standard Packaging",
    tagline: "Durable. Dependable. Delivered at scale.",
    description:
      "Polypropylene woven sacks are the workhorse of industrial packaging. Manufactured from flat or tubular woven PP tapes, these sacks provide excellent tensile strength, tear resistance, and moisture management for a wide variety of bulk materials. Available in laminated and unlaminated constructions with multi-color flexographic or gravure print options.",
    image: "/vihani-product-pp-woven-sacks.webp",
    applications: [
      "Fertilizers and agrochemicals",
      "Food grains: rice, wheat, pulses",
      "Animal feed and compound",
      "Cement and construction aggregates",
      "Salt and mineral powders",
      "Sand and silica",
    ],
    specs: [
      { parameter: "Capacity Range", value: "10 kg - 100 kg" },
      { parameter: "Fabric GSM", value: "45 GSM - 90 GSM" },
      { parameter: "Fabric Type", value: "Flat / Tubular woven PP" },
      { parameter: "Lamination", value: "BOPP / PE laminated or unlaminated" },
      {
        parameter: "Closure Options",
        value: "Open mouth sewn, Pinch bottom, Heat seal",
      },
      {
        parameter: "Printing",
        value: "Flexographic or gravure, up to 8 colours",
      },
      { parameter: "Inner Liner", value: "PE liner available on request" },
      { parameter: "Handle Options", value: "Available on request" },
    ],
    relatedSlugs: [
      "fibc-jumbo-bags",
      "bopp-bags",
      "pp-pouches-flexible-packaging",
    ],
  },
  {
    slug: "pp-pouches-flexible-packaging",
    name: "Flexible Pouches & Flexible Packaging",
    category: "Flexible Packaging",
    tagline: "Presentation meets protection.",
    description:
      "Our PP pouches and flexible packaging solutions cater to applications where presentation, shelf appeal, and product protection are equally important. These lighter-weight packages are suitable for food, consumer goods, and industrial components. Options include stand-up pouches, gusseted bags, and wicketed packs with multi-color gravure or flexographic printing.",
    image: "/vihani-product-pp-pouches-flexible-packaging.webp",
    applications: [
      "Retail food products",
      "Consumer goods packaging",
      "Small-volume industrial parts",
      "Seed and spice pouches",
      "Promotional and sample packs",
    ],
    specs: [
      {
        parameter: "Pouch Types",
        value: "Stand-up, Gusseted, Wicketed, Flat",
      },
      {
        parameter: "Printing",
        value: "Gravure or flexographic, multi-color",
      },
      { parameter: "Closures", value: "Heat seal, Zip lock, Spout (optional)" },
      { parameter: "Materials", value: "PP, CPP, BOPP, PET laminates" },
      {
        parameter: "Customization",
        value: "Full surface print, window, zipper",
      },
    ],
    relatedSlugs: ["pp-woven-sacks-bags", "bopp-bags", "hdpe-ldpe-products"],
  },
  {
    slug: "pp-fabric-rolls",
    name: "PP Fabric Rolls",
    category: "Raw Materials",
    tagline: "The substrate for downstream fabrication.",
    description:
      "PP Fabric Rolls are flat or tubular woven polypropylene fabric supplied in continuous rolls. They serve as the base material for bag converters, fabricators, and manufacturers who cut and sew their own packaging products. Available in a range of widths, weave densities, and GSM weights, supplied laminated or unlaminated.",
    image: "/vihani-product-pp-fabric-rolls.webp",
    applications: [
      "Bag conversion and fabrication",
      "Packaging manufacturers",
      "Protective wrapping material",
      "Industrial lining applications",
    ],
    specs: [
      { parameter: "Form", value: "Flat / Tubular rolls" },
      { parameter: "Capacity", value: "On request" },
      { parameter: "Coating Options", value: "Laminated / Unlaminated" },
      { parameter: "Width Range", value: "Custom — available on request" },
      { parameter: "GSM Range", value: "45 GSM - 240 GSM" },
      { parameter: "Roll Length", value: "Custom per order" },
    ],
    relatedSlugs: [
      "pp-woven-sacks-bags",
      "fibc-jumbo-bags",
      "hdpe-ldpe-products",
    ],
  },
  {
    slug: "bopp-bags",
    name: "BOPP Bags",
    category: "Premium Packaging",
    tagline: "Where brand visibility meets structural performance.",
    description:
      "BOPP (Biaxially Oriented Polypropylene) bags combine the strength of a woven PP substrate with a high-clarity BOPP film overlay, delivering photographic-quality graphics and excellent shelf presence. Widely used where brand visibility and product aesthetics are priorities, such as retail-facing cement, fertilizer, pet food, and specialty chemical packaging.",
    image: "/vihani-product-bopp-bags.webp",
    applications: [
      "Branded cement and building products",
      "Retail fertilizer bags",
      "Pet food and animal nutrition",
      "Specialty chemicals",
      "Rice and premium food grains",
    ],
    specs: [
      { parameter: "Capacity Range", value: "10 kg - 50 kg" },
      { parameter: "Fabric GSM", value: "45 GSM - 90 GSM" },
      { parameter: "Outer Layer", value: "BOPP laminated film" },
      { parameter: "Inner Layer", value: "Woven PP substrate" },
      {
        parameter: "Printing",
        value: "Rotogravure — photo-quality, up to 10 colors",
      },
      {
        parameter: "Closure Options",
        value: "Pinch bottom, Open mouth sewn",
      },
      { parameter: "Inner Liner", value: "PE liner available on request" },
    ],
    relatedSlugs: [
      "pp-woven-sacks-bags",
      "pp-pouches-flexible-packaging",
      "hdpe-ldpe-products",
    ],
  },
  {
    slug: "tarpaulins",
    name: "Tarpaulins",
    category: "Protective Covers",
    tagline: "Heavy-duty protection for exposed environments.",
    description:
      "Our tarpaulins are manufactured from high-density woven polyethylene or polypropylene with reinforced edges and UV stabilization for extended outdoor life. Used as protective covers for open-truck cargo, construction sites, agricultural storage, and industrial yards. Available in standard and custom sizes with options for reinforced grommets and heat-sealed seams.",
    image: "/vihani-product-tarpaulins.webp",
    applications: [
      "Truck and cargo covering",
      "Construction site protection",
      "Agricultural produce storage",
      "Industrial yard covers",
      "Temporary shelter and ground sheets",
    ],
    specs: [
      { parameter: "Material", value: "HDPE / PP woven laminated" },
      {
        parameter: "UV Stabilization",
        value: "Yes — rated for extended outdoor exposure",
      },
      {
        parameter: "Edge Finish",
        value: "Reinforced hem with aluminium grommets",
      },
      { parameter: "Seam Type", value: "Heat-sealed (custom) / Sewn" },
      { parameter: "Sizes", value: "Standard and custom dimensions available" },
    ],
    relatedSlugs: ["pp-fabric-rolls", "hdpe-ldpe-products", "geotextiles"],
  },
  {
    slug: "hdpe-ldpe-products",
    name: "HDPE / LDPE Products",
    category: "Polyethylene Products",
    tagline: "Moisture barriers and flexible solutions.",
    description:
      "Our HDPE (High-Density Polyethylene) and LDPE (Low-Density Polyethylene) product range includes liner bags, shrink films, stretch wraps, and flat or gusseted poly bags. These products provide moisture barriers, chemical resistance, and flexibility, making them suitable for inner liners in FIBC and woven sacks as well as standalone packaging for industrial components.",
    image: "/vihani-product-hdpe-ldpe.webp",
    applications: [
      "FIBC inner liners",
      "Industrial shrink wrapping",
      "Moisture-barrier packaging",
      "Pallet stretch wrapping",
      "General-purpose poly bags",
    ],
    specs: [
      {
        parameter: "Materials",
        value: "HDPE, LDPE, LLDPE",
      },
      {
        parameter: "Products",
        value: "Liner bags, shrink films, stretch wrap, poly bags",
      },
      { parameter: "Gauge Range", value: "Available on request" },
      {
        parameter: "Customization",
        value: "Width, length, gauge, anti-static options",
      },
    ],
    relatedSlugs: [
      "fibc-jumbo-bags",
      "pp-woven-sacks-bags",
      "tarpaulins",
    ],
  },
  {
    slug: "geotextiles",
    name: "Geotextiles",
    category: "Infrastructure Materials",
    tagline: "Engineered fabric for the ground beneath the structure.",
    description:
      "Geotextile fabrics from Vihani Transoceanic are designed for civil engineering and infrastructure applications including soil stabilization, erosion control, drainage, separation, and reinforcement. Available in both woven and non-woven constructions, these fabrics conform to applicable engineering standards and are supplied in roll form for ease of deployment on-site.",
    image: "/images/geotextiles-product.jpg",
    applications: [
      "Road and highway construction",
      "Railway embankment stabilization",
      "Erosion control on slopes and embankments",
      "Landfill and drainage systems",
      "Foundation reinforcement",
    ],
    specs: [
      { parameter: "Capacity", value: "On request" },
      { parameter: "GSM Range", value: "70 GSM - 330 GSM" },
      { parameter: "Construction", value: "Woven / Non-woven" },
      { parameter: "Supply Form", value: "Roll form" },
      {
        parameter: "Applications",
        value: "Separation, Filtration, Drainage, Reinforcement, Barrier",
      },
      {
        parameter: "Standards",
        value: "Conforms to applicable engineering standards",
      },
    ],
    relatedSlugs: ["tarpaulins", "pp-fabric-rolls", "hdpe-ldpe-products"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string): Product[] {
  const product = getProductBySlug(slug);
  if (!product) return [];
  return product.relatedSlugs
    .map((s) => getProductBySlug(s))
    .filter(Boolean) as Product[];
}
