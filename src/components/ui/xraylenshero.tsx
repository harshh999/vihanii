"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface XRayLensHeroProps {
  eyebrow?: string;
  title?: string;
  hiddenTitle?: string;
  description?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  lensSize?: number;
  className?: string;
}

export function XRayLensHero({
  eyebrow = "PACKAGING THAT WORKS FOR YOUR BUSINESS",
  title = "Packaging that moves your business.",
  hiddenTitle = "Solutions that move your business.",
  description = "From product requirements to global delivery, we help you find the right packaging solution.",
  primaryCta = {
    label: "Request a Quote",
    href: "/contact",
  },
  secondaryCta = {
    label: "Explore Products",
    href: "/products",
  },
  lensSize = 220,
  className,
}: XRayLensHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isActive, setIsActive] = useState(false);
  const [effectiveLensSize, setEffectiveLensSize] = useState(lensSize);

  // Responsive lens diameter: 220px desktop, proportional on tablet & mobile
  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 640) {
        setEffectiveLensSize(Math.round(lensSize * 0.6)); // ~132px
      } else if (window.innerWidth < 1024) {
        setEffectiveLensSize(Math.round(lensSize * 0.8)); // ~176px
      } else {
        setEffectiveLensSize(lensSize); // 220px
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [lensSize]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const lensRadius = useMotionValue(0);

  // Slightly slower, smoother spring response for restrained industrial feel
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.7 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.7 });
  const smoothRadius = useSpring(lensRadius, {
    stiffness: 200,
    damping: 28,
  });

  useEffect(() => {
    if (shouldReduceMotion) {
      lensRadius.set(0);
      return;
    }
    lensRadius.set(isActive ? effectiveLensSize / 2 : 0);
  }, [isActive, effectiveLensSize, lensRadius, shouldReduceMotion]);

  const updatePointerPosition = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current || shouldReduceMotion) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(clientX - rect.left);
      mouseY.set(clientY - rect.top);
    },
    [mouseX, mouseY, shouldReduceMotion]
  );

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    updatePointerPosition(e.clientX, e.clientY);
    setIsActive(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    updatePointerPosition(e.clientX, e.clientY);
    if (!isActive) setIsActive(true);
  };

  const handlePointerLeave = () => {
    setIsActive(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.touches.length === 0) return;
    const touch = e.touches[0];
    updatePointerPosition(touch.clientX, touch.clientY);
    setIsActive(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.touches.length === 0) return;
    const touch = e.touches[0];
    updatePointerPosition(touch.clientX, touch.clientY);
  };

  const visibleMask = useMotionTemplate`radial-gradient(circle ${smoothRadius}px at ${smoothX}px ${smoothY}px, transparent 98%, black 100%)`;
  const hiddenMask = useMotionTemplate`radial-gradient(circle ${smoothRadius}px at ${smoothX}px ${smoothY}px, black 98%, transparent 100%)`;

  // Shared typography & box classes to guarantee pixel-identical alignment between both headline layers
  const headlineLayerClasses =
    "w-full text-center font-display font-semibold text-[clamp(1.85rem,4.15vw,4rem)] leading-[1.12] tracking-[-0.03em] md:whitespace-nowrap py-3 sm:py-4";

  return (
    <section
      className={cn(
        "relative w-full bg-[#FFFFFF] border-t border-[#E5ECEF] py-16 md:py-20 lg:py-24 overflow-hidden",
        className
      )}
      aria-labelledby="xray-lens-heading"
    >
      <div className="container-wide">
        <div className="w-full mx-auto text-center">
          {/* Eyebrow */}
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#005B7F] font-semibold mb-4">
            {eyebrow}
          </p>

          {/* Accessible complete heading for screen readers */}
          <h2 id="xray-lens-heading" className="sr-only">
            {title} {hiddenTitle}
          </h2>

          {/* Interactive X-Ray Lens Headline Area */}
          <div
            ref={containerRef}
            onPointerEnter={handlePointerEnter}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            className="relative w-full select-none cursor-default touch-pan-y"
            aria-hidden="true"
          >
            {/* Base visible headline (unmasked by default so SSR/initial load never hides text) */}
            <motion.div
              style={
                !isActive || shouldReduceMotion
                  ? undefined
                  : {
                      WebkitMaskImage: visibleMask,
                      maskImage: visibleMask,
                    }
              }
              className={cn(headlineLayerClasses, "text-[#192B35]")}
            >
              {title}
            </motion.div>

            {/* Hidden headline revealed inside the X-Ray lens on hover/touch */}
            {!shouldReduceMotion && (
              <motion.div
                style={
                  isActive
                    ? {
                        WebkitMaskImage: hiddenMask,
                        maskImage: hiddenMask,
                        opacity: 1,
                      }
                    : { opacity: 0 }
                }
                className={cn(
                  headlineLayerClasses,
                  "absolute inset-0 text-[#005B7F] pointer-events-none"
                )}
              >
                {hiddenTitle}
              </motion.div>
            )}

            {/* Subtle Circular Lens Ring */}
            {!shouldReduceMotion && (
              <motion.div
                style={{
                  left: smoothX,
                  top: smoothY,
                  width: effectiveLensSize,
                  height: effectiveLensSize,
                  x: "-50%",
                  y: "-50%",
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 0.75,
                }}
                transition={{
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.3 },
                }}
                className="absolute rounded-full pointer-events-none border border-[#005B7F]/35 bg-[#005B7F]/[0.02] shadow-[0_4px_20px_-4px_rgba(0,91,127,0.1)]"
              />
            )}
          </div>

          {/* Description */}
          <p className="text-[#647782] text-sm sm:text-base leading-relaxed max-w-xl mx-auto mt-3 mb-8">
            {description}
          </p>

          {/* Refined Pill Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href={primaryCta.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#005B7F] hover:bg-[#004763] text-white px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wide rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F]"
            >
              {primaryCta.label}
              <ArrowRight size={14} />
            </Link>
            <Link
              href={secondaryCta.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-[#E5ECEF] hover:border-[#005B7F]/60 text-[#192B35] hover:text-[#005B7F] px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wide rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F]"
            >
              {secondaryCta.label}
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default XRayLensHero;
