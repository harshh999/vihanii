// Core types for the Vihani Transoceanic website

export type Language = "en" | "hi" | "es" | "fr" | "ar" | "pt" | "ru";
export type Direction = "ltr" | "rtl";

export interface LanguageConfig {
  code: Language;
  name: string;
  nativeName: string;
  dir: Direction;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  applications: string[];
  specs: SpecItem[];
  relatedSlugs: string[];
}

export interface SpecItem {
  parameter: string;
  value: string;
}

export interface Industry {
  slug: string;
  name: string;
  description: string;
  requirements: string;
  productSlugs: string[];
  image?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  productCategory: string;
  quantity: string;
  specifications: string;
  deliveryDestination: string;
  message: string;
}
