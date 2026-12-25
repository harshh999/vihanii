"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type Props = {
  children: ReactNode;
  footer: ReactNode;
};

export default function CurtainReveal({ children, footer }: Props) {
  const pathname = usePathname();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerH, setFooterH] = useState(0);
  const [viewportH, setViewportH] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reduce = useReducedMotion();

  // Measure real footer height (non-zero px via ResizeObserver) and recompute on route change
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const measure = () => setFooterH(el.offsetHeight);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [pathname]);

  // Track mobile (<768px) for 32px vs 48px radius, and viewport height
  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const updateMobile = () => setMobile(mobileMq.matches);
    const updateViewport = () => setViewportH(window.innerHeight);
    updateMobile();
    updateViewport();
    mobileMq.addEventListener("change", updateMobile);
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => {
      mobileMq.removeEventListener("change", updateMobile);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    setRevealed(false);
  }, [pathname]);

  const footerTooTall =
    viewportH > 0 && footerH > 0 && (viewportH < 480 || footerH > viewportH - 48);
  const disableCurtain = Boolean(reduce || footerTooTall);
  const targetRadius = mobile ? 32 : 48;

  // Track sentinel (exact footerH height) from entering bottom of viewport to reaching bottom
  const { scrollYProgress: p } = useScroll({
    target: sentinelRef,
    offset: ["start end", "end end"],
  });

  useMotionValueEvent(p, "change", (v) => {
    const next = v > 0.02;
    setRevealed((prev) => (prev === next ? prev : next));
  });

  const scale = useTransform(p, [0, 1], [1, disableCurtain ? 1 : 0.96]);
  const radius = useTransform(
    p,
    [0, 0.35, 1],
    [0, disableCurtain ? 0 : targetRadius, disableCurtain ? 0 : targetRadius]
  );
  const backdropOpacity = useTransform(p, [0, 0.15, 1], [0, 1, 1]);

  return (
    <div className="bg-white">
      {/* BACKDROP: fixed navy layer behind content (z-10) and footer (z-0 later in DOM), invisible until curtain begins */}
      {!disableCurtain && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            background: "var(--footer-bg)",
            opacity: backdropOpacity,
          }}
        />
      )}

      {/* CURTAIN: header stays outside */}
      <div className="relative z-10">
        <motion.div
          style={{
            backgroundColor: "#FFFFFF",
            scale,
            borderBottomLeftRadius: radius,
            borderBottomRightRadius: radius,
            overflow: "clip",
            boxShadow:
              !disableCurtain && revealed
                ? "0 20px 48px rgba(0, 0, 0, 0.22)"
                : undefined,
            transformOrigin: "center bottom",
            willChange: disableCurtain ? undefined : "transform",
          }}
        >
          <main id="main-content" className="min-h-[100svh]">
            {children}
          </main>
        </motion.div>
      </div>

      {/* SENTINEL: reserves exact scroll height for the fixed footer and drives 0..1 progress */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none"
        style={{ height: disableCurtain ? 0 : footerH }}
      />

      {/* FOOTER: fixed at bottom z-0 above backdrop in DOM order, below content (z-10), pointer-events gated until revealed */}
      <div
        ref={footerRef}
        className={
          disableCurtain
            ? "relative z-0"
            : "fixed bottom-0 left-0 right-0 z-0"
        }
        style={{
          pointerEvents: disableCurtain || revealed ? "auto" : "none",
        }}
      >
        {footer}
      </div>
    </div>
  );
}
