"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IconArrowRight, IconSearch } from "@/components/icons";
import type { SearchResult } from "@/app/api/search/route";

const typeTone: Record<string, string> = {
  Service: "bg-sky-50 text-sky-700 ring-sky-100",
  Démarche: "bg-purple-50 text-purple-700 ring-purple-100",
  Actualité: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Projet: "bg-amber-50 text-amber-700 ring-amber-100",
  Document: "bg-slate-100 text-slate-700 ring-slate-200",
  Événement: "bg-rose-50 text-rose-700 ring-rose-100",
  Page: "bg-primary-50 text-primary ring-primary-100",
};

const STATIC_PAGES: SearchResult[] = [
  { title: "État civil", type: "Page", href: "/services" },
  { title: "Signaler un problème", type: "Page", href: "/signalement" },
  { title: "Mes démarches", type: "Page", href: "/demarches" },
  { title: "Transparence", type: "Page", href: "/transparence" },
  { title: "Budget et prévisions", type: "Page", href: "/transparence/budget" },
  { title: "La Commune", type: "Page", href: "/la-commune" },
  { title: "Agenda municipal", type: "Page", href: "/agenda" },
  { title: "Les projets", type: "Page", href: "/projets" },
  { title: "Contact", type: "Page", href: "/contact" },
];

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
const contains = (h: string, n: string) => normalize(h).includes(n);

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
        const db = body.data ?? [];
        const pages = STATIC_PAGES.filter(
          (p) =>
            contains(p.title, nq) && !db.some((r) => r.href === p.href && r.title === p.title)
        );
        setResults([...db, ...pages]);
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
        className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm transition-all duration-300 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 focus-within:shadow-sm"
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

      <div className="mt-8">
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
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
            <p className="font-semibold text-slate-700">Aucun résultat</p>
            <p className="mt-1 text-sm text-slate-500">
              Aucun résultat pour « {searchedQuery} ». Essayez un autre terme ou explorez les
              rubriques du portail.
            </p>
          </div>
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
                      <span
                        className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold uppercase ring-1 ring-inset ${typeTone[r.type] ?? "bg-slate-100 text-slate-700 ring-slate-200"}`}
                      >
                        {r.type}
                      </span>
                      <span className="font-semibold text-slate-800 transition-colors group-hover:text-primary">
                        {r.title}
                      </span>
                    </div>
                    <IconArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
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