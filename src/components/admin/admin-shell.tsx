"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/admin";
import { SERVICE_LABELS } from "@/lib/rbac";
import {
  IconDashboard,
  IconDocument,
  IconFile,
  IconLogout,
  IconMegaphone,
  IconRefresh,
  IconSettings,
  IconUser,
  IconChart,
  IconUsers,
  IconHistory,
  IconCamera,
} from "@/components/icons";

const nav = [
  { label: "Tableau de bord", href: "/admin/dashboard", icon: IconDashboard, modules: [] },
  { label: "Dossiers citoyens", href: "/admin/dossiers", icon: IconFile, modules: ["demarches", "signalements"] },
  { label: "Contenus", href: "/admin/contenus", icon: IconMegaphone, modules: ["communication", "contenus"] },
  { label: "Budget", href: "/admin/budget", icon: IconChart, modules: ["finances", "budget"] },
  { label: "Médias", href: "/admin/medias", icon: IconCamera, modules: ["medias"] },
  { label: "Organigramme", href: "/admin/organigramme", icon: IconDocument, modules: ["organigramme"] },
  { label: "Utilisateurs", href: "/admin/utilisateurs", icon: IconUsers, modules: ["users"] },
  { label: "Journal d'audit", href: "/admin/audit", icon: IconHistory, modules: ["audit"] },
  { label: "Paramètres", href: "/admin/parametres", icon: IconSettings, modules: ["parametres"] },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { session, hydrated, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !session && pathname !== "/admin/login") {
      router.replace("/admin/login");
    }
  }, [hydrated, session, pathname, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Chargement…
      </div>
    );
  }

  if (!session) return children;

  const modules = new Set(session.modules ?? []);
  const visibleNav = nav.filter(
    (item) => item.modules.length === 0 || item.modules.some((m) => modules.has(m))
  );
  const serviceLabel = session.service ? SERVICE_LABELS[session.service] ?? session.service : null;
  const roleLabel =
    session.isSuper ? "Super Administrateur"
    : session.role === "SERVICE_ADMIN" ? "Agent de service"
    : session.role === "EDITEUR" ? "Éditeur"
    : session.role;

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 lg:flex-row">
      <aside className="bg-night-950 text-night-300 lg:w-64 lg:shrink-0">
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-4">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-lg font-extrabold text-white">
              M
            </span>
            <div>
              <p className="text-sm font-bold text-white">Malika · Admin</p>
              <p className="text-xs text-slate-500">Commune de Malika</p>
            </div>
          </Link>
        </div>
        <nav className="p-3" aria-label="Administration">
          <ul className="space-y-1">
            {visibleNav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary text-white"
                        : "text-night-400 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-slate-800 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-night-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <IconRefresh className="h-5 w-5" />
            Site public
          </Link>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-300 transition-colors hover:bg-red-500/10"
          >
            <IconLogout className="h-5 w-5" />
            Déconnexion
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-surface px-6 py-3.5">
          <p className="text-sm font-semibold text-slate-700">
            Espace administration
          </p>
          <div className="flex items-center gap-2.5 text-sm text-slate-500">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-primary-600">
              <IconUser className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block font-medium text-slate-700">{session.name}</span>
              <span className="badge bg-slate-100 text-[11px] text-slate-500">{roleLabel}</span>
              {serviceLabel && <span className="ml-1 text-[11px] text-night-400">· {serviceLabel}</span>}
            </div>
          </div>
        </header>

        <div className="bg-primary-50 px-6 py-2 text-xs text-primary-700">
          <span className="font-bold">Espace réservé</span> — accès réservé aux agents habilités de
          la commune de Malika.
          <button
            onClick={() => window.location.assign("/")}
            className="ml-2 font-semibold underline hover:text-primary-700"
          >
            Retour au site public
          </button>
        </div>

        <main id="contenu" className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}