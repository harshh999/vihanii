"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ENQUIRY_RECIPIENT_EMAIL, SITE } from "@/lib/site";
import GsapScope from "@/components/motion/GsapScope";
import { useI18n } from "@/lib/i18n/LanguageContext";
import InternalPageBanner from "@/components/layout/InternalPageBanner";

const GLANCE_APPLICATIONS = [
  {
    name: "Construction",
    description:
      "Reliable bulk packaging for construction materials and industrial aggregates.",
  },
  {
    name: "Fertilizer / Chemical",
    description:
      "Packaging solutions for fertilizers, chemicals and demanding material handling.",
  },
  {
    name: "Cement",
    description:
      "Heavy-duty packaging designed for cement and powdered construction materials.",
  },
  {
    name: "Agriculture",
    description:
      "Packaging for agricultural products, raw materials and bulk commodities.",
  },
  {
    name: "Food Grains",
    description:
      "Bulk packaging for grains and other agricultural food commodities.",
  },
  {
    name: "Mining",
    description:
      "Industrial bulk packaging for minerals, ores and mining materials.",
  },
];

export default function AboutContent() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [appIndex, setAppIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAppIndex((prev) => (prev + 1) % GLANCE_APPLICATIONS.length);
    }, 1650);
    return () => clearInterval(timer);
  }, []);

  const briefItems = [
    { label: t("about_page.brief_1_label"), value: t("about_page.brief_1_val") },
    { label: t("about_page.brief_2_label"), value: t("about_page.brief_2_val") },
    { label: t("about_page.brief_3_label"), value: t("about_page.brief_3_val") },
    { label: t("about_page.brief_4_label"), value: t("about_page.brief_4_val") },
  ];

  const orderSteps = [
    { n: "01", title: t("about_page.step_1_title"), text: t("about_page.step_1_text") },
    { n: "02", title: t("about_page.step_2_title"), text: t("about_page.step_2_text") },
    { n: "03", title: t("about_page.step_3_title"), text: t("about_page.step_3_text") },
    { n: "04", title: t("about_page.step_4_title"), text: t("about_page.step_4_text") },
  ];

  return (
    <GsapScope>
      <InternalPageBanner
        title={t("about_page.hero_heading")}
        description={t("about_page.hero_body")}
        image="/images/about-header-banner-v2.jpg"
      />

      {/* Specified around the load */}
      <section className="bg-white border-t border-slate-200 py-[clamp(56px,8vh,112px)]">
        <div
          data-gsap="section"
          className="max-w-[1200px] mx-auto px-6 md:px-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
            <div className="md:col-span-5 md:sticky md:top-[calc(clamp(4rem,4.5vw,5.5rem)+24px)]">
              <h2 className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em]">
                {t("about_page.load_heading")}
              </h2>
            </div>
            <div className="md:col-span-7 max-w-[60ch]">
              <p className="text-[clamp(1.25rem,1.1vw+1rem,1.75rem)] leading-[1.4] text-slate-900 font-medium mb-6">
                {t("about_page.load_lead")}
              </p>
              <p className="text-[17px] md:text-[18px] leading-[1.65] text-slate-600 mb-8">
                {t("about_page.load_body")}
              </p>

              <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 mb-3">
                {t("about_page.brief_title")}
              </p>
              <dl className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {briefItems.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                  >
                    <dt className="font-mono text-xs uppercase tracking-[0.12em] text-slate-900 font-medium">
                      {item.label}
                    </dt>
                    <dd className="text-[0.95rem] text-slate-600">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* How an order runs */}
      <section className="bg-white border-t border-slate-200 py-[clamp(56px,8vh,112px)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <h2
            data-gsap="heading"
            className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] mb-[clamp(24px,4vh,48px)]"
          >
            {t("about_page.order_heading")}
          </h2>
          <ol
            data-gsap="stagger-group"
            className="divide-y divide-slate-200 border-t border-b border-slate-200"
          >
            {orderSteps.map((step) => (
              <li
                key={step.n}
                data-gsap="stagger-item"
                className="group py-[clamp(20px,3vh,32px)] grid grid-cols-1 md:grid-cols-[80px_1fr_1.4fr] gap-2 md:gap-8 items-baseline"
              >
                <span className="font-mono text-[clamp(1rem,1.1vw,1.25rem)] text-slate-400 group-hover:text-[#0a4a6e] transition-colors duration-200">
                  {step.n}
                </span>
                <h3 className="font-semibold text-[clamp(1.25rem,1.4vw,1.5rem)] text-slate-900 group-hover:text-[#0a4a6e] transition-colors duration-200">
                  {step.title}
                </h3>
                <p className="text-[1rem] leading-[1.65] text-slate-600 max-w-[52ch]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-[#f5f7f9] border-t border-slate-200 py-[clamp(56px,8vh,112px)]">
        <div
          data-gsap="section"
          className="max-w-[1200px] mx-auto px-6 md:px-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
            {/* Left: Heading + Office block */}
            <div className="md:col-span-5">
              <h2 className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] mb-8">
                {t("about_page.glance_heading")}
              </h2>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 mb-2.5">
                  {t("contact.direct.office_label")}
                </p>
                <address className="not-italic text-[0.95rem] leading-[1.65] text-slate-700 mb-4">
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                  <br />
                  {SITE.address.city}, {SITE.address.country}
                </address>
                <div className="flex flex-col gap-1.5 text-[0.95rem]">
                  <a
                    href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                    className="text-[#0a4a6e] hover:underline underline-offset-4 font-medium w-fit"
                  >
                    {SITE.contactEmail}
                  </a>
                  <a
                    href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                    className="text-[#0a4a6e] hover:underline underline-offset-4 font-medium w-fit"
                  >
                    {SITE.salesEmail}
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Top 2 blocks + Applications 500ms text-only slider */}
            <div className="md:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-slate-200">
                <div className="py-6 sm:py-7 sm:pr-8 sm:border-r border-b border-slate-200">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 mb-2">
                    Packaging Capacity Range
                  </p>
                  <p className="font-semibold text-[#0a4a6e] text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.15] tracking-[-0.02em]">
                    10 kg to 2,000 kg
                  </p>
                  <p className="text-[0.95rem] text-slate-600 mt-1.5">
                    Packaging solutions for a wide range of industrial requirements.
                  </p>
                </div>
                <div className="py-6 sm:py-7 sm:pl-8 border-b border-slate-200">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 mb-2">
                    {t("about_page.fact_2_val")}
                  </p>
                  <p className="font-semibold text-[#0a4a6e] text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.15] tracking-[-0.02em]">
                    {t("about_page.fact_2_val")}
                  </p>
                  <p className="text-[0.95rem] text-slate-600 mt-1.5">
                    {t("about_page.fact_2_label")}
                  </p>
                </div>
                <div className="sm:col-span-2 py-6 sm:py-7">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 mb-2">
                    Applications
                  </p>
                  <div className="grid">
                    {/* Invisible sizer stack locks height to the tallest item across all breakpoints (0 CLS) */}
                    {GLANCE_APPLICATIONS.map((app) => (
                      <div
                        key={`sizer-${app.name}`}
                        aria-hidden="true"
                        className="col-start-1 row-start-1 invisible pointer-events-none select-none"
                      >
                        <p className="font-semibold text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.02em]">
                          {app.name}
                        </p>
                        <p className="text-[0.95rem] mt-1.5">
                          {app.description}
                        </p>
                      </div>
                    ))}

                    {/* Visible animated industry item */}
                    <div className="col-start-1 row-start-1 flex items-start">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={GLANCE_APPLICATIONS[appIndex].name}
                          initial={reduce ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: reduce ? 0 : 0.22, ease: "easeOut" }}
                          className="w-full"
                        >
                          <p className="font-semibold text-[#0a4a6e] text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.02em]">
                            {GLANCE_APPLICATIONS[appIndex].name}
                          </p>
                          <p className="text-[0.95rem] text-slate-600 mt-1.5">
                            {GLANCE_APPLICATIONS[appIndex].description}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 min-h-[44px] mt-5 text-[0.95rem] font-medium text-[#0a4a6e] hover:underline underline-offset-4"
              >
                <span>{t("about_page.see_all_products")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0a4a6e] text-white py-[clamp(56px,8vh,112px)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-semibold text-white text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] mb-3">
              {t("cta.heading")}
            </h2>
            <p className="text-[17px] md:text-[18px] leading-[1.65] text-white/85 max-w-[62ch]">
              {t("about_page.cta_body")}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3.5 rounded-full bg-white text-slate-900 font-medium text-sm hover:bg-white/90 transition-colors shrink-0 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{t("cta.primary")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </GsapScope>
  );
}
