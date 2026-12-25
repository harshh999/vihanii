"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined") return;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export const GSAP_PRESETS = {
  sectionReveal: {
    from: { opacity: 0, y: 24 },
    to: { opacity: 1, y: 0, duration: 0.65, ease: "power3.out", force3D: true },
    start: "top 90%",
  },
  headingReveal: {
    from: { opacity: 0, y: 20 },
    to: {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
      force3D: true,
    },
    start: "top 90%",
  },
  imageReveal: {
    from: { opacity: 0, y: 20, scale: 0.985 },
    to: { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out", force3D: true },
    start: "top 90%",
  },
  imageParallax: {
    yPercent: -6,
    scrub: true,
  },
  staggeredContent: {
    from: { opacity: 0, y: 20 },
    to: {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: "power3.out",
      force3D: true,
    },
    start: "top 90%",
  },
} as const;

/**
 * Initialize scoped GSAP ScrollTrigger animations within `root`.
 * Respects `prefers-reduced-motion` and cleans up all triggers on unmount.
 */
export function initScrollAnimations(root: HTMLElement): () => void {
  ensureGsapRegistered();

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const ctx = gsap.context(() => {
      // 1. Section reveals
      gsap.utils.toArray<HTMLElement>('[data-gsap="section"]').forEach((el) => {
        gsap.fromTo(el, GSAP_PRESETS.sectionReveal.from, {
          ...GSAP_PRESETS.sectionReveal.to,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: GSAP_PRESETS.sectionReveal.start,
            once: true,
          },
        });
      });

      // 2. Editorial heading reveals (with optional child stagger)
      gsap.utils.toArray<HTMLElement>('[data-gsap="heading"]').forEach((el) => {
        const items = el.querySelectorAll<HTMLElement>("[data-gsap-item]");
        const targets = items.length > 0 ? items : el;
        gsap.fromTo(targets, GSAP_PRESETS.headingReveal.from, {
          ...GSAP_PRESETS.headingReveal.to,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: GSAP_PRESETS.headingReveal.start,
            once: true,
          },
        });
      });

      // 3. Image reveals
      gsap.utils
        .toArray<HTMLElement>('[data-gsap="image-reveal"]')
        .forEach((el) => {
          gsap.fromTo(el, GSAP_PRESETS.imageReveal.from, {
            ...GSAP_PRESETS.imageReveal.to,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: GSAP_PRESETS.imageReveal.start,
              once: true,
            },
          });
        });

      // 4. Subtle vertical image parallax (scrubbed, image containers only)
      gsap.utils
        .toArray<HTMLElement>('[data-gsap="parallax"]')
        .forEach((container) => {
          const media =
            container.querySelector<HTMLElement>("[data-gsap-parallax-target]") ??
            container.querySelector<HTMLElement>("img");
          if (!media) return;
          gsap.fromTo(
            media,
            { yPercent: 4, scale: 1.08 },
            {
              yPercent: GSAP_PRESETS.imageParallax.yPercent,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: GSAP_PRESETS.imageParallax.scrub,
              },
            }
          );
        });

      // 5. Staggered content groups (cards, list items, capability rows)
      gsap.utils
        .toArray<HTMLElement>('[data-gsap="stagger-group"]')
        .forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>(
            '[data-gsap="stagger-item"]'
          );
          if (items.length === 0) return;
          gsap.fromTo(items, GSAP_PRESETS.staggeredContent.from, {
            ...GSAP_PRESETS.staggeredContent.to,
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: GSAP_PRESETS.staggeredContent.start,
              once: true,
            },
          });
        });
    }, root);

    return () => ctx.revert();
  });

  return () => mm.revert();
}

export { gsap, ScrollTrigger };
