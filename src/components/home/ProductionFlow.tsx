"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  Layers,
  Grid3x3,
  Sparkles,
  Scissors,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageContext";

const STEP_MS = 1800;
const INITIAL_STEP_MS = 600;

const FIBC_LOOP_IMAGE = "/vihani-flow-material.webp";

export const STAGES = [
  {
    key: "material",
    label: "Material",
    Icon: Layers,
    title: "Material Selection",
    desc: "Polypropylene and polyethylene constructions selected according to load, barrier and handling requirements.",
    // TODO: CONFIRM virgin-grade resin claim
    chips: ["PP / PE", "UV-stabilised options"],
    // TODO: replace with stage-specific photo
    image: "/images/process-material.jpg",
    cropClass: "object-center",
    zoom: 1.0,
  },
  {
    key: "weaving",
    label: "Weaving",
    Icon: Grid3x3,
    title: "Tape Extrusion & Weaving",
    desc: "Resin is extruded into tapes and woven into fabric to the required GSM and strength.",
    chips: ["Custom GSM", "Circular / flat weave"],
    image: "/images/process-weaving.jpg",
    cropClass: "object-center",
    zoom: 1.0,
  },
  {
    key: "lamination",
    label: "Lamination",
    Icon: Sparkles,
    title: "Lamination & Coating",
    desc: "Optional lamination or coating for moisture barrier, print surface and dust control.",
    chips: ["BOPP lamination", "Coated fabric"],
    // TODO: replace with stage-specific photo
    image: "/vihani-flow-lamination.webp",
    cropClass: "object-center",
    zoom: 1.02,
  },
  {
    key: "stitching",
    label: "Stitching",
    Icon: Scissors,
    title: "Cutting, Stitching & Printing",
    desc: "Fabric is cut, stitched, fitted with loops and liners, and printed to your artwork.",
    chips: ["Liners", "Custom print", "Loop configurations"],
    // TODO: replace with stage-specific photo
    image: "/images/process-stitching.jpg",
    cropClass: "object-center",
    zoom: 1.0,
  },
  {
    key: "qc",
    label: "QC",
    Icon: ShieldCheck,
    title: "Quality Verification",
    desc: "Fabric tensile strength, dimensional tolerances, stitching, liners and print finish checked against agreed specifications.",
    chips: ["Tensile test", "Dimensional check", "Visual inspection"],
    image: "/vihani-quality-material-inspection.webp",
    cropClass: "object-center",
    zoom: 1.03,
  },
  {
    key: "dispatch",
    label: "Dispatch",
    Icon: PackageCheck,
    title: "Packaging & Dispatch",
    desc: "Bale-packed or palletised goods coordinated for domestic and international freight requirements.",
    chips: ["Bale / pallet", "Container loading", "Export documentation"],
    image: "/vihani-quality-finished-products-dispatch.webp",
    cropClass: "object-center",
    zoom: 1.04,
  },
];

