"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Demarche } from "@/lib/data/demarches";
import type { ServiceCat } from "@/lib/data/services";
import { Badge } from "@/components/ui/badge";
import {
  IconArrowRight,
  IconClose,
  IconDocument,
  IconSearch,
} from "@/components/icons";

const popularSearches = [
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

export function HomeDemarcheSearch({
  demarches,
  services,
}: {
  demarches: Demarche[];
  services: ServiceCat[];
}) {
  const [query, setQuery] = useState("");

  const serviceById = useMemo(
    () => new Map(services.map((service) => [service.id, service.name])),
    [services]
  );

  const matches = useMemo(() => {
    const needle = normalize(query.trim());
    if (!needle) return [];

    const words = needle.split(/\s+/);
    return demarches
      .filter((demarche) => {
        const haystack = normalize(
          [
            demarche.title,
            demarche.summary,
            demarche.department,
            serviceById.get(demarche.serviceId) ?? "",
            ...(demarche.requiredDocuments ?? []),
            ...(demarche.steps ?? []),
          ].join(" ")
        );
        return words.every((word) => haystack.includes(word));
      })
      .sort((a, b) => {
        const aInTitle = normalize(a.title).includes(needle) ? 0 : 1;
        const bInTitle = normalize(b.title).includes(needle) ? 0 : 1;
        return aInTitle - bInTitle;
      });
  }, [demarches, query, serviceById]);

  const results = matches.slice(0, 4);
  const hasQuery = query.trim().length > 0;

  return (
    <div className="mt-5">
      <form
        action="/demarches"
        method="get"
        className="flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="home-demarche-search" className="sr-only">
          Rechercher une démarche
        </label>
        <div className="relative flex-1">
          <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="home-demarche-search"
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ex. acte de naissance, mariage, autorisation de construire…"
            className="input h-12 pl-11 pr-10"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Effacer la recherche"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            >
              <IconClose className="h-4 w-4" />
            </button>
          )}
        </div>
        <button type="submit" className="btn-primary h-12 shrink-0">
          Rechercher
          <IconArrowRight className="h-4 w-4" />
        </button>
      </form>

      {!hasQuery ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="text-xs font-semibold text-slate-400">
            Recherches fréquentes :
          </span>
          {popularSearches.map((item) => (
            <button
              key={item.query}
              type="button"
              onClick={() => setQuery(item.query)}
              className="text-xs font-medium text-primary-600 transition-colors hover:text-primary-700 hover:underline"
            >
              {item.label}
            </button>
          ))}
          <Link
            href="/demarches"
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            Toutes les démarches
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-4" aria-live="polite">
          {matches.length > 0 ? (
            <>
              <p className="text-xs text-slate-500">
                <span className="font-bold text-slate-900">{matches.length}</span>{" "}
                {matches.length > 1 ? "démarches trouvées" : "démarche trouvée"}
              </p>

              <div className="mt-2 space-y-2">
                {results.map((demarche) => {
                  const serviceName =
                    serviceById.get(demarche.serviceId) ?? "Service municipal";
                  return (
                    <div
                      key={demarche.slug}
                      className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-surface p-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="primary">{serviceName}</Badge>
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                            <IconDocument className="h-3 w-3" />
                            {(demarche.requiredDocuments ?? []).length} pièces
                          </span>
                        </div>
                        <Link
                          href={`/demarches/${demarche.slug}`}
                          className="mt-1.5 line-clamp-2 text-sm font-semibold text-slate-900 transition-colors hover:text-primary-600"
                        >
                          {demarche.title}
                        </Link>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {demarche.summary}
                        </p>
                      </div>

                      <div className="flex shrink-0 gap-2">
                        <Link
                          href={`/mes-demarches?service=${demarche.serviceId}&demarche=${demarche.slug}`}
                          className="btn-primary px-3 py-1.5 text-xs"
                        >
                          Préparer
                        </Link>
                        <Link
                          href={`/demarches/${demarche.slug}`}
                          className="btn-outline px-3 py-1.5 text-xs"
                        >
                          Détails
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {matches.length > results.length && (
                <Link
                  href={`/demarches?q=${encodeURIComponent(query.trim())}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                >
                  Voir les {matches.length} résultats
                  <IconArrowRight className="h-4 w-4" />
                </Link>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Aucune démarche ne correspond à « {query.trim()} ».{" "}
              <Link
                href="/demarches"
                className="font-semibold text-primary-600 hover:text-primary-700"
              >
                Parcourir toutes les démarches
              </Link>{" "}
              ou{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary-600 hover:text-primary-700"
              >
                contacter la mairie
              </Link>
              .
            </div>
          )}
        </div>
      )}
    </div>
  );
}
