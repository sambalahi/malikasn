import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // -----------------------------------------------------
        // CHARTE GRAPHIQUE — COMMUNE DE MALIKA
        // -----------------------------------------------------
        // Les couleurs de surface et de texte passent par des
        // variables CSS : le thème clair / sombre bascule sans
        // dupliquer les classes.
        //   · primary  : bleu institutionnel (#004D80)
        //   · accent   : orange de mise en avant (#D98C2B)
        //   · sunset   : corail, couleur secondaire (#E2725A)
        //   · sand     : crème chaud des fonds alternés
        //   · slate    : échelle de gris (textes, bordures)
        // -----------------------------------------------------
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        primary: {
          DEFAULT: "#004D80",
          50: "rgb(var(--c-primary-50) / <alpha-value>)",
          100: "#d4e9f7",
          200: "#a9d3ef",
          300: "#7abde6",
          400: "#4ba6dc",
          500: "#1d8fcb",
          600: "rgb(var(--c-primary-600) / <alpha-value>)",
          700: "rgb(var(--c-primary-700) / <alpha-value>)",
          800: "#004D80",
          900: "#063a5e",
          foreground: "#ffffff",
        },
        accent: {
          // Orange vif : usage décoratif (halos, pastilles, dégradés).
          DEFAULT: "#D98C2B",
          50: "rgb(var(--c-accent-50) / <alpha-value>)",
          100: "#fcebd2",
          200: "#f8d7a4",
          300: "#f3bf6d",
          // Teinte claire : texte d'accent sur fond sombre.
          400: "#eda33c",
          500: "#D98C2B",
          // Fond portant du texte blanc (boutons) — contraste AA.
          600: "#B45309",
          // Texte d'accent sur surface claire ou sombre (thématisable).
          700: "rgb(var(--c-accent-700) / <alpha-value>)",
          800: "#6a4010",
          900: "#4c2f0e",
        },
        sunset: {
          DEFAULT: "#E2725A",
          50: "rgb(var(--c-sunset-50) / <alpha-value>)",
          100: "#fbe9e4",
          200: "#f5d3c9",
          300: "#eeb2a2",
          400: "#e5937d",
          500: "#E2725A",
          600: "rgb(var(--c-sunset-600) / <alpha-value>)",
          700: "rgb(var(--c-sunset-700) / <alpha-value>)",
          800: "#87392c",
          900: "#6d2e25",
        },
        sand: {
          DEFAULT: "#F5F0E8",
          50: "rgb(var(--c-sand-50) / <alpha-value>)",
          100: "#F5F0E8",
          200: "#e9e0d0",
        },
        slate: {
          50: "rgb(var(--c-slate-50) / <alpha-value>)",
          100: "rgb(var(--c-slate-100) / <alpha-value>)",
          200: "rgb(var(--c-slate-200) / <alpha-value>)",
          300: "rgb(var(--c-slate-300) / <alpha-value>)",
          400: "rgb(var(--c-slate-400) / <alpha-value>)",
          500: "rgb(var(--c-slate-500) / <alpha-value>)",
          600: "rgb(var(--c-slate-600) / <alpha-value>)",
          700: "rgb(var(--c-slate-700) / <alpha-value>)",
          800: "rgb(var(--c-slate-800) / <alpha-value>)",
          900: "rgb(var(--c-slate-900) / <alpha-value>)",
          950: "#020617",
        },
        // Fonds toujours sombres (pied de page, administration,
        // surcouches) — jamais inversés par le thème sombre.
        night: {
          DEFAULT: "#0f172a",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          900: "#0f172a",
          950: "#020617",
        },
        emerald: {
          50: "rgb(var(--c-emerald-50) / <alpha-value>)",
          700: "rgb(var(--c-emerald-700) / <alpha-value>)",
        },
        amber: {
          50: "rgb(var(--c-amber-50) / <alpha-value>)",
          700: "rgb(var(--c-amber-700) / <alpha-value>)",
        },
        red: {
          50: "rgb(var(--c-red-50) / <alpha-value>)",
          700: "rgb(var(--c-red-700) / <alpha-value>)",
        },
        sky: {
          50: "rgb(var(--c-sky-50) / <alpha-value>)",
          700: "rgb(var(--c-sky-700) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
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