export default function ProductionFlow({
  active,
  onActiveChange,
  sectionInView,
}: {
  active: number;
  onActiveChange: (i: number) => void;
  sectionInView?: boolean;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const cardInView = useInView(ref, { amount: 0.5 });
  const inView = sectionInView ?? cardInView;
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [cancelledForEntry, setCancelledForEntry] = useState(false);
  const [entryKey, setEntryKey] = useState(0);
  const wasInView = useRef(false);

  // Reset to stage 01 on each section entry; clear override when leaving
  useEffect(() => {
    if (inView && !wasInView.current) {
      setCancelledForEntry(false);
      setEntryKey((k) => k + 1);
      onActiveChange(0);
    }
    wasInView.current = inView;
  }, [inView, onActiveChange]);

  useEffect(() => {
    const fn = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", fn);
    return () => document.removeEventListener("visibilitychange", fn);
  }, []);

  const isAutoPlaying =
    inView &&
    !paused &&
    !hidden &&
    !reduce &&
    !cancelledForEntry &&
    active < STAGES.length - 1;

  const currentStepMs = active === 0 ? INITIAL_STEP_MS : STEP_MS;

  // Time-driven autoplay 01 -> 06 (no loop), paused on hover/focus/tab-hidden/reduced-motion
  useEffect(() => {
    if (!isAutoPlaying) return;
    const t = setTimeout(() => onActiveChange(active + 1), currentStepMs);
    return () => clearTimeout(t);
  }, [isAutoPlaying, active, currentStepMs, onActiveChange]);

  const handleManualSelect = (index: number) => {
    setCancelledForEntry(true);
    onActiveChange(index);
  };

  const stage = STAGES[active];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative overflow-hidden rounded-2xl border border-[#E5ECEF] bg-white p-5 sm:p-6 md:p-7 xl:p-9 bg-[radial-gradient(circle_at_top_right,rgba(0,91,127,0.045),transparent_58%)]"
    >
      <h3 className="mb-6 xl:mb-8 font-display text-lg sm:text-xl xl:text-[22px] font-semibold tracking-tight text-[#192B35]">
        {t("flow.heading")}
      </h3>

      {/* Horizontally scrollable on mobile/tablet when crowded; single row on desktop (py-2 prevents active scale clipping) */}
      <div className="overflow-x-auto py-2 -my-2 -mx-1 px-1">
        <div
          role="tablist"
          aria-label="Production flow stages"
          className="flex items-start min-w-[460px] xl:min-w-0"
        >
          {STAGES.map(({ key, label, Icon }, i) => {
            const done = i < active;
            const on = i === active;
            return (
              <div key={label} className="flex flex-1 items-start last:flex-none">
                <button
                  type="button"
                  id={`flow-tab-${i}`}
                  role="tab"
                  aria-selected={on}
                  aria-controls="flow-stage-panel"
                  onClick={() => handleManualSelect(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight")
                      handleManualSelect((i + 1) % STAGES.length);
                    if (e.key === "ArrowLeft")
                      handleManualSelect((i - 1 + STAGES.length) % STAGES.length);
                  }}
                  className="group flex w-14 shrink-0 flex-col items-center gap-2.5 md:w-16 xl:w-[72px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F] rounded-lg"
                >
                  <motion.span
                    animate={{ scale: on ? 1.05 : 1 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={`relative flex items-center justify-center shrink-0 p-0 leading-none h-11 w-11 rounded-full transition-colors duration-250 md:h-12 md:w-12 xl:h-14 xl:w-14 ${
                      on
                        ? "bg-[#005B7F] text-white shadow-[0_4px_14px_-2px_rgba(0,91,127,0.35)]"
                        : "bg-white text-[#005B7F]"
                    }`}
                  >
                    {/* Mathematically accurate SVG circular progress ring (-90deg starts cleanly at 12 o'clock) */}
                    <svg
                      viewBox="0 0 60 60"
                      className="pointer-events-none absolute -inset-[2px] h-[calc(100%+4px)] w-[calc(100%+4px)] -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="30"
                        cy="30"
                        r="27"
                        fill="none"
                        stroke="#DCE3E8"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx="30"
                        cy="30"
                        r="27"
                        fill="none"
                        stroke="#005B7F"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 27}
                        strokeDashoffset={
                          on || done ? 0 : 2 * Math.PI * 27
                        }
                        className="transition-[stroke-dashoffset] duration-300 ease-out"
                      />
                    </svg>
                    <Icon className="relative z-10 h-4 w-4 md:h-5 md:w-5 shrink-0" strokeWidth={1.75} />
                  </motion.span>
                  <span
                    className={`text-[11px] xl:text-xs text-center leading-tight transition-colors duration-200 ${
                      on
                        ? "font-semibold text-[#005B7F]"
                        : done
                        ? "font-medium text-[#192B35]/75"
                        : "text-slate-500 group-hover:text-slate-700"
                    }`}
                  >
                    {t(`flow.stages.${key}.label`)}
                  </span>
                </button>

                {i < STAGES.length - 1 && (
                  <div className="mt-[21px] h-[2px] flex-1 bg-slate-200/80 md:mt-[23px] xl:mt-[27px] overflow-hidden rounded-full">
                    <motion.div
                      key={
                        on && isAutoPlaying
                          ? `fill-${entryKey}-${i}`
                          : `static-${i}`
                      }
                      className="h-full bg-[#005B7F]"
                      initial={
                        on && isAutoPlaying ? { width: "0%" } : false
                      }
                      animate={{
                        width: done
                          ? "100%"
                          : on && isAutoPlaying
                          ? "100%"
                          : "0%",
                      }}
                      transition={
                        on && isAutoPlaying
                          ? { duration: currentStepMs / 1000, ease: "linear" }
                          : { duration: reduce ? 0 : 0.25, ease: "easeOut" }
                      }
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div
        id="flow-stage-panel"
        role="tabpanel"
        aria-labelledby={`flow-tab-${active}`}
        aria-live="off"
        className="mt-6 min-h-[150px] border-t border-[#E5ECEF] pt-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-semibold text-[#005B7F]">
                {String(active + 1).padStart(2, "0")}
              </span>
              <h4 className="font-display text-base sm:text-lg font-semibold text-[#192B35]">
                {t(`flow.stages.${stage.key}.title`)}
              </h4>
            </div>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#647782] max-w-[58ch]">
              {t(`flow.stages.${stage.key}.desc`)}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {stage.chips.map((c, idx) => (
                <span
                  key={c}
                  className="rounded-full border border-[#E5ECEF] bg-[#F8FAFC] px-3 py-1 font-mono text-[11px] text-[#647782]"
                >
                  {t(`flow.stages.${stage.key}.chip_${idx + 1}`)}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
