"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Check } from "lucide-react";

const FibcHomepagePreviewCanvas = dynamic(
  () => import("./FibcHomepagePreviewCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[320px] sm:h-[380px] lg:h-[430px] rounded-2xl border border-[#E5ECEF] bg-[#F8FAFC] flex items-center justify-center text-xs font-mono text-secondary-text">
        Loading 3D FIBC Preview...
      </div>
    ),
  }
);

const HIGHLIGHTS = [
  "Interactive FIBC bag customization",
  "Explore different bag types and constructions",
  "Configure lifting, filling, and discharge options",
  "Visual 3D preview of your bag design",
  "Review your final specifications before submitting an enquiry",
];

export default function FibcCustomizerShowcase() {
  return (
    <section className="section-padding bg-[#F8FAFC] border-t border-border">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Flagship Customizer Messaging & CTA */}
          <div className="lg:col-span-6">
            <p className="section-label mb-4">INTERACTIVE 3D STUDIO</p>
            <h2 className="heading-2 text-primary-text mb-5">
              Your Bag. Your Specifications. Your Design.
            </h2>
            <p className="body-lg text-secondary-text mb-6 max-w-xl">
              Go beyond standard packaging. Configure your FIBC bulk bag to match your exact
              requirements with our interactive bag customization experience. Explore bag
              constructions, lifting options, filling and discharge configurations, and more — and
              see your design come to life.
            </p>

            <ul className="space-y-2.5 mb-8">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-primary-text">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#005B7F]/10 text-[#005B7F] flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/products/fibc-jumbo-bags#fibc-configurator"
              className="btn-primary inline-flex"
            >
              <span>Explore Interactive Bag Customization</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Right: Live Interactive 3D FIBC Bag Preview */}
          <div className="lg:col-span-6">
            <FibcHomepagePreviewCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
