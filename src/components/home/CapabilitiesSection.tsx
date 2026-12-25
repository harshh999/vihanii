"use client";

/**
 * TODO — CONFIRM & future asset replacements:
 * 1. SPEC_ROWS[0].options: Verify "UN-certified" FIBC availability with supporting certificates (CONFIRM).
 * 2. SPEC_ROWS: Replace "On request" cells with confirmed size/GSM ranges when verified.
 * 3. CATALOGUE_LINK: Replace "/contact?subject=catalogue" with a direct PDF download once the catalogue file exists.
 */

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import ProductionFlow, { STAGES } from "@/components/home/ProductionFlow";
import { useI18n } from "@/lib/i18n/LanguageContext";

const SPEC_ROWS = [
  {
    key: "fibc",
    capacity: "500 kg – 2,000 kg",
    gsm: "90 GSM - 240 GSM",
  },
  {
    key: "pp_woven",
    capacity: "10 kg - 100 kg",
    gsm: "45 GSM - 90 GSM",
  },
  {
    key: "bopp",
    capacity: "10 kg - 50 kg",
    gsm: "45 GSM - 90 GSM",
  },
  {
    key: "fabric_rolls",
    capacityKey: "common.on_request",
    gsm: "45 GSM - 240 GSM",
  },
  {
    key: "geotextiles",
    capacityKey: "common.on_request",
    gsm: "70 GSM - 330 GSM",
  },
];

export default function CapabilitiesSection() {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const flowSectionRef = useRef<HTMLDivElement>(null);
  const flowInView = useInView(flowSectionRef, { amount: 0.5 });
  const reduce = useReducedMotion();

  const currentStage = STAGES[activeIndex];

  return (
    <section className="bg-white section-padding border-t border-[#E5ECEF]">
      <div className="container-wide">
        {/* Editorial Heading */}
        <motion.div
          className="max-w-2xl mb-14 lg:mb-16"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#0a4a6e] font-semibold mb-4">
            {t("capabilities.eyebrow")}
          </p>
          <h2 className="font-display font-semibold text-[#192B35] text-3xl sm:text-4xl lg:text-[48px] leading-[1.08] tracking-[-0.03em] mb-4">
            {t("capabilities.heading")}
          </h2>
          <p className="text-[#647782] text-base sm:text-[17px] leading-[1.7]">
            {t("capabilities.description")}
          </p>
        </motion.div>

        {/* Left Image (~42%) + Right Production Flow Card (~58%) */}
        <div
          ref={flowSectionRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 xl:gap-12 items-center"
        >
          {/* Left Image synced with activeIndex (all stages preloaded for flash-free crossfade) */}
          <div className="md:col-span-5 min-w-0">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E5ECEF] bg-[#F1F6F8]">
              {STAGES.map((stage, i) => {
                const isActive = i === activeIndex;
                return (
                  <motion.div
                    key={stage.label}
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.35,
                      ease: "easeOut",
                    }}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 ${
                      isActive ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <Image
                      src={stage.image}
                      alt={`${stage.title} — ${stage.desc}`}
                      fill
                      sizes="(max-width: 767px) 100vw, 42vw"
                      style={{
                        transform: reduce
                          ? undefined
                          : `scale(${stage.zoom})`,
                      }}
                      className={`object-cover ${stage.cropClass} transition-transform duration-700`}
                    />
                  </motion.div>
                );
              })}

              {/* Stage indicator caption */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between bg-white/95 backdrop-blur-sm border border-[#E5ECEF] rounded-xl px-4 py-2.5 shadow-sm">
                <span className="font-mono text-xs font-semibold text-[#005B7F]">
                  {t("capabilities.stage_prefix")} {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-[#192B35] truncate ml-3">
                  {t(`flow.stages.${currentStage.key}.title`)}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Auto-playing Production Flow Stepper */}
          <div className="md:col-span-7 min-w-0">
            <ProductionFlow
              active={activeIndex}
              onActiveChange={setActiveIndex}
              sectionInView={flowInView}
            />
          </div>
        </div>

        {/* Typical Specifications Table */}
        <motion.div
          className="mt-20 rounded-2xl border border-[#E5ECEF] bg-white overflow-hidden"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="px-6 py-5 border-b border-[#E5ECEF]">
            <h3 className="font-display font-semibold text-lg sm:text-xl text-[#192B35]">
              {t("capabilities.spec_table.title")}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-start border-collapse">
              <thead>
                <tr className="border-b border-[#E5ECEF] bg-[#F8FAFC]">
                  <th className="py-3.5 px-6 font-mono text-xs uppercase tracking-wider text-[#647782] font-semibold">
                    {t("capabilities.spec_table.col_product")}
                  </th>
                  <th className="py-3.5 px-6 font-mono text-xs uppercase tracking-wider text-[#647782] font-semibold">
                    {t("capabilities.spec_table.col_capacity")}
                  </th>
                  <th className="py-3.5 px-6 font-mono text-xs uppercase tracking-wider text-[#647782] font-semibold">
                    {t("capabilities.spec_table.col_gsm")}
                  </th>
                  <th className="py-3.5 px-6 font-mono text-xs uppercase tracking-wider text-[#647782] font-semibold">
                    {t("capabilities.spec_table.col_options")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5ECEF] text-sm">
                {SPEC_ROWS.map((row) => (
                  <tr key={row.key} className="hover:bg-[#F8FAFC]/70">
                    <td className="py-4 px-6 font-medium text-[#192B35] whitespace-nowrap">
                      {t(`capabilities.spec_table.rows.${row.key}.product`)}
                    </td>
                    <td className="py-4 px-6 text-[#647782] whitespace-nowrap">
                      {row.capacityKey ? t(row.capacityKey) : row.capacity}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-[#647782] whitespace-nowrap">
                      {row.gsm}
                    </td>
                    <td className="py-4 px-6 text-[#647782]">
                      {t(`capabilities.spec_table.rows.${row.key}.options`)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* CTA Band */}
        <motion.div
          className="mt-10 rounded-2xl border border-[#E5ECEF] bg-[#F8FAFC] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#192B35]">
              {t("capabilities.cta.heading")}
            </h3>
            <p className="text-sm sm:text-base text-[#647782] mt-1">
              {t("capabilities.cta.body")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0a4a6e] hover:bg-[#073652] text-white px-6 py-3 text-sm font-medium rounded-full transition-colors duration-200"
            >
              <span>{t("cta.primary")}</span>
              <ArrowRight size={15} />
            </Link>
            {/* TODO: Replace with a direct PDF download once the catalogue file exists */}
            <Link
              href="/contact?subject=catalogue"
              className="inline-flex items-center gap-2 border border-[#E5ECEF] bg-white hover:border-[#0a4a6e] text-[#192B35] hover:text-[#0a4a6e] px-6 py-3 text-sm font-medium rounded-full transition-colors duration-200"
            >
              <span>{t("capabilities.cta.catalogue")}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
