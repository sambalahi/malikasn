"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconArrowRight,
  IconBell,
  IconCheck,
  IconClose,
  IconInfo,
} from "@/components/icons";
import { alerteSignature, type Alerte, type AlerteType } from "@/lib/data/alertes";

// ---------------------------------------------------------
// Notification « push » des alertes municipales.
// L'alerte publiée la plus récente est poussée au visiteur,
// en haut de l'écran, avec une couleur selon sa gravité.
//
// Le visiteur peut la fermer : l'alerte n'est plus repousse
// pour lui. Le service worker peut également la notifier au
// niveau du système (notifications de l'ordinateur/téléphone)
// si le visiteur a accordé la permission.
// ---------------------------------------------------------

const DELAY_AFFICHAGE = 1200;

const STYLES: Record<
  AlerteType,
  { conteneur: string; badge: string; titre: string; texte: string; icone: React.ReactNode }
> = {
  URGENT: {
    conteneur: "border-red-200/40 bg-red-50",
    badge: "bg-red-100/60 text-red-700",
    titre: "text-red-700",
    texte: "text-red-700/90",
    icone: <IconAlertCircle className="h-5 w-5" />,
  },
  IMPORTANT: {
    conteneur: "border-amber-200/40 bg-amber-50",
    badge: "bg-amber-100/60 text-amber-700",
    titre: "text-amber-700",
    texte: "text-amber-700/90",
    icone: <IconAlertTriangle className="h-5 w-5" />,
  },
  INFO: {
    conteneur: "border-primary-100/40 bg-primary-50",
    badge: "bg-primary-100/60 text-primary-700",
    titre: "text-primary-700",
    texte: "text-primary-700/90",
    icone: <IconInfo className="h-5 w-5" />,
  },
};

const LIBELLES: Record<AlerteType, string> = {
  URGENT: "Alerte urgente",
  IMPORTANT: "Information importante",
  INFO: "Information",
};

export function AlertePush({ alertes }: { alertes: Alerte[] }) {
  const [alerte, setAlerte] = useState<Alerte | null>(null);
  const [visible, setVisible] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission | "indisponible">(
    "indisponible"
  );

  // Sélection de l'alerte à pousser + affichage différé.
  useEffect(() => {
    const candidates = [...alertes]
      .filter((a) => a.active !== false && Boolean((a.title ?? "").trim()))
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

    const cible = candidates.find((a) => {
      if (a.type === "URGENT") return true; // signalée sur chaque page
      try {
        return window.localStorage.getItem(alerteSignature(a)) !== "1";
      } catch {
        return true;
      }
    });

    if (!cible) return;

    setAlerte(cible);
    const timer = window.setTimeout(() => setVisible(true), DELAY_AFFICHAGE);
    return () => window.clearTimeout(timer);
  }, [alertes]);

  // Permission des notifications système.
  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    setPermission(Notification.permission);
  }, []);

  const fermer = useCallback(
    (cible: Alerte) => {
      setVisible(false);
      // Une alerte urgente reste signalée sur les autres pages du portail ;
      // les autres niveaux ne sont montrés qu'une fois par visiteur.
      if (cible.type === "URGENT") return;
      try {
        window.localStorage.setItem(alerteSignature(cible), "1");
      } catch {
        // ignoré
      }
    },
    []
  );

  // Notification système (service worker ou API Notifications).
  const activerNotifications = useCallback(async () => {
    if (!alerte || typeof window === "undefined" || !("Notification" in window)) return;
    try {
      const permission = await Notification.requestPermission();
      setPermission(permission);
      if (permission !== "granted") return;

      const cible = (alerte.link ?? "").trim() || "/";
      const options = {
        body: alerte.message,
        icon: "/icon-192.png",
        badge: "/icon-192.png",
        tag: alerteSignature(alerte),
        data: { url: cible },
      };

      const registration = await navigator.serviceWorker?.ready;
      if (registration) {
        await registration.showNotification(alerte.title, options);
      } else {
        new Notification(alerte.title, options);
      }
      fermer(alerte);
    } catch {
      // notification refusée ou indisponible : la bannière reste affichée
    }
  }, [alerte, fermer]);

  if (!alerte || !visible) return null;

  const style = STYLES[alerte.type] ?? STYLES.INFO;
  const lien = (alerte.link ?? "").trim();
  const cta = (alerte.linkLabel ?? "").trim() || "En savoir plus";

  return (
    <aside
      role={alerte.type === "URGENT" ? "alert" : "status"}
      aria-live={alerte.type === "URGENT" ? "assertive" : "polite"}
      aria-label="Alerte municipale"
      className="fixed inset-x-3 top-[84px] z-[96] animate-fade-down sm:inset-x-auto sm:left-1/2 sm:right-auto sm:w-[min(92vw,560px)] sm:-translate-x-1/2"
    >
      <div
        className={`overflow-hidden rounded-2xl border shadow-soft-lg ${style.conteneur}`}
      >
        <div className="flex gap-3 p-4 sm:p-5">
          <span className={`mt-0.5 shrink-0 ${style.texte}`}>{style.icone}</span>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${style.badge}`}
                >
                  <IconBell className="h-3 w-3" />
                  {LIBELLES[alerte.type] ?? LIBELLES.INFO}
                </span>
              </div>
              <button
                type="button"
                onClick={() => fermer(alerte)}
                aria-label="Fermer l'alerte"
                title="Fermer l'alerte"
                className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-surface/70 hover:text-slate-700 focus-ring"
              >
                <IconClose className="h-4 w-4" />
              </button>
            </div>

            <p className={`mt-2 text-base font-extrabold leading-snug ${style.titre}`}>
              {alerte.title}
            </p>
            {alerte.message && (
              <p className={`mt-1 text-sm leading-relaxed ${style.texte}`}>{alerte.message}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-3">
              {lien && (
                <Link
                  href={lien}
                  onClick={() => fermer(alerte)}
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-all hover:gap-2.5 ${style.texte}`}
                >
                  {cta}
                  <IconArrowRight className="h-4 w-4" />
                </Link>
              )}

              {permission === "default" && (
                <button
                  type="button"
                  onClick={activerNotifications}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 underline-offset-4 transition-colors hover:text-slate-800 hover:underline"
                >
                  <IconBell className="h-3.5 w-3.5" />
                  Recevoir sur mon appareil
                </button>
              )}
              {permission === "granted" && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <IconCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Notifications activées
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
