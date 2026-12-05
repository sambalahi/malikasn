"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { IconMoon, IconSun } from "@/components/icons";
import {
  CLE_THEME,
  choixValide,
  themeSuivant,
  type ThemeChoix,
} from "@/lib/theme";

// ---------------------------------------------------------
// Sélecteur de thème clair / sombre.
//   · par défaut : suit le réglage du système (prefers-color-scheme)
//   · l'utilisateur peut choisir manuellement : le choix est
//     mémorisé sur son poste et prime sur le système.
// Le thème est appliqué avant le premier rendu (script inline
// dans le layout racine) : aucun clignotement au chargement.
// ---------------------------------------------------------

export function lireTheme(): ThemeChoix {
  if (typeof window === "undefined") return "system";
  try {
    const valeur = window.localStorage.getItem(CLE_THEME);
    if (choixValide(valeur)) return valeur;
  } catch {
    // stockage indisponible
  }
  return "system";
}

export function appliquerTheme(choix: ThemeChoix): void {
  if (typeof document === "undefined") return;
  const sombre =
    choix === "dark" ||
    (choix === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  document.documentElement.classList.toggle("dark", sombre);
  document.documentElement.setAttribute("data-theme", sombre ? "dark" : "light");
}

export function ThemeToggle({ className }: { className?: string }) {
  const [choix, setChoix] = useState<ThemeChoix>("system");
  const [sombre, setSombre] = useState(false);

  // Synchronisation avec l'état appliqué (et le système si l'utilisateur
  // n'a pas fait de choix manuel).
  useEffect(() => {
    const courant = lireTheme();
    setChoix(courant);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const maj = () => {
      setSombre(courant === "system" ? media.matches : courant === "dark");
    };
    maj();
    media.addEventListener("change", maj);
    return () => media.removeEventListener("change", maj);
  }, []);

  const changer = useCallback(() => {
    const suivant = themeSuivant(lireTheme());
    setChoix(suivant);
    setSombre(suivant === "dark");
    try {
      window.localStorage.setItem(CLE_THEME, suivant);
    } catch {
      // stockage indisponible : le thème s'applique quand même pour la session
    }
    appliquerTheme(suivant);
  }, []);

  return (
    <button
      type="button"
      onClick={changer}
      title={sombre ? "Passer en thème clair" : "Passer en thème sombre"}
      aria-label={sombre ? "Passer en thème clair" : "Passer en thème sombre"}
      aria-pressed={sombre}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-surface text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary-600 hover:shadow-sm focus-ring",
        className
      )}
    >
      {sombre ? <IconSun className="h-[18px] w-[18px]" /> : <IconMoon className="h-[18px] w-[18px]" />}
    </button>
  );
}
