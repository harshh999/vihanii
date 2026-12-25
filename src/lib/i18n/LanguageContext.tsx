"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { Language, Direction } from "@/types";
import { translations } from "./translations";

export interface I18nContextValue {
  language: Language;
  direction: Direction;
  t: (key: string, params?: Record<string, string>) => string;
  setLanguage: (lang: Language) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const RTL_LANGUAGES: Language[] = ["ar"];

function getDirection(lang: Language): Direction {
  return RTL_LANGUAGES.includes(lang) ? "rtl" : "ltr";
}

function interpolate(
  str: string,
  params?: Record<string, string>
): string {
  if (!params) return str;
  return Object.entries(params).reduce(
    (s, [k, v]) => s.replace(new RegExp(`\\{${k}\\}`, "g"), v),
    str
  );
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("vihani-language") as Language;
      const supported: Language[] = [
        "en",
        "hi",
        "es",
        "fr",
        "ar",
        "pt",
        "ru",
      ];
      if (stored && supported.includes(stored)) {
        setLanguageState(stored);
      }
    } catch {}
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("vihani-language", lang);
    } catch {}
    // Update document direction and lang
    const dir = getDirection(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, []);

  // Set initial dir/lang on mount
  useEffect(() => {
    const dir = getDirection(language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language]);

  const t = useCallback(
    (key: string, params?: Record<string, string>): string => {
      const dict =
        translations[language] || translations["en"];
      const keys = key.split(".");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let value: any = dict;
      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) break;
      }
      if (typeof value === "string") {
        return interpolate(value, params);
      }
      // Fallback to English
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let enValue: any = translations["en"];
      for (const k of keys) {
        enValue = enValue?.[k];
        if (enValue === undefined) break;
      }
      if (typeof enValue === "string") {
        return interpolate(enValue, params);
      }
      return key;
    },
    [language]
  );

  const direction = getDirection(language);

  return (
    <I18nContext.Provider value={{ language, direction, t, setLanguage }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
