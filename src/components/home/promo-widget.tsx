"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconArrowRight,
  IconCalendar,
  IconChevronDown,
  IconMapPin,
  IconMegaphone,
} from "@/components/icons";
import { formatDate } from "@/lib/utils";
import type { Promo } from "@/lib/data/promos";

// ---------------------------------------------------------
// Espace publicitaire flottant (côté gauche du portail).
//
// Il se comporte comme une notification « push » : le bandeau
// s'ouvre seul peu après l'arrivée du visiteur. Le visiteur
// peut le réduire pour le replier en pastille ; il reste
// toujours accessible et n'est jamais retiré du portail.
//
// L'état est mémorisé pour l'annonce concernée : une nouvelle
// annonce publiée réapparaît pour tout le monde.
// ---------------------------------------------------------

const DELAY_AFFICHAGE = 2500;

type Etat = "reduced" | "expanded";

function dateLabel(promo: Promo): string {
  const libre = (promo.dateLabel ?? "").trim();
  if (libre) return libre;
  const iso = (promo.date ?? "").slice(0, 10);
  if (!iso) return "";
  try {
    return formatDate(iso);
  } catch {
    return "";
  }
}

export function PromoWidget({ promo, storageKey }: { promo: Promo; storageKey: string }) {
  const [etat, setEtat] = useState<Etat | null>(null); // null = pas encore lu
  const cle = `${storageKey}:widget`;

  // Lecture de l'état mémorisé + ouverture automatique (effet « push »).
  useEffect(() => {
    let timer: number | undefined;

    try {
      const memoire = window.localStorage.getItem(cle) as Etat | null;
      if (memoire === "expanded") {
        setEtat("expanded");
        return;
      }
      if (memoire === "reduced") {
        setEtat("reduced");
        return;
      }
    } catch {
      // stockage indisponible : l'annonce reste visible
    }

    setEtat("reduced");
    timer = window.setTimeout(() => {
      setEtat("expanded");
      try {
        window.localStorage.setItem(cle, "reduced");
      } catch {
        // ignoré
      }
    }, DELAY_AFFICHAGE);

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [cle]);

  const memoriser = useCallback(
    (valeur: Etat) => {
      setEtat(valeur);
      try {
        window.localStorage.setItem(cle, valeur);
      } catch {
        // ignoré
      }
    },
    [cle]
  );

  if (!etat) return null;

  const quand = dateLabel(promo);
  const lieu = (promo.location ?? "").trim();
  const visuel = (promo.image ?? "").trim();
  const cible = (promo.link ?? "").trim() || "/#promo-annonce";
  const cta = (promo.linkLabel ?? "").trim() || "Voir l'événement";

  // Pastille (état réduit)
  if (etat === "reduced") {
    return (
      <button
        type="button"
        id="promo-annonce"
        onClick={() => memoriser("expanded")}
        title="Publicité — voir l'annonce"
        aria-label={`Publicité : ${promo.title}. Afficher l'annonce.`}
        className="group fixed bottom-5 left-5 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-600 to-accent-800 text-white shadow-[0_8px_32px_rgba(217,140,43,0.45)] transition-all duration-300 hover:scale-110 hover:shadow-[0_8px_40px_rgba(217,140,43,0.55)] focus-ring"
      >
        <IconMegaphone className="h-6 w-6" />
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-accent-600 shadow-md">
          1
        </span>
        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 sm:block">
          Publicité — voir l&apos;annonce
        </span>
      </button>
    );
  }

  // Bandeau déplié
  return (
    <aside
      id="promo-annonce"
      role="region"
      aria-label="Annonce publicitaire"
      className="fixed bottom-24 left-5 z-[90] w-[min(92vw,380px)] animate-slide-up overflow-hidden rounded-2xl border border-slate-200/80 bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
        <span className="badge bg-slate-100 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <IconMegaphone className="h-3 w-3" />
          Publicité
        </span>
        <button
          type="button"
          onClick={() => memoriser("reduced")}
          title="Réduire"
          aria-label="Réduire l'annonce"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-ring"
        >
          <IconChevronDown className="h-4 w-4" />
        </button>
      </div>

      {visuel && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <Image
            src={visuel}
            alt={promo.title}
            fill
            sizes="(max-width: 640px) 92vw, 380px"
            className="object-cover"
          />
        </div>
      )}

      <div className="p-4">
        <p className="text-base font-extrabold leading-snug text-slate-900">{promo.title}</p>

        {(quand || lieu) && (
          <div className="mt-2 space-y-1 text-xs text-slate-500">
            {quand && (
              <p className="flex items-center gap-1.5">
                <IconCalendar className="h-3.5 w-3.5 shrink-0 text-primary-600" />
                <span className="truncate">{quand}</span>
              </p>
            )}
            {lieu && (
              <p className="flex items-center gap-1.5">
                <IconMapPin className="h-3.5 w-3.5 shrink-0 text-primary-600" />
                <span className="truncate">{lieu}</span>
              </p>
            )}
          </div>
        )}

        <Link
          href={cible}
          onClick={() => memoriser("reduced")}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-all hover:gap-2.5 hover:text-primary-700"
        >
          {cta}
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
}
