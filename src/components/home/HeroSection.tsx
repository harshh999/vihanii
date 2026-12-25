"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  FlaskConical,
  Pickaxe,
  Route,
  Sprout,
  Wheat,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useI18n } from "@/lib/i18n/LanguageContext";

const DARK_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAiIGhlaWdodD0iNiIgZmlsbD0iIzA1MGYxOSIvPjwvc3ZnPg==";

const TRUST_ITEMS = [
  { key: "agriculture", slug: "agriculture", Icon: Sprout },
  { key: "food_grains", slug: "food-grains", Icon: Wheat },
  { key: "cement", slug: "cement-construction", Icon: Building2 },
  { key: "chemicals", slug: "chemicals", Icon: FlaskConical },
  { key: "mining", slug: "mining", Icon: Pickaxe },
  { key: "infrastructure", slug: "infrastructure", Icon: Route },
];

export default function HeroSection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [marqueePaused, setMarqueePaused] = useState(false);

  const fadeUp = (index: number) =>
    reduce
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.4 },
        }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section className="w-full bg-white p-[12px] md:p-[16px]">
      <div className="relative isolate overflow-hidden rounded-[28px] md:rounded-[36px] hero-card-shell bg-[#050F19] flex flex-col justify-between">
        {/* Background Layer 1: Warehouse Product Photography with Ken Burns */}
        <div
          className="absolute inset-0 -z-40 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            className="relative w-full h-full will-change-transform"
            initial={{ scale: 1 }}
            animate={reduce ? { scale: 1 } : { scale: 1.06 }}
            transition={
              reduce
                ? undefined
                : {
                    duration: 24,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "reverse",
                  }
            }
          >
            <Image
              src="/images/logo/hero.webp"
              alt="FIBC jumbo bags, stacked PP woven sacks and fabric rolls in an industrial warehouse"
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              blurDataURL={DARK_BLUR_DATA_URL}
              className="object-cover object-center"
            />
          </motion.div>
        </div>

        {/* Background Layer 2: Dark Overlay + Center Scrim + Radial Vignette */}
        <div
          className="absolute inset-0 -z-30 pointer-events-none bg-black/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 52%, rgba(0, 0, 0, 0.5), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 15%, rgba(0, 0, 0, 0.75) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Background Layer 3: Bottom Gradient for Trust Strip (lower 30%) */}
        <div
          className="absolute inset-0 -z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 70%, rgba(5, 15, 25, 0.8) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full container-wide hero-inner-pad pt-[clamp(6.5rem,12svh,9.5rem)] pb-[clamp(5.5rem,10svh,8.5rem)] text-center">
          {/* Announcement / Product Scope Badge */}
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2.5 bg-black/35 border border-white/20 backdrop-blur-md rounded-full px-3 py-1.5 text-[13px] text-white mb-[28px] max-w-full"
          >
            <span className="bg-white text-black rounded-full px-2.5 py-0.5 text-[11px] font-semibold shrink-0">
              {t("hero.badge_tag")}
            </span>
            <span className="truncate">
              {t("hero.badge_text")}
            </span>
          </motion.div>

          {/* Headline */}
          <h1
            className="font-display font-medium text-white hero-headline tracking-[-0.03em] leading-[1.04] md:whitespace-nowrap [text-wrap:balance]"
            style={{ textShadow: "0 2px 24px rgba(0, 0, 0, 0.35)" }}
          >
            <motion.span {...fadeUp(1)} className="block">
              {t("hero.headline_1")}
            </motion.span>
            <motion.span {...fadeUp(2)} className="block">
              {t("hero.headline_2")}
            </motion.span>
          </h1>

          {/* Subtext */}
          <motion.p
            {...fadeUp(3)}
            className="max-w-[640px] [text-wrap:balance] text-[clamp(1rem,0.35vw+0.9rem,1.35rem)] text-white/85 leading-relaxed mt-[24px]"
            style={{ textShadow: "0 2px 24px rgba(0, 0, 0, 0.35)" }}
          >
            {t("hero.subheadline")}
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp(4)}
            className="mt-[32px] flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-white/90 text-[#112432] px-7 py-3.5 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              <span>{t("hero.cta_primary")}</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />
            </Link>
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white/90 hover:text-white hover:underline underline-offset-4 px-5 py-3.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              <span>{t("hero.cta_secondary")}</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        {/* Bottom Trust Strip */}
        <motion.div
          {...fadeUp(5)}
          className="absolute bottom-0 inset-x-0 z-10 px-6 md:px-8 pb-6 md:pb-8 text-center"
        >
          <p className="text-[13px] text-white/70 mb-3.5">
            {t("hero.serving")}
          </p>

          {/* Desktop Static Row */}
          <div className="hidden md:flex items-center justify-center flex-wrap gap-x-10 gap-y-2 text-[15px] text-white/85">
            {TRUST_ITEMS.map(({ key, slug, Icon }) => (
              <Link
                key={key}
                href={`/industries#${slug}`}
                className="group inline-flex items-center gap-2 hover:text-white hover:underline underline-offset-[6px] decoration-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 rounded-sm"
              >
                <Icon
                  size={16}
                  className="text-white/80 group-hover:text-white group-hover:-translate-y-[2px] transition-all duration-200 shrink-0"
                />
                <span>{t(`hero.trust.${key}`)}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Single-Row Marquee (30s linear loop, pauses on touch) */}
          <div
            className="md:hidden overflow-hidden"
            onTouchStart={() => setMarqueePaused(true)}
            onTouchEnd={() => setMarqueePaused(false)}
          >
            <motion.div
              className="flex w-max items-center gap-8 text-[14px] text-white/85"
              animate={
                reduce || marqueePaused ? undefined : { x: ["0%", "-50%"] }
              }
              transition={
                reduce || marqueePaused
                  ? undefined
                  : {
                      duration: 30,
                      ease: "linear",
                      repeat: Infinity,
                    }
              }
            >
              {[...TRUST_ITEMS, ...TRUST_ITEMS].map(
                ({ key, slug, Icon }, idx) => (
                  <Link
                    key={`${key}-${idx}`}
                    href={`/industries#${slug}`}
                    className="group inline-flex items-center gap-2 whitespace-nowrap hover:text-white hover:underline underline-offset-[6px] decoration-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 rounded-sm"
                  >
                    <Icon
                      size={15}
                      className="text-white/80 group-hover:text-white group-hover:-translate-y-[2px] transition-all duration-200 shrink-0"
                    />
                    <span>{t(`hero.trust.${key}`)}</span>
                  </Link>
                )
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
