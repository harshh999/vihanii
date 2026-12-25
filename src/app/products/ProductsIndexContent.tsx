"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import GsapScope from "@/components/motion/GsapScope";
import { useI18n } from "@/lib/i18n/LanguageContext";
import { getLocalizedProducts } from "@/lib/i18n/contentTranslations";
import { saveProductOrigin } from "@/lib/navigation/productOrigin";
import InternalPageBanner from "@/components/layout/InternalPageBanner";

export default function ProductsIndexContent() {
  const { t, language } = useI18n();
  const localizedProducts = getLocalizedProducts(language);

  return (
    <GsapScope>
      <InternalPageBanner
        eyebrow={t("products_page.eyebrow")}
        title={t("products_page.heading")}
        description={t("products_page.body")}
        image="/images/products-header-banner.jpg"
      />

      {/* Products grid */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div
            data-gsap="stagger-group"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 border border-border rounded-2xl overflow-hidden shadow-card"
          >
            {localizedProducts.map((product, i) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                onClick={() =>
                  saveProductOrigin({
                    href: "/products",
                    label: t("nav.products"),
                    type: "products",
                  })
                }
                data-gsap="stagger-item"
                className={`group p-8 bg-white hover:bg-subtle-surface/50 transition-all duration-300 ${
                  i % 4 !== 3 ? "xl:border-r border-border" : ""
                } ${i % 3 !== 2 ? "lg:border-r border-border" : ""} ${
                  i % 2 !== 1 ? "sm:border-r border-border" : ""
                } ${i < localizedProducts.length - (localizedProducts.length % 4 || 4) ? "border-b border-border" : ""}`}
              >
                {/* Product image */}
                <div className="aspect-[4/3] image-frame-compact mb-6">
                  <Image
                    src={product.image}
                    alt={`${product.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <p className="section-label mb-2">
                  {product.category}
                </p>
                <h2 className="font-display font-semibold text-lg text-primary-text group-hover:text-primary transition-colors mb-3">
                  {product.name}
                </h2>
                <p className="text-sm text-secondary-text mb-5 line-clamp-2">
                  {product.tagline}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:text-primary-hover transition-colors">
                  {t("products.learn_more")} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white border-t border-border">
        <div data-gsap="section" className="container-wide text-center">
          <h2 className="heading-3 text-primary-text mb-4">
            {t("cta.heading")}
          </h2>
          <p className="body-lg text-secondary-text mb-8 max-w-lg mx-auto">
            {t("cta.body")}
          </p>
          <Link href="/contact" className="btn-primary inline-flex">
            {t("cta.primary")} <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </GsapScope>
  );
}
