"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageContext";
import {
  getLocalizedIndustries,
  getLocalizedProduct,
} from "@/lib/i18n/contentTranslations";
import { saveProductOrigin } from "@/lib/navigation/productOrigin";
import InternalPageBanner from "@/components/layout/InternalPageBanner";

export default function IndustriesContent() {
  const { t, language } = useI18n();
  const localizedIndustries = getLocalizedIndustries(language);

  return (
    <>
      <InternalPageBanner
        eyebrow={t("industries_page.eyebrow")}
        title={t("industries_page.heading")}
        description={t("industries_page.body")}
        image="/images/industries-header-banner-v2.jpg"
      />

      {/* Industries */}
      <div className="bg-background">
        {localizedIndustries.map((industry, idx) => {
          const industryProducts = industry.productSlugs
            .map((slug) => getLocalizedProduct(slug, language))
            .filter(Boolean);

          return (
            <section
              key={industry.slug}
              id={industry.slug}
              className="section-padding border-b border-border bg-white scroll-mt-[clamp(5.5rem,6vw,7rem)]"
            >
              {industry.slug === "cement" && (
                <span
                  id="cement-construction"
                  className="block scroll-mt-[clamp(5.5rem,6vw,7rem)]"
                  aria-hidden="true"
                />
              )}
              {industry.slug === "construction" && (
                <span
                  id="infrastructure"
                  className="block scroll-mt-[clamp(5.5rem,6vw,7rem)]"
                  aria-hidden="true"
                />
              )}
              <div className="container-wide">
                <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-24">
                  {/* Left: Industry info & Visual */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-mono text-xs text-primary font-semibold">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-border" />
                    </div>
                    <h2 className="heading-2 text-primary-text mb-4">
                      {industry.name}
                    </h2>

                    {industry.image && (
                      <div className="relative aspect-[16/10] mb-6 image-frame">
                        <Image
                          src={industry.image}
                          alt={industry.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <p className="body-lg text-secondary-text mb-4">
                      {industry.description}
                    </p>
                    <p className="body-base text-secondary-text/80 mb-8">
                      {industry.requirements}
                    </p>
                    <Link
                      href="/contact"
                      className="btn-secondary inline-flex"
                    >
                      {t("industries.enquire_cta", { industry: industry.name })}
                      <ArrowRight size={15} />
                    </Link>
                  </div>

                  {/* Right: Recommended products */}
                  <div>
                    <p className="section-label mb-8">
                      {t("industries_page.recommended_for", { industry: industry.name })}
                    </p>
                    <div className="space-y-4">
                      {industryProducts.map((product) => {
                        if (!product) return null;
                        return (
                          <Link
                            key={product.slug}
                            href={`/products/${product.slug}`}
                            onClick={() =>
                              saveProductOrigin({
                                href: `/industries#${industry.slug}`,
                                label: industry.name,
                                type: "industry",
                              })
                            }
                            className="group flex items-center justify-between gap-5 p-4 sm:p-5 bg-white rounded-xl border border-border shadow-card hover:border-primary/40 hover:shadow-hover transition-all duration-300"
                          >
                            <div className="relative w-16 h-16 sm:w-20 sm:h-20 image-frame-compact shrink-0">
                              <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="80px"
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="section-label text-[10px] mb-1">
                                {product.category}
                              </p>
                              <h3 className="font-display font-semibold text-primary-text group-hover:text-primary transition-colors text-base truncate">
                                {product.name}
                              </h3>
                              <p className="text-xs text-secondary-text mt-0.5 line-clamp-1">
                                {product.tagline}
                              </p>
                            </div>
                            <ArrowRight
                              size={16}
                              className="text-primary group-hover:translate-x-1 transition-all shrink-0"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA */}
      <section className="section-padding bg-white border-t border-border">
        <div className="container-wide text-center">
          <h2 className="heading-2 text-primary-text mb-5">
            {t("cta.heading")}
          </h2>
          <p className="body-lg text-secondary-text mb-8 max-w-lg mx-auto">
            {t("cta.body")}
          </p>
          <Link
            href="/contact"
            className="btn-primary"
          >
            {t("cta.primary")} <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
