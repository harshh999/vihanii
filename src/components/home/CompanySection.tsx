"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useI18n } from "@/lib/i18n/LanguageContext";

export default function CompanySection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section className="bg-white section-padding border-t border-[#E5ECEF]">
      <div className="container-wide">
        {/* Top Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Heading, Paragraph, Two CTAs */}
          <motion.div className="lg:col-span-6" {...fadeUp(0)}>
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#0a4a6e] font-semibold mb-4">
              {t("about_intro.eyebrow")}
            </p>
            <h2 className="font-display font-semibold text-[#192B35] text-3xl sm:text-4xl lg:text-[48px] leading-[1.08] tracking-[-0.03em] mb-6">
              {t("about_intro.heading")}
            </h2>
            <p className="text-[#647782] text-base sm:text-[17px] leading-[1.7] mb-8 max-w-xl">
              {t("about_intro.body")}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#0a4a6e] hover:text-[#073652] transition-colors"
              >
                <span>{t("about_intro.cta")}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#0a4a6e] hover:bg-[#073652] text-white px-6 py-3 text-sm font-medium rounded-full transition-colors duration-200"
              >
                <span>{t("cta.primary")}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>

          {/* Right: Large Rounded Image with Corner Badge */}
          <motion.div className="lg:col-span-6" {...fadeUp(0.08)}>
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E5ECEF] bg-[#F1F6F8]">
              <Image
                src="/vihani-about-global-supply.webp"
                alt="Stacked FIBC jumbo bags and palletised PP woven sacks ready for dispatch"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-[#E5ECEF] rounded-full px-4 py-2 text-xs font-mono text-[#192B35] shadow-sm">
                {t("about_intro.badge")}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
