"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils/cn";
import type { Language, LanguageConfig } from "@/types";

const LANGUAGES: LanguageConfig[] = [
  { code: "en", name: "English", nativeName: "English", dir: "ltr" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", dir: "ltr" },
  { code: "es", name: "Spanish", nativeName: "Español", dir: "ltr" },
  { code: "fr", name: "French", nativeName: "Français", dir: "ltr" },
  { code: "ar", name: "Arabic", nativeName: "العربية", dir: "rtl" },
  { code: "pt", name: "Portuguese", nativeName: "Português", dir: "ltr" },
  { code: "ru", name: "Russian", nativeName: "Русский", dir: "ltr" },
];

export default function Navbar() {
  const { t, language, setLanguage, direction } = useI18n();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Close lang dropdown on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.products"), href: "/products" },
    { label: t("nav.industries"), href: "/industries" },
    { label: t("nav.manufacturing"), href: "/manufacturing-quality" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  const currentLang =
    LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <>
      <header
        className={cn(
          "z-50 w-full transition-colors duration-250 bg-white border-b border-border shadow-[0_1px_4px_0_rgba(23,43,53,0.06)]",
          isHome ? "fixed top-0 left-0 right-0" : "sticky top-0 left-0 right-0"
        )}
        dir={direction}
      >
        <div className="w-full max-w-[1600px] min-[1920px]:max-w-[1760px] min-[2560px]:max-w-[2000px] mx-auto px-[clamp(20px,3vw,56px)] box-border flex items-center justify-between gap-[clamp(12px,2vw,32px)] h-[clamp(4.5rem,5.2vw,6rem)] transition-all duration-250">
          {/* Left: Vihani Wordmark */}
          <Link
            href="/"
            className="flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F]"
            aria-label="Vihani Transoceanic Home"
          >
            <div className="w-[clamp(180px,15vw,270px)] min-w-[165px] flex items-center">
              <Image
                src="/images/logo/vihani-logo-header.png"
                alt="Vihani Transoceanic Pvt. Ltd. logo"
                width={922}
                height={325}
                priority
                className="w-full h-auto object-contain transition-all duration-250"
              />
            </div>
          </Link>

          {/* Right (Desktop >=1100px): Language Glass Chip + Floating Pill Nav with CTA */}
          <div className="hidden min-[1100px]:flex items-center gap-2 min-w-0 shrink max-w-full">
            {/* Language Chip (matches pill style and height) */}
            <div className="relative shrink-0" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 h-[clamp(2.5rem,2.75vw,3.125rem)] text-[clamp(0.75rem,0.75vw,0.875rem)] font-mono font-medium px-3.5 rounded-full border bg-white border-border text-[#263238] hover:text-[#005B7F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F] transition-colors duration-200"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
              >
                <span>{currentLang.code.toUpperCase()}</span>
                <ChevronDown
                  size={12}
                  className={cn(
                    "transition-transform duration-200",
                    langOpen && "rotate-180"
                  )}
                />
              </button>
              {langOpen && (
                <div
                  className="absolute top-full mt-2 right-0 bg-white border border-border rounded-xl shadow-lg py-1 min-w-[160px] z-50"
                  role="listbox"
                >
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as Language);
                        setLangOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 text-xs flex items-center gap-3 hover:bg-subtle-surface transition-colors",
                        language === lang.code
                          ? "text-primary font-semibold"
                          : "text-secondary-text"
                      )}
                      role="option"
                      aria-selected={language === lang.code}
                    >
                      <span className="font-mono text-xs text-secondary-text/60 w-6 uppercase">
                        {lang.code}
                      </span>
                      <span>{lang.nativeName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Floating Pill Nav + CTA */}
            <nav
              aria-label="Main Navigation"
              className="flex items-center gap-0.5 h-[clamp(2.5rem,2.75vw,3.125rem)] rounded-full px-2 border bg-[#FAFBFC] border-border shadow-[0_2px_10px_-2px_rgba(23,43,53,0.05)] transition-colors duration-250 min-w-0 shrink max-w-full"
            >
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-[clamp(0.8125rem,0.85vw,0.9375rem)] font-medium px-[clamp(0.625rem,0.9vw,0.95rem)] py-1.5 rounded-full transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F]",
                      isActive
                        ? "bg-subtle-surface text-[#005B7F] font-semibold"
                        : "text-[#263238] hover:text-[#005B7F] hover:bg-subtle-surface/70"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                className="ml-1 inline-flex items-center gap-1.5 rounded-full px-[clamp(0.75rem,1vw,1.125rem)] py-1.5 text-[clamp(0.8125rem,0.85vw,0.9375rem)] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 bg-[#005B7F] text-white hover:bg-[#004763] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F]"
              >
                <span>{t("nav.cta")}</span>
                <ArrowUpRight size={14} />
              </Link>
            </nav>
          </div>

          {/* Mobile (<1100px): Compact Request a Quote + Hamburger */}
          <div className="min-[1100px]:hidden flex items-center gap-2.5 shrink-0 z-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap bg-[#005B7F] text-white hover:bg-[#004763] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F]"
            >
              <span>{t("nav.cta")}</span>
              <ArrowUpRight size={12} />
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-full border transition-colors bg-white border-border text-[#263238] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B7F]"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Width Glass Sheet Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 min-[1100px]:hidden transition-all duration-300",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className={cn(
            "absolute inset-x-0 top-0 bg-white/95 backdrop-blur-xl border-b border-border pt-24 pb-8 px-6 shadow-xl transition-transform duration-300",
            mobileOpen ? "translate-y-0" : "-translate-y-full"
          )}
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "text-lg font-display py-3 border-b border-border/60 transition-colors",
                    isActive
                      ? "text-primary font-semibold"
                      : "text-primary-text hover:text-primary"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary justify-center text-sm"
            >
              {t("nav.cta")}
              <ArrowRight size={15} />
            </Link>
            {/* Mobile language selector */}
            <div className="grid grid-cols-4 gap-2 mt-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code as Language);
                    setMobileOpen(false);
                  }}
                  className={cn(
                    "py-2 text-xs font-mono uppercase rounded-lg border transition-colors",
                    language === lang.code
                      ? "border-primary bg-primary text-white font-medium"
                      : "border-border text-secondary-text hover:border-primary/50"
                  )}
                >
                  {lang.code}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
