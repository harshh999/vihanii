"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowRight } from "lucide-react";
import RotatingWord from "@/components/layout/RotatingWord";
import { CONTACT_EMAIL, ENQUIRY_RECIPIENT_EMAIL, SALES_EMAIL, SITE } from "@/lib/site";
import { useI18n } from "@/lib/i18n/LanguageContext";

export default function Footer() {
  const { t, direction } = useI18n();
  const year = new Date().getFullYear();

  const navLinks = [
    { label: t("footer.nav_about"), href: "/about" },
    { label: t("footer.nav_products"), href: "/products" },
    { label: t("footer.nav_industries"), href: "/industries" },
    { label: t("footer.nav_manufacturing"), href: "/manufacturing-quality" },
    { label: t("footer.nav_contact"), href: "/contact" },
  ];

  const productLinks = [
    { label: t("footer.prod_fibc"), href: "/products/fibc-jumbo-bags" },
    { label: t("footer.prod_pp_woven"), href: "/products/pp-woven-sacks-bags" },
    { label: t("footer.prod_bopp"), href: "/products/bopp-bags" },
    { label: t("footer.prod_fabric_rolls"), href: "/products/pp-fabric-rolls" },
    { label: t("footer.prod_geotextiles"), href: "/products/geotextiles" },
  ];

  return (
    <footer
      dir={direction}
      className="relative w-full bg-[var(--footer-bg)] text-white"
    >
      <div className="container-wide flex flex-col gap-[clamp(20px,3vh,40px)] py-[clamp(32px,5vh,64px)] relative">
        {/* Top: Rotating Editorial Headline */}
        <div>
          <h2 className="font-display font-semibold text-[clamp(2rem,4.2vw,4.5rem)] leading-[1.05] tracking-[-0.03em] text-white">
            {t("footer.headline_prefix")} <RotatingWord />
          </h2>
        </div>

        {/* Middle: Brand, Navigation, Products & Approved Contacts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[clamp(20px,3vh,40px)] py-[clamp(18px,2.8vh,32px)] border-t border-b border-white/15">
          {/* Col 1: Official White Logo & Concise Description */}
          <div>
            <Link
              href="/"
              className="inline-flex flex-col items-start mb-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Vihani Transoceanic Home"
            >
              <Image
                src="/images/logo/vihani-logo-white.png"
                alt="Vihani Transoceanic logo"
                width={1024}
                height={194}
                className="h-7 sm:h-8 w-auto object-contain object-left"
              />
              <span className="mt-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.29em] text-white uppercase leading-none">
                TRANSOCEANIC PVT. LTD
              </span>
            </Link>
            <p className="text-[0.9rem] text-white/75 leading-snug max-w-sm mb-2.5">
              {t("footer.description")}
            </p>
            <p className="text-[0.82rem] text-white/60 leading-snug max-w-sm mb-3">
              {SITE.address.line1}, {SITE.address.line2}, {SITE.address.city}
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#88C4DA] hover:text-white transition-colors"
            >
              <span>{t("footer.submit_rfq")}</span>
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-white/55 mb-2.5 font-semibold">
              {t("footer.company_nav")}
            </p>
            <nav
              className="flex flex-col space-y-1.5"
              aria-label="Footer Main Navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[0.9rem] text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3: Product Highlights */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-white/55 mb-2.5 font-semibold">
              {t("footer.product_nav")}
            </p>
            <nav
              className="flex flex-col space-y-1.5"
              aria-label="Footer Product Navigation"
            >
              {productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[0.9rem] text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 4: Approved Contact Emails */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-white/55 mb-2.5 font-semibold">
              {t("contact.direct.heading")}
            </p>
            <div className="space-y-2.5">
              <div>
                <span className="text-xs text-white/60 block mb-0.5">
                  {t("footer.sales_quotations_label")}
                </span>
                <a
                  href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-[0.9rem] text-white hover:text-[#88C4DA] font-medium transition-colors"
                >
                  <Mail size={14} className="text-white/80 shrink-0" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
              <div>
                <span className="text-xs text-white/60 block mb-0.5">
                  {t("footer.sales_label")}
                </span>
                <a
                  href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-[0.9rem] text-white hover:text-[#88C4DA] font-medium transition-colors"
                >
                  <Mail size={14} className="text-white/80 shrink-0" />
                  <span>{SALES_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Privacy */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-white/60">
          <p>{t("footer.copyright", { year: String(year) })}</p>
          <Link
            href="/privacy"
            className="text-xs text-white/60 hover:text-white transition-colors"
          >
            {t("footer.privacy")}
          </Link>
        </div>
      </div>

      {/* Subtle architectural accent line along bottom edge */}
      <div
        className="absolute bottom-0 inset-x-0 h-[3px] bg-[#88C4DA]/45"
        aria-hidden="true"
      />
    </footer>
  );
}
