"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import GsapScope from "@/components/motion/GsapScope";
import { useI18n } from "@/lib/i18n/LanguageContext";
import InternalPageBanner from "@/components/layout/InternalPageBanner";

export default function ManufacturingContent() {
  const { t } = useI18n();

  const specRows = [
    { label: t("mfg_page.spec_1_label"), value: t("mfg_page.spec_1_val") },
    { label: t("mfg_page.spec_2_label"), value: t("mfg_page.spec_2_val") },
    { label: t("mfg_page.spec_3_label"), value: t("mfg_page.spec_3_val") },
    { label: t("mfg_page.spec_4_label"), value: t("mfg_page.spec_4_val") },
    { label: t("mfg_page.spec_5_label"), value: t("mfg_page.spec_5_val") },
    { label: t("mfg_page.spec_6_label"), value: t("mfg_page.spec_6_val") },
  ];

  const checks = [
    { n: "01", title: t("mfg_page.check_1_title"), text: t("mfg_page.check_1_text") },
    { n: "02", title: t("mfg_page.check_2_title"), text: t("mfg_page.check_2_text") },
    { n: "03", title: t("mfg_page.check_3_title"), text: t("mfg_page.check_3_text") },
    { n: "04", title: t("mfg_page.check_4_title"), text: t("mfg_page.check_4_text") },
    { n: "05", title: t("mfg_page.check_5_title"), text: t("mfg_page.check_5_text") },
    { n: "06", title: t("mfg_page.check_6_title"), text: t("mfg_page.check_6_text") },
  ];

  return (
    <GsapScope>
      <InternalPageBanner
        title={t("mfg_page.hero_heading")}
        description={t("mfg_page.hero_body")}
        image="/images/manufacturing-header-banner-v2.jpg"
      />

      {/* Datasheet */}
      <section className="bg-[#f5f7f9] border-t border-slate-200 py-[72px] md:py-[112px]">
        <div data-gsap="section" className="max-w-[1200px] mx-auto px-6 md:px-10">
          <h2 className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] mb-10">
            {t("mfg_page.spec_heading")}
          </h2>
          <table className="w-full border-collapse border-t border-slate-200 text-start">
            <tbody className="divide-y divide-slate-200 border-b border-slate-200">
              {specRows.map((row) => (
                <tr
                  key={row.label}
                  className="flex flex-col py-4 md:table-row md:py-0"
                >
                  <th
                    scope="row"
                    className="font-medium text-slate-900 text-[16px] md:py-5 md:pr-8 md:w-2/5 align-top text-start"
                  >
                    {row.label}
                  </th>
                  <td className="font-mono text-[14px] md:text-[15px] text-slate-600 mt-1 md:mt-0 md:py-5 md:text-end align-top">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-sm text-slate-600 max-w-[62ch]">
            {t("mfg_page.spec_note")}
          </p>
        </div>
      </section>

      {/* FIBC Dimension Diagram */}
      <section className="bg-white border-t border-slate-200 py-[72px] md:py-[112px]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
            <div className="md:col-span-6">
              <svg
                viewBox="0 0 420 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-labelledby="fibc-diagram-title fibc-diagram-desc"
                className="w-full h-auto max-w-[440px]"
              >
                <title id="fibc-diagram-title">
                  FIBC bulk bag dimension callouts
                </title>
                <desc id="fibc-diagram-desc">
                  Line drawing of a four-loop FIBC bulk bag showing A width, B
                  body height, C lifting loop height, and D filling spout.
                </desc>

                <path
                  d="M175 78 L175 110 M245 78 L245 110 M175 78 C175 72 245 72 245 78 C245 84 175 84 175 78 Z"
                  stroke="#0a4a6e"
                  strokeWidth="1.5"
                />
                <path d="M110 110 C110 62 142 62 142 110" stroke="#0a4a6e" strokeWidth="1.5" />
                <path d="M278 110 C278 62 310 62 310 110" stroke="#0a4a6e" strokeWidth="1.5" />
                <path d="M126 110 C126 74 152 74 152 110" stroke="#0a4a6e" strokeWidth="1.5" strokeDasharray="3 3" />
                <path d="M268 110 C268 74 294 74 294 110" stroke="#0a4a6e" strokeWidth="1.5" strokeDasharray="3 3" />
                <rect x="110" y="110" width="200" height="170" rx="4" stroke="#0a4a6e" strokeWidth="1.5" />
                <line x1="110" y1="126" x2="310" y2="126" stroke="#0a4a6e" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M182 280 L182 312 L238 312 L238 280" stroke="#0a4a6e" strokeWidth="1.5" />

                <line x1="110" y1="342" x2="310" y2="342" stroke="#64748b" strokeWidth="1" />
                <line x1="110" y1="336" x2="110" y2="348" stroke="#64748b" strokeWidth="1" />
                <line x1="310" y1="336" x2="310" y2="348" stroke="#64748b" strokeWidth="1" />
                <text x="210" y="362" textAnchor="middle" fill="#64748b" fontSize="12" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                  A width
                </text>

                <line x1="342" y1="110" x2="342" y2="280" stroke="#64748b" strokeWidth="1" />
                <line x1="336" y1="110" x2="348" y2="110" stroke="#64748b" strokeWidth="1" />
                <line x1="336" y1="280" x2="348" y2="280" stroke="#64748b" strokeWidth="1" />
                <text x="356" y="200" fill="#64748b" fontSize="12" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                  B height
                </text>

                <line x1="82" y1="62" x2="82" y2="110" stroke="#64748b" strokeWidth="1" />
                <line x1="76" y1="62" x2="88" y2="62" stroke="#64748b" strokeWidth="1" />
                <line x1="76" y1="110" x2="88" y2="110" stroke="#64748b" strokeWidth="1" />
                <text x="12" y="90" fill="#64748b" fontSize="12" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                  C loop
                </text>

                <line x1="175" y1="44" x2="245" y2="44" stroke="#64748b" strokeWidth="1" />
                <line x1="175" y1="38" x2="175" y2="50" stroke="#64748b" strokeWidth="1" />
                <line x1="245" y1="38" x2="245" y2="50" stroke="#64748b" strokeWidth="1" />
                <text x="210" y="30" textAnchor="middle" fill="#64748b" fontSize="12" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                  D spout
                </text>
              </svg>
            </div>

            <div className="md:col-span-6">
              <h2 className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] mb-5">
                {t("mfg_page.dimensions_heading")}
              </h2>
              <p className="text-[17px] md:text-[18px] leading-[1.65] text-slate-600 max-w-[62ch]">
                {t("mfg_page.dimensions_body")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we check */}
      <section className="bg-[#f5f7f9] border-t border-slate-200 py-[72px] md:py-[112px]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <h2 className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] mb-[clamp(24px,4vh,48px)]">
            {t("mfg_page.checks_heading")}
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-3 md:grid-flow-col md:gap-x-[clamp(32px,5vw,96px)] border-b border-slate-200">
            {checks.map((item) => (
              <li
                key={item.n}
                className="group grid grid-cols-[56px_1fr] items-baseline py-[clamp(20px,3vh,32px)] border-t border-slate-200"
              >
                <span className="font-mono text-[1rem] text-slate-400 group-hover:text-[#0a4a6e] transition-colors duration-200">
                  {item.n}
                </span>
                <div>
                  <h3 className="font-semibold text-[1.25rem] text-slate-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[1rem] leading-[1.65] text-slate-600 max-w-[44ch]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Export readiness: full-bleed image + two-column text */}
      <section className="bg-white border-t border-slate-200 py-[72px] md:py-[112px]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div
            data-gsap="image-reveal"
            className="relative aspect-[4/3] md:aspect-[21/9] w-full overflow-hidden rounded-[20px] border border-slate-200 bg-[#f5f7f9] mb-14 md:mb-16"
          >
            <div data-gsap="parallax" className="absolute inset-0">
              <Image
                src="/vihani-home-product-range.webp"
                alt="Vihani industrial packaging range ready for export"
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </div>

          <div
            data-gsap="section"
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start"
          >
            <div className="md:col-span-5">
              <h2 className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em]">
                {t("mfg_page.packed_heading")}
              </h2>
            </div>
            <div className="md:col-span-7 space-y-6 text-[17px] md:text-[18px] leading-[1.65] text-slate-600 max-w-[62ch]">
              <p>{t("mfg_page.packed_p1")}</p>
              <p>{t("mfg_page.packed_p2")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="bg-white border-t border-slate-200 py-[72px] md:py-[112px]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <h2 className="font-semibold text-slate-900 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] mb-4">
            {t("mfg_page.docs_heading")}
          </h2>
          <p className="text-[17px] md:text-[18px] leading-[1.65] text-slate-600 max-w-[62ch] mb-8">
            {t("mfg_page.docs_body")}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-full border border-[#0a4a6e] text-[#0a4a6e] font-medium text-sm hover:bg-[#0a4a6e] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a4a6e]"
          >
            <span>{t("mfg_page.docs_cta")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </GsapScope>
  );
}
