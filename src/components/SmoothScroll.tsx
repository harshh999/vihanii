"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { consumeScrollRestore } from "@/lib/navigation/productOrigin";

const SCROLL = {
  lerp: 0.12,
  wheelMultiplier: 1,
  touchMultiplier: 1,
};

function getHeaderOffset(): number {
  const header = document.querySelector("header");
  return header ? header.getBoundingClientRect().height + 12 : 84;
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (reduceMotion || coarsePointer) {
      return;
    }

    const lenis = new Lenis({
      lerp: SCROLL.lerp,
      smoothWheel: true,
      wheelMultiplier: SCROLL.wheelMultiplier,
      touchMultiplier: SCROLL.touchMultiplier,
      syncTouch: false,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Handle initial hash on load
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target instanceof HTMLElement) {
        requestAnimationFrame(() => {
          lenis.scrollTo(target, { offset: -getHeaderOffset() });
        });
      }
    }

    // Intercept same-page #hash anchor clicks
    const onAnchorClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const anchor = targetEl?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const pathPart = href.slice(0, hashIndex);
      const hashPart = href.slice(hashIndex);
      if (
        pathPart !== "" &&
        pathPart !== window.location.pathname
      ) {
        return;
      }

      const dest = document.querySelector(hashPart);
      if (dest instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(dest, { offset: -getHeaderOffset() });
        window.history.pushState(null, "", hashPart);
      }
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll to top on forward route change, or restore scroll on back navigation
  useEffect(() => {
    const lenis = lenisRef.current;
    const savedY = consumeScrollRestore(pathname);

    if (savedY !== null) {
      requestAnimationFrame(() => {
        if (lenis) {
          lenis.scrollTo(savedY, { immediate: true });
        } else {
          window.scrollTo(0, savedY);
        }
      });
      return;
    }

    if (!lenis) return;

    if (window.location.hash) {
      const hash = window.location.hash;
      requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target instanceof HTMLElement) {
          lenis.scrollTo(target, { offset: -getHeaderOffset() });
        }
      });
      return;
    }
    lenis.scrollTo(0, { immediate: true });
  }, [pathname]);

  return <>{children}</>;
}
