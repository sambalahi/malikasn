"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useDossiers } from "@/lib/admin";
import { IconArrowRight, IconDocument, IconFile, IconMegaphone } from "@/components/icons";

interface Counts {
  documents: number;
  projets: number;
  articles: number;
  evenements: number;
  services: number;
  demarches: number;
}

export default function DashboardPage() {
  const { demandes, signalements } = useDossiers();
  const [counts, setCounts] = useState<Counts | null>(null);
  const openDossiers = demandes.filter((d) => d.status !== "VALIDEE" && d.status !== "REJETEE").length;
  const openSignalements = signalements.filter((s) => s.status !== "RESOLU").length;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const keys = ["documents", "projets", "articles", "events", "services", "demarches"];
      const results = await Promise.all(
        keys.map(async (k) => {
          try {
            const res = await fetch(`/api/site-data?key=${k}`);
            const js = await res.json();
            return Array.isArray(js?.data) ? js.data.length : 0;
          } catch {
            return 0;
          }
        })
      );
      if (!cancelled) {
        const [documents, projets, articles, evenements, services, demarches] = results;
        setCounts({ documents, projets, articles, evenements, services, demarches });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = [
    { label: "Demandes actives", value: openDossiers, icon: IconFile, href: "/admin/dossiers" },
    { label: "Signalements ouverts", value: openSignalements, icon: IconMegaphone, href: "/admin/dossiers" },
    { label: "Documents publiés", value: counts?.documents ?? "…", icon: IconDocument, href: "/admin/contenus" },
    { label: "Articles publiés", value: counts?.articles ?? "…", icon: IconDocument, href: "/admin/contenus" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900">Tableau de bord</h1>
      <p className="mt-1 text-sm text-slate-500">
        Vue d&apos;ensemble de l&apos;activité municipale.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="card card-hover group flex items-center gap-4 p-5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-white">
              <s.icon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{s.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {counts && (
        <p className="mt-4 text-xs text-slate-400">
          {counts.services} services · {counts.demarches} démarches · {counts.evenements} événements ·{" "}
          {counts.projets} projets publiés sur le site.
        </p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="flex items-center justify-between font-bold text-slate-900">
            Dernières demandes
            <Link href="/admin/dossiers" className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700">
              Tout voir <IconArrowRight className="h-3.5 w-3.5" />
            </Link>
          </h2>
          <ul className="mt-4 space-y-3">
            {demandes.slice(0, 4).map((d) => (
              <li key={d.id} className="rounded-xl border border-slate-100 p-3 text-sm">
                <p className="font-semibold text-slate-800">{d.serviceName}</p>
                <p className="mt-1 flex items-center justify-between text-xs text-slate-400">
                  <span>{d.trackingCode} — {d.fullName}</span>
                  <span className="badge bg-slate-100 text-slate-500">{d.status.replace(/_/g, " ")}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6">
          <h2 className="flex items-center justify-between font-bold text-slate-900">
            Derniers signalements
            <Link href="/admin/dossiers" className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700">
              Tout voir <IconArrowRight className="h-3.5 w-3.5" />
            </Link>
          </h2>
          <ul className="mt-4 space-y-3">
            {signalements.slice(0, 4).map((s) => (
              <li key={s.id} className="rounded-xl border border-slate-100 p-3 text-sm">
                <p className="font-semibold text-slate-800">{s.category} — {s.description}</p>
                <p className="mt-1 flex items-center justify-between text-xs text-slate-400">
                  <span>{s.trackingCode} — {s.location}</span>
                  <span className="badge bg-slate-100 text-slate-500">{s.status.replace(/_/g, " ")}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}