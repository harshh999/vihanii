"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageContext";
import { products } from "@/lib/content/products";
import { industries } from "@/lib/content/industries";
import { faqs } from "@/lib/content/faqs";
import HeroSection from "@/components/home/HeroSection";
import CompanySection from "@/components/home/CompanySection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import FibcCustomizerShowcase from "@/components/home/FibcCustomizerShowcase";
import GsapScope from "@/components/motion/GsapScope";
import { XRayLensHero } from "@/components/ui/xraylenshero";
import { saveProductOrigin } from "@/lib/navigation/productOrigin";

function ManufacturingPreviewSection() {
  const { t } = useI18n();

  return (
    <section className="section-padding bg-white border-t border-border">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div data-gsap="heading">
            <p data-gsap-item className="section-label mb-6">
              {t("manufacturing.eyebrow")}
            </p>
            <h2 data-gsap-item className="heading-2 text-primary-text whitespace-pre-line mb-6">
              {t("home.mfg.heading")}
            </h2>
            <p data-gsap-item className="body-lg text-secondary-text mb-8 max-w-lg">
              {t("home.mfg.body")}
            </p>
            <div data-gsap="stagger-group" className="space-y-4 mb-10">
              <div data-gsap="stagger-item" className="flex items-start gap-4">
                <span className="font-mono text-xs text-primary mt-1 font-semibold">01</span>
                <div>
                  <p className="font-medium text-primary-text text-sm">{t("home.mfg.p1_title")}</p>
                  <p className="text-sm text-secondary-text">{t("home.mfg.p1_body")}</p>
                </div>
              </div>
              <div data-gsap="stagger-item" className="flex items-start gap-4">
                <span className="font-mono text-xs text-primary mt-1 font-semibold">02</span>
                <div>
                  <p className="font-medium text-primary-text text-sm">{t("home.mfg.p2_title")}</p>
                  <p className="text-sm text-secondary-text">{t("home.mfg.p2_body")}</p>
                </div>
              </div>
              <div data-gsap="stagger-item" className="flex items-start gap-4">
                <span className="font-mono text-xs text-primary mt-1 font-semibold">03</span>
                <div>
                  <p className="font-medium text-primary-text text-sm">{t("home.mfg.p3_title")}</p>
                  <p className="text-sm text-secondary-text">{t("home.mfg.p3_body")}</p>
                </div>
              </div>
            </div>
            <Link
              href="/manufacturing-quality"
              className="btn-secondary"
            >
              {t("home.mfg.cta")}
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Quality inspection image */}
          <div data-gsap="image-reveal" className="relative aspect-[16/10] image-frame">
            <div data-gsap="parallax" className="absolute inset-0">
              <Image
                src="/vihani-home-quality-inspection.webp"
                alt="Quality control inspection of woven polypropylene fabric"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductShowcaseSection() {
  const { t } = useI18n();

  const showcaseCards = [
    {
      slug: "fibc-jumbo-bags",
      category: t("home.products.cards.fibc.category"),
      name: t("home.products.cards.fibc.name"),
      tagline: t("home.products.cards.fibc.tagline"),
      image: "/vihani-product-fibc-jumbo-bags.webp",
      alt: "Stacked FIBC jumbo bags ready for dispatch",
    },
    {
      slug: "pp-woven-sacks-bags",
      category: t("home.products.cards.pp_woven.category"),
      name: t("home.products.cards.pp_woven.name"),
      tagline: t("home.products.cards.pp_woven.tagline"),
      image: "/vihani-product-pp-woven-sacks.webp",
      alt: "Palletised PP woven sacks",
    },
    {
      slug: "bopp-bags",
      category: t("home.products.cards.bopp.category"),
      name: t("home.products.cards.bopp.name"),
      tagline: t("home.products.cards.bopp.tagline"),
      image: "/vihani-product-bopp-bags.webp",
      alt: "Printed BOPP laminated bags",
    },
    {
      slug: "pp-fabric-rolls",
      category: t("home.products.cards.fabric_rolls.category"),
      name: t("home.products.cards.fabric_rolls.name"),
      tagline: t("home.products.cards.fabric_rolls.tagline"),
      image: "/vihani-product-pp-fabric-rolls.webp",
      alt: "Rolls of woven polypropylene fabric",
    },
    {
      slug: "geotextiles",
      category: t("home.products.cards.geotextiles.category"),
      name: t("home.products.cards.geotextiles.name"),
      tagline: t("home.products.cards.geotextiles.tagline"),
      image: "/images/geotextiles-product.jpg",
      alt: "Geotextile fabric laid for ground stabilisation",
    },
  ];

  const topProducts = showcaseCards.slice(0, 3);
  const bottomProducts = showcaseCards.slice(3);

  const renderProductCard = (
    product: (typeof showcaseCards)[number],
    extraClassName = "",
    imageClassName = "w-full sm:w-36 aspect-[4/3]",
    contentClassName = "py-0.5"
  ) => (
    <Link
      key={product.slug}
      href={`/products/${product.slug}`}
      onClick={() =>
        saveProductOrigin({
          href: "/",
          label: t("nav.home"),
          type: "home",
        })
      }
      data-gsap="stagger-item"
      className={`group flex flex-col sm:flex-row gap-4 p-3.5 bg-white rounded-2xl border border-border shadow-card hover:border-primary/40 hover:shadow-hover transition-all duration-300 ${extraClassName}`}
    >
      <div className={`relative shrink-0 image-frame-compact ${imageClassName}`}>
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 640px) 100vw, 192px"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>
      <div className={`flex flex-col justify-between min-w-0 ${contentClassName}`}>
        <div>
          <p className="section-label mb-1">{product.category}</p>
          <h4 className="font-display font-semibold text-base sm:text-lg text-primary-text group-hover:text-primary transition-colors mb-0.5">
            {product.name}
          </h4>
          <p className="text-sm text-secondary-text line-clamp-2">
            {product.tagline}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-primary mt-1.5">
          {t("home.products.view_product")}{" "}
          <ArrowRight
            size={13}
            className="group-hover:translate-x-1 transition-transform"
          />
        </div>
      </div>
    </Link>
  );

  return (
    <section className="section-padding bg-white border-t border-border">
      <div className="container-wide">
        {/* Header */}
        <div
          data-gsap="heading"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-12"
        >
          <div>
            <p data-gsap-item className="section-label mb-5">{t("products.eyebrow")}</p>
            <h2 data-gsap-item className="heading-2 text-primary-text whitespace-pre-line">
              {t("products.heading")}
            </h2>
          </div>
          <Link
            data-gsap-item
            href="/products"
            className="btn-ghost group self-start sm:self-auto shrink-0"
          >
            {t("products.browse")} ↗
          </Link>
        </div>

        {/* Main 2-column layout: Left featured portfolio + Right first 3 products */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-start">
          {/* Featured portfolio card — unchanged */}
          <div data-gsap="image-reveal" className="group">
            <Link href="/products" className="block">
              <div className="p-5 bg-white rounded-2xl border border-border shadow-card hover:border-primary/40 hover:shadow-hover transition-all duration-300">
                <div data-gsap="parallax" className="relative aspect-[16/9] mb-4 image-frame-compact">
                  <Image
                    src="/vihani-home-product-range.webp"
                    alt="Vihani bulk containers and woven polypropylene product range"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <p className="section-label mb-1.5">{t("home.products.featured_eyebrow")}</p>
                <h3 className="heading-3 text-primary-text mb-2">
                  {t("home.products.featured_heading")}
                </h3>
                <p className="text-sm text-secondary-text leading-relaxed mb-3.5">
                  {t("home.products.featured_body")}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:text-primary-hover transition-colors">
                  {t("home.products.featured_cta")} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>

          {/* Right column: First 3 compact horizontal product cards */}
          <div data-gsap="stagger-group" className="flex flex-col gap-4">
            {topProducts.map((product) =>
              renderProductCard(
                product,
                "",
                "w-full sm:w-44 lg:w-[192px] aspect-[3/2]",
                "py-0.5"
              )
            )}
          </div>
        </div>

        {/* Bottom row: Remaining 2 products side by side */}
        <div
          data-gsap="stagger-group"
          className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5"
        >
          {bottomProducts.map((product) => renderProductCard(product, "h-full"))}
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  const { t } = useI18n();

  const allIndustries = [
    {
      slug: "agriculture",
      name: t("home.industries_cards.agriculture.name"),
      image: "/images/industries/agriculture.webp",
      alt: "Agricultural seeds and fertiliser woven sacks",
      imageAvailable: true,
      description: t("home.industries_cards.agriculture.desc"),
    },
    {
      slug: "cement-construction",
      name: t("home.industries_cards.cement.name"),
      image: "/images/industries/cement.jpg",
      alt: "Block-bottom and pinch-bottom cement bags",
      imageAvailable: true,
      description: t("home.industries_cards.cement.desc"),
    },
    {
      slug: "chemicals",
      name: t("home.industries_cards.chemicals.name"),
      image: "/images/industries/chemicals.jpg",
      alt: "Industrial chemical powder and granule bulk bags",
      imageAvailable: true,
      description: t("home.industries_cards.chemicals.desc"),
    },
    {
      slug: "food-grains",
      name: t("home.industries_cards.food_grains.name"),
      image: "/images/industries/food-grains.webp",
      alt: "White FIBC bulk bags in a warehouse beside heaps of rice and wheat grain",
      imageAvailable: true,
      description: t("home.industries_cards.food_grains.desc"),
    },
    {
      slug: "mining",
      name: t("home.industries_cards.mining.name"),
      image: "/images/industries/mining.webp",
      alt: "Heavy-duty FIBC bags loaded with ore and aggregates at a mine site",
      imageAvailable: true,
      description: t("home.industries_cards.mining.desc"),
    },
    {
      slug: "infrastructure",
      name: t("home.industries_cards.construction.name"),
      image: "/images/industries/construction.webp",
      alt: "Woven geotextile rolls and heavy-duty bulk bags at a construction site",
      imageAvailable: true,
      description: t("home.industries_cards.construction.desc"),
    },
  ];

  return (
    <section className="section-padding bg-background border-t border-border">
      <div className="container-wide">
        <div
          data-gsap="heading"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
        >
          <div>
            <p data-gsap-item className="section-label mb-6">{t("industries.eyebrow")}</p>
            <h2 data-gsap-item className="heading-2 text-primary-text whitespace-pre-line">
              {t("industries.heading")}
            </h2>
          </div>
          <Link data-gsap-item href="/industries" className="btn-ghost group self-start sm:self-auto shrink-0">
            {t("industries.explore")} ↗
          </Link>
        </div>

        {/* All 6 industries in a responsive fluid grid */}
        <div
          data-gsap="stagger-group"
          className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(clamp(260px,22vw,420px),1fr))] gap-6"
        >
          {allIndustries.map((ind, i) => (
            <Link
              key={ind.slug}
              href={`/industries#${ind.slug}`}
              data-gsap="stagger-item"
              className="group p-6 bg-white rounded-2xl border border-border shadow-card hover:border-primary/40 hover:shadow-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] mb-5 image-frame-compact">
                  {ind.imageAvailable ? (
                    <Image
                      src={ind.image}
                      alt={ind.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    // TODO: Replace neutral placeholder once industry image asset is added
                    <div
                      role="img"
                      aria-label={ind.alt}
                      className="w-full h-full bg-[#eef2f5]"
                    />
                  )}
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-secondary-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-secondary-text group-hover:text-primary transition-colors"
                  />
                </div>
                <h3 className="font-display font-semibold text-xl text-primary-text mb-2 group-hover:text-primary transition-colors">
                  {ind.name}
                </h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  {ind.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover)");
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section className="section-padding bg-white border-t border-border">
      <div className="container-narrow">
        <div data-gsap="heading">
          <p data-gsap-item className="section-label mb-6">{t("faq.eyebrow")}</p>
          <h2 data-gsap-item className="heading-2 text-primary-text whitespace-pre-line mb-16">
            {t("faq.heading")}
          </h2>
        </div>

        <div className="divide-y divide-border">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="py-5"
                onMouseEnter={() => {
                  if (canHover) setOpenIndex(i);
                }}
                onMouseLeave={() => {
                  if (canHover) setOpenIndex(null);
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) {
                      setOpenIndex(i);
                    }
                  }}
                  className="w-full flex items-start justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span
                    className={`font-display font-medium text-lg transition-colors duration-200 ${isOpen
                      ? "text-[#0a4a6e]"
                      : "text-primary-text group-hover:text-primary"
                      }`}
                  >
                    {t(`faq.items.q_${i + 1}`)}
                  </span>
                  <span
                    className={`shrink-0 mt-1 font-mono transition-transform duration-200 ${isOpen ? "rotate-180 text-[#0a4a6e]" : "text-secondary-text"
                      }`}
                  >
                    ↓
                  </span>
                </button>
                <motion.div
                  id={`faq-answer-${i}`}
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: reduce ? 0 : 0.25,
                    ease: "easeOut",
                  }}
                  className="overflow-hidden"
                >
                  <p className="body-base text-secondary-text max-w-[65ch] pt-3 pb-6">
                    {t(`faq.items.a_${i + 1}`)}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { t } = useI18n();

  return (
    <GsapScope>
      <HeroSection />
      <CompanySection />
      <CapabilitiesSection />
      <ManufacturingPreviewSection />
      <ProductShowcaseSection />
      <FibcCustomizerShowcase />
      <IndustriesSection />
      <FAQSection />
      <XRayLensHero
        eyebrow={t("xray.eyebrow")}
        title={t("xray.title")}
        hiddenTitle={t("xray.hidden_title")}
        description={t("xray.description")}
        primaryCta={{
          label: t("cta.primary"),
          href: "/contact",
        }}
        secondaryCta={{
          label: t("hero.cta_secondary"),
          href: "/products",
        }}
      />
    </GsapScope>
  );
}
