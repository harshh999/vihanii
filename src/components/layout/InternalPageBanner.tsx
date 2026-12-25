"use client";

import React from "react";
import Image from "next/image";

export interface InternalPageBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
}

const DEFAULT_BANNER_IMAGE = "/images/internal-page-banner.jpg";

/**
 * Single full-bleed internal page hero banner with left-aligned text overlay
 * positioned over a continuous industrial packaging photograph.
 */
export default function InternalPageBanner({
  eyebrow,
  title,
  description,
  image = DEFAULT_BANNER_IMAGE,
}: InternalPageBannerProps) {
  return (
    <section className="relative w-full h-[300px] sm:h-[360px] lg:h-[420px] overflow-hidden border-b border-border bg-white">
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[78%_center] md:object-right select-none"
      />

      {/* Subtle smooth white translucent gradient on the left side for text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 via-45% to-transparent"
      />

      {/* Left-aligned text overlay positioned directly over the image */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full max-w-[1440px] mx-auto px-[clamp(24px,5vw,80px)]">
          <div className="max-w-[520px]">
            {eyebrow && (
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#005B7F] font-semibold mb-2.5">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display font-semibold text-[#005B7F] text-[26px] sm:text-[34px] lg:text-[42px] leading-[1.12] tracking-[-0.025em] mb-3">
              {title}
            </h1>
            {description && (
              <p className="text-[#263238] text-sm sm:text-[15px] lg:text-[17px] leading-[1.58] line-clamp-3 sm:line-clamp-4">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
