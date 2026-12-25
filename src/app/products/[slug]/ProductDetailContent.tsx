"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageContext";
import {
  getLocalizedProduct,
  getLocalizedRelatedProducts,
} from "@/lib/i18n/contentTranslations";
import FibcConfigurator from "@/components/fibc/FibcConfigurator";
import InternalPageBanner from "@/components/layout/InternalPageBanner";
import {
  getProductOrigin,
  markScrollRestore,
  type ProductOrigin,
} from "@/lib/navigation/productOrigin";

export default function ProductDetailContent({ slug }: { slug: string }) {
  const { t, language } = useI18n();
  const router = useRouter();
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [origin, setOrigin] = useState<ProductOrigin | null>(null);
  const isFibc = slug === "fibc-jumbo-bags";
  const product = getLocalizedProduct(slug, language);

  useEffect(() => {
    setOrigin(getProductOrigin());
  }, [slug]);

  if (!product) return null;

  const related = getLocalizedRelatedProducts(slug, language);

  const handleOpenConfigurator = () => {
    setShowConfigurator(true);
    setTimeout(() => {
      document.getElementById("fibc-configurator")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  };

  const handleBack = () => {
    const targetPath = origin ? origin.href.split("#")[0] || "/" : "/products";
    if (origin) {
      markScrollRestore(targetPath, origin.scrollY);
      if (window.history.length > 1) {
        router.back();
        return;
      }
      router.push(origin.href);
      return;
    }
    router.push("/products");
  };

  const backLabel =
    origin?.type === "industry"
      ? `Back to ${origin.label}`
      : origin?.type === "home"
      ? `Back to ${t("nav.home")}`
      : t("products.back");

  return (
    <>
      <InternalPageBanner
        eyebrow={product.category}
        title={product.name}
        description={product.description}
      />

      {/* Breadcrumb + Overview */}
      <section className="pt-10 pb-14 md:pt-12 md:pb-16 bg-white border-b border-border">
        <div className="container-wide">
          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-2 text-xs font-mono text-secondary-text mb-10" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary transition-colors">
              {t("nav.home")}
            </Link>
            <ChevronRight size={12} />
            {origin?.type === "industry" ? (
              <>
                <Link href="/industries" className="hover:text-primary transition-colors">
                  {t("nav.industries")}
                </Link>
                <ChevronRight size={12} />
                <Link href={origin.href} className="hover:text-primary transition-colors">
                  {origin.label}
                </Link>
                <ChevronRight size={12} />
              </>
            ) : origin?.type === "home" ? null : (
              <>
                <Link href="/products" className="hover:text-primary transition-colors">
                  {t("nav.products")}
                </Link>
                <ChevronRight size={12} />
              </>
            )}
            <span className="text-primary-text font-medium">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-[1fr_55%] gap-12 lg:gap-20 items-start">
            {/* Left: info */}
            <div>
              <p className="section-label mb-4">{product.category}</p>
              <p className="font-mono text-xs text-secondary-text/80 mb-6">
                {t("products.disclaimer")}
              </p>
              <h2 className="heading-2 text-primary-text mb-5">{product.name}</h2>
              <p className="body-lg text-secondary-text mb-10">{product.description}</p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                {isFibc && (
                  <button
                    type="button"
                    onClick={handleOpenConfigurator}
                    className="btn-primary"
                  >
                    <SlidersHorizontal size={15} />
                    <span>Design Your Own Bag</span>
                  </button>
                )}
                <Link href="/contact" className={isFibc ? "btn-secondary" : "btn-primary"}>
                  {t("products.enquire")}
                  <ArrowRight size={15} />
                </Link>
                <button type="button" onClick={handleBack} className="btn-secondary">
                  <ArrowLeft size={15} />
                  {backLabel}
                </button>
              </div>
            </div>

            {/* Right: product image */}
            <div className="relative aspect-[4/3] image-frame">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 6-Stage FIBC Configurator */}
      {isFibc && showConfigurator && <FibcConfigurator />}

      {/* Specs + Applications */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Specifications */}
            <div>
              <h2 className="heading-4 text-primary-text mb-8">
                {t("products_detail.technical_parameters")}
              </h2>
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-start font-mono text-xs uppercase tracking-widest text-secondary-text py-3 pr-6 w-1/2 border-b border-border">
                      {t("products_detail.col_parameter")}
                    </th>
                    <th className="text-start font-mono text-xs uppercase tracking-widest text-secondary-text py-3 border-b border-border">
                      {t("products_detail.col_value")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.parameter}>
                      <td className="text-secondary-text py-4 pr-6 border-b border-border">
                        {spec.parameter}
                      </td>
                      <td className="font-medium text-primary-text py-4 border-b border-border">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs font-mono text-secondary-text">
                {t("products_detail.specs_note")}
              </p>
            </div>

            {/* Applications */}
            <div>
              <h2 className="heading-4 text-primary-text mb-8">
                {t("products_detail.recommended_applications")}
              </h2>
              <ul className="space-y-4">
                {product.applications.map((app, i) => (
                  <li key={i} className="flex items-start gap-4 py-4 border-b border-border">
                    <span className="font-mono text-xs text-primary font-semibold mt-0.5 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="body-base text-primary-text">{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section-padding bg-white border-t border-border">
          <div className="container-wide">
            <h2 className="heading-4 text-primary-text mb-10">{t("products.related")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/products/${rel.slug}`}
                  className="group p-6 bg-white rounded-2xl border border-border shadow-card hover:border-primary/40 hover:shadow-hover transition-all duration-300"
                >
                  <div className="aspect-[4/3] mb-5 image-frame-compact">
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="section-label mb-2">{rel.category}</p>
                  <h3 className="font-display font-semibold text-lg text-primary-text mb-2 group-hover:text-primary transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-sm text-secondary-text mb-4">{rel.tagline}</p>
                  <div className="flex items-center gap-2 text-sm text-primary font-medium group-hover:text-primary-hover">
                    {t("products.learn_more")} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product CTA */}
      <section className="section-padding bg-white border-t border-border">
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div>
              <h2 className="heading-2 text-primary-text mb-4">
                {t("cta.heading")}
              </h2>
              <p className="body-lg text-secondary-text max-w-lg">
                {t("cta.body")}
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-primary"
            >
              {t("cta.primary")} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
