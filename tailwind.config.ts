import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        "bg-secondary": "#F7FAFB",
        primary: "#005B7F",
        "primary-hover": "#004763",
        "primary-light": "#F1F6F8",
        secondary: "#647782",
        "primary-text": "#172B35",
        "secondary-text": "#647782",
        muted: "#647782",
        border: "#E5ECEF",
        rule: "#E5ECEF",
        "subtle-surface": "#F1F6F8",
      },
      boxShadow: {
        subtle: "0 4px 24px -4px rgba(23, 43, 53, 0.08)",
        card: "0 2px 16px -2px rgba(23, 43, 53, 0.06)",
        hover: "0 8px 32px -4px rgba(23, 43, 53, 0.12)",
      },
      fontFamily: {
        display: [
          "-apple-system",
          "SF Pro Display",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        sans: [
          "-apple-system",
          "SF Pro Text",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "SF Mono",
          "ui-monospace",
          "Cascadia Code",
          "Consolas",
          "monospace",
        ],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.7s cubic-bezier(0.19, 1, 0.22, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
