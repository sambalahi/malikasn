"use client";

import { useEffect, useState } from "react";
import { IconArrowUp } from "@/components/icons";

// ---------------------------------------------------------
// Bouton « retour en haut » : apparaît après un peu de
// défilement et ramène au début de la page en douceur.
// Accessibilité : bouton natif, libellé explicite.
// ---------------------------------------------------------

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const surDefilement = () => setVisible(window.scrollY > 600);
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Revenir en haut de la page"
      title="Revenir en haut"
      className="fixed bottom-24 right-5 z-[70] flex h-11 w-11 animate-fade-up items-center justify-center rounded-full border border-slate-200 bg-surface text-slate-600 shadow-soft-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary-600 focus-ring"
    >
      <IconArrowUp className="h-5 w-5" />
    </button>
  );
}
