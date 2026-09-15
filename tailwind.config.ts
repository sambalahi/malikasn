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
        primary: {
          DEFAULT: "#004D80",
          50: "#eef7fd",
          100: "#d4e9f7",
          200: "#a9d3ef",
          300: "#7abde6",
          400: "#4ba6dc",
          500: "#1d8fcb",
          600: "#006A9C",
          700: "#005a86",
          800: "#004D80",
          900: "#063a5e",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#D98C2B",
          50: "#fef9ef",
          100: "#fcebd2",
          200: "#f8d7a4",
          300: "#f3bf6d",
          400: "#eda33c",
          500: "#D98C2B",
          600: "#b06e1a",
          700: "#8c5414",
          800: "#6a4010",
          900: "#4c2f0e",
        },
        sunset: {
          DEFAULT: "#E2725A",
          50: "#fdf4f1",
          100: "#fbe9e4",
          200: "#f5d3c9",
          300: "#eeb2a2",
          400: "#e5937d",
          500: "#E2725A",
          600: "#c95a42",
          700: "#a84735",
          800: "#87392c",
          900: "#6d2e25",
        },
        sand: {
          DEFAULT: "#F5F0E8",
          50: "#faf8f4",
          100: "#F5F0E8",
          200: "#e9e0d0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#334155",
            h1: { color: "#0f172a", fontWeight: "800" },
            h2: { color: "#0f172a", fontWeight: "700" },
            h3: { color: "#0f172a", fontWeight: "600" },
          },
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)",
        "card-hover": "0 2px 4px rgba(0,0,0,0.04), 0 20px 48px rgba(0,77,128,0.12)",
        hero: "0 20px 60px rgba(0,0,0,0.18)",
        "glow-primary": "0 0 24px rgba(0,77,128,0.25)",
        "glow-accent": "0 0 24px rgba(217,140,43,0.25)",
        "soft-lg": "0 10px 40px -8px rgba(0,0,0,0.12)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "fade-zoom-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(100%)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "fade-down": {
          "0%": { opacity: "0", transform: "translateY(-16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "email-pulse": {
          "0%, 100%": { opacity: "0", transform: "translate(-50%, -50%) scale(1.5)" },
          "50%": { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.8s ease-out both",
        "slide-in-right": "slide-in-right 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-zoom-in": "fade-zoom-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
        "slide-up": "slide-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "scale-in": "scale-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-down": "fade-down 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 4s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;