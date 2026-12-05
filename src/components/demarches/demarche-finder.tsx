"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Demarche } from "@/lib/data/demarches";
import type { ServiceCat } from "@/lib/data/services";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  IconArrowRight,
  IconClose,
  IconDocument,
  IconRefresh,
  IconSearch,
} from "@/components/icons";

const suggestions = [
  { label: "Acte de naissance", query: "acte de naissance" },
  { label: "Mariage", query: "mariage" },
  { label: "Autorisation de construire", query: "autorisation de construire" },
  { label: "Patente", query: "patente" },
  { label: "Voirie", query: "voirie" },
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function DemarcheFinder({
  demarches,
  services,
  initialQuery = "",
  initialService = "all",
}: {
  demarches: Demarche[];
  services: ServiceCat[];
  initialQuery?: string;
  initialService?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [serviceFilter, setServiceFilter] = useState(
    initialService && demarches.some((d) => d.serviceId === initialService)
      ? initialService
      : "all"
  );

  const serviceById = useMemo(
    () => new Map(services.map((s) => [s.id, s.name])),
    [services]
  );

  const serviceOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const d of demarches) {
      counts.set(d.serviceId, (counts.get(d.serviceId) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([id, count]) => ({
        id,
        count,
        name: serviceById.get(id) ?? "Service municipal",
      }))
      .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }, [demarches, serviceById]);

  const results = useMemo(() => {
    const needle = normalize(query.trim());
    return demarches.filter((d) => {
      if (serviceFilter !== "all" && d.serviceId !== serviceFilter) return false;
      if (!needle) return true;

      const serviceName = serviceById.get(d.serviceId) ?? "";
      const haystack = normalize(
        [
          d.title,
          d.summary,
          d.department,
          serviceName,
          ...(d.requiredDocuments ?? []),
          ...(d.steps ?? []),
        ].join(" ")
      );
      return needle.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [demarches, query, serviceFilter, serviceById]);

  const hasFilters = query.trim().length > 0 || serviceFilter !== "all";

  const reset = () => {
    setQuery("");
    setServiceFilter("all");
  };

  return (
    <div id="assistant" className="scroll-mt-28">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">Assistant démarche</p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Trouvez la bonne démarche en quelques secondes
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            {demarches.length} démarches disponibles
          </p>
        </div>

        <div className="mt-6">
          <label htmlFor="demarche-search" className="sr-only">
            Rechercher une démarche
          </label>
          <div className="relative">
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              id="demarche-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex. acte de naissance, mariage, autorisation de construire…"
              className="input h-14 pl-12 pr-12 text-base"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Effacer la recherche"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              >
                <IconClose className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Filtrer par service
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setServiceFilter("all")}
              aria-pressed={serviceFilter === "all"}
              className={cn(
                "badge transition-colors",
                serviceFilter === "all"
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              Toutes ({demarches.length})
            </button>
            {serviceOptions.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setServiceFilter(s.id)}
                aria-pressed={serviceFilter === s.id}
                className={cn(
                  "badge transition-colors",
                  serviceFilter === s.id
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {s.name} ({s.count})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="text-xs font-semibold text-slate-400">
            Recherches fréquentes :
          </span>
          {suggestions.map((s) => (
            <button
              key={s.query}
              type="button"
              onClick={() => {
                setQuery(s.query);
                setServiceFilter("all");
              }}
              className="text-xs font-medium text-primary-600 transition-colors hover:text-primary-700 hover:underline"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500" aria-live="polite">
          <span className="font-bold text-slate-900">{results.length}</span>{" "}
          {results.length > 1 ? "démarches trouvées" : "démarche trouvée"}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            <IconRefresh className="h-4 w-4" />
            Réinitialiser
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="card mt-4 p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
            <IconSearch className="h-6 w-6" />
          </span>
          <h3 className="mt-4 text-lg font-bold text-slate-900">
            Aucune démarche ne correspond
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            Essayez un autre mot-clé, ou déposez une demande générale : le
            guichet unique vous orientera vers le bon service.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/demarches/autre-demande" className="btn-primary">
              Faire une demande générale
            </Link>
            <Link href="/contact" className="btn-outline">
              Contacter la mairie
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {results.map((d) => {
            const serviceName = serviceById.get(d.serviceId) ?? "Service municipal";
            return (
              <article key={d.slug} className="card flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <Badge tone="primary">{serviceName}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <IconDocument className="h-3.5 w-3.5" />
                    {(d.requiredDocuments ?? []).length} pièces
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                  <Link
                    href={`/demarches/${d.slug}`}
                    className="transition-colors hover:text-primary-600"
                  >
                    {d.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {d.summary}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-slate-400">
                      Délai
                    </p>
                    <p className="mt-1 line-clamp-2 text-slate-700">
                      {d.timeline}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-slate-400">
                      Coût
                    </p>
                    <p className="mt-1 line-clamp-2 text-slate-700">{d.cost}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    href={`/mes-demarches?service=${d.serviceId}&demarche=${d.slug}`}
                    className="btn-primary flex-1"
                  >
                    Préparer ma demande
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/demarches/${d.slug}`} className="btn-outline">
                    Voir la fiche
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-primary/15 bg-primary-50/50 p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Vous avez déjà déposé une demande ?
            </h2>
            <p className="mt-2 text-slate-600">
              Renseignez votre numéro de dossier pour connaître son état
              d&apos;avancement.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            <Link
              href="/mes-demarches/suivi"
              className="btn-primary justify-center"
            >
              Suivre mon dossier
            </Link>
            <Link href="/contact" className="btn-outline justify-center">
              Besoin d&apos;aide ?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
