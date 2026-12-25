"use client";

import React, { useEffect, useRef } from "react";
import { initScrollAnimations } from "@/lib/gsap";

export default function GsapScope({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return initScrollAnimations(el);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
