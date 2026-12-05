"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IconArrowRight, IconSearch } from "@/components/icons";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import type { SearchResult } from "@/app/api/search/route";

const typeTone: Record<string, BadgeTone> = {
  Service: "primary",
  Démarche: "accent",
  Actualité: "green",
  Projet: "amber",
  Document: "gray",
  Événement: "sunset",
  "Événement phare": "sunset",
  "Ancien maire": "accent",
  Alerte: "red",
  Page: "gray",
};

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function SearchResults({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchedQuery, setSearchedQuery] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  const runSearch = useCallback(async (q: string) => {
    const nq = normalize(q.trim());
    if (nq.length < 2) {
      setResults([]);
      setSearchedQuery("");
      setLoading(false);
      return;
    }
    setLoading(true);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q.trim())}`, {
        signal: controller.signal,
      });
      if (!controller.signal.aborted && res.ok) {
        const body = (await res.json()) as { ok?: boolean; data?: SearchResult[] };
        setResults(body.data ?? []);
        setSearchedQuery(q);
      }
    } catch {
      if (!controller.signal.aborted) {
        setResults([]);
        setSearchedQuery("");
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialQuery.trim()) void runSearch(initialQuery);
  }, [initialQuery, runSearch]);

  useEffect(() => {
    if (normalize(query.trim()).length < 2) {
      setResults([]);
      setSearchedQuery("");
      setLoading(false);
      return;
    }
    const t = setTimeout(() => void runSearch(query), 300);
    return () => clearTimeout(t);
  }, [query, runSearch]);

  const empty = !loading && searchedQuery !== "" && results.length === 0;
  const showPrompt = normalize(query.trim()).length < 2;

  return (
    <div className="container-site max-w-3xl">
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-surface px-4 shadow-sm transition-all duration-300 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 focus-within:shadow-sm"
      >
        <IconSearch className="h-5 w-5 shrink-0 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          aria-label="Rechercher dans le portail"
          placeholder="Rechercher un service, une démarche, une actualité…"
          className="w-full bg-transparent py-3.5 text-slate-900 outline-none placeholder:text-slate-400"
        />
        <Link
          href={query.trim() ? `/recherche?q=${encodeURIComponent(query.trim())}` : "/recherche"}
          className="hidden sm:inline-flex"
        >
          <span className="btn-primary text-sm">Rechercher</span>
        </Link>
      </form>

      <div className="mt-8" role="status" aria-live="polite">
        {showPrompt ? (
          <p className="text-center text-slate-500">
            Saisissez au moins 2 caractères pour afficher des résultats.
          </p>
        ) : loading ? (
          <div className="flex flex-col items-center gap-3 py-8">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:0.15s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:0.3s]" />
            </div>
            <p className="text-sm text-slate-500">Recherche en cours…</p>
          </div>
        ) : empty ? (
          <EmptyState
            icon={<IconSearch className="h-6 w-6" />}
            title="Aucun résultat"
            description={`Aucun résultat pour « ${searchedQuery} ». Essayez un autre terme ou explorez les rubriques du portail.`}
          />
        ) : (
          <>
            <p className="text-sm text-slate-500">
              <span className="font-bold text-slate-800">{results.length}</span> résultat
              {results.length > 1 ? "s" : ""} pour « {searchedQuery} »
            </p>
            <ul className="mt-4 space-y-3">
              {results.map((r, i) => (
                <li key={r.href + r.title} className="animate-fade-up" style={{ animationDelay: `${i * 30}ms` }}>
                  <Link
                    href={r.href}
                    className="card card-hover group flex items-center justify-between gap-4 p-5"
                  >
                    <div className="flex items-center gap-4">
                      <Badge tone={typeTone[r.type] ?? "gray"} className="shrink-0 uppercase">
                        {r.type}
                      </Badge>
                      <span className="font-semibold text-slate-800 transition-colors group-hover:text-primary-600">
                        {r.title}
                      </span>
                    </div>
                    <IconArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}