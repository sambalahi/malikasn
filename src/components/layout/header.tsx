"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { mainNav } from "./navigation";
import {
  IconArrowRight,
  IconChevronDown,
  IconChevronRight,
  IconClose,
  IconMenu,
  IconSearch,
} from "@/components/icons";
import type { SearchResult } from "@/app/api/search/route";

export function Header({ slogan }: { slogan?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setDropdownOpen(null);
    setMobileExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
  }, [mobileOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/recherche?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
  };

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setSearching(false);
      return;
    }
    const controller = new AbortController();
    setSearching(true);
    const t = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : null))
        .then((body: { ok?: boolean; data?: SearchResult[] } | null) => {
          if (body?.data) setSuggestions(body.data.slice(0, 6));
        })
        .catch(() => {
          // hors ligne : aucune suggestion
        })
        .finally(() => {
          if (!controller.signal.aborted) setSearching(false);
        });
    }, 250);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [query]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-500 ease-out",
        scrolled
          ? "border-slate-200/60 bg-surface/95 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.06)] backdrop-blur-xl"
          : "border-transparent bg-surface/80 backdrop-blur-md"
      )}
    >
      {/* Bandeau institutionnel supérieur */}
      <div
        className={cn(
          "hidden overflow-hidden bg-gradient-to-r from-primary via-primary-700 to-primary-950 text-[13px] text-white transition-all duration-500 lg:block",
          scrolled && "max-h-0 opacity-0"
        )}
      >
        <div className="container-site flex items-center justify-between py-1.5">
          <p className="flex items-center gap-2 font-medium tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            &ldquo;{slogan ?? "Malika, au service de la population"}&rdquo;
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/mes-demarches"
              className="group flex items-center gap-1.5 transition-opacity hover:opacity-80"
            >
              Mes démarches
              <IconArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/signalement"
              className="group flex items-center gap-1.5 transition-opacity hover:opacity-80"
            >
              Signaler un problème
              <IconArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container-site flex h-[68px] items-center justify-between gap-4">
        <Logo />

        {/* Navigation desktop */}
        <nav aria-label="Navigation principale" className="hidden flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => {
              const isDropdown = Boolean(item.children?.length);
              const active = isDropdown
                ? item.children!.some((c) => pathname?.startsWith(c.href))
                : item.href
                  ? pathname === "/"
                    ? item.href === "/"
                    : pathname?.startsWith(item.href)
                  : false;
              const isOpen = dropdownOpen === item.label;

              if (isDropdown) {
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(item.label)}
                    onMouseLeave={() => setDropdownOpen(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(isOpen ? null : item.label)}
                      className={cn(
                        "group relative flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200",
                        active
                          ? "font-semibold text-primary-600"
                          : "text-slate-600 hover:bg-primary-50/50 hover:text-primary-600",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                      )}
                    >
                      {item.label}
                      <IconChevronDown className={cn("h-3 w-3 transition-transform", isOpen && "rotate-180")} />
                      <span
                        className={cn(
                          "absolute inset-x-3 -bottom-[17px] h-[2.5px] origin-left rounded-full bg-gradient-to-r from-primary to-primary-400 transition-transform duration-300 ease-out",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />
                    </button>
                    {isOpen && (
                      <ul className="absolute left-0 top-full z-50 mt-1 min-w-[220px] animate-fade-down origin-top-left rounded-xl border border-slate-100 bg-surface/95 p-2 shadow-soft-lg backdrop-blur-xl">
                        {item.children!.map((child) => {
                          const childActive = pathname === child.href || pathname?.startsWith(child.href + "/");
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={cn(
                                  "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
                                  childActive
                                    ? "bg-primary-50 font-semibold text-primary-600"
                                    : "text-slate-700 hover:bg-primary-50/60 hover:text-primary-600"
                                )}
                              >
                                {child.label}
                                <IconChevronRight className="h-3.5 w-3.5 text-slate-300" />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href!}
                    className={cn(
                      "group relative rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200",
                      active
                        ? "font-semibold text-primary-600"
                        : "text-slate-600 hover:bg-primary-50/50 hover:text-primary-600",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-3 -bottom-[17px] h-[2.5px] origin-left rounded-full bg-gradient-to-r from-primary to-primary-400 transition-transform duration-300 ease-out",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          {/* Recherche */}
          <div className="relative" ref={searchRef}>
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Rechercher sur le site"
              aria-expanded={searchOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl p-0 text-slate-600 transition-all duration-200 hover:bg-primary-50/70 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <IconSearch className="h-5 w-5" />
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-full mt-2 w-[min(92vw,440px)] animate-fade-down origin-top-right rounded-2xl border border-slate-100 bg-surface/95 p-3 shadow-soft-lg backdrop-blur-xl">
                <form onSubmit={submitSearch} role="search">
                  <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary-50/30 px-3 transition-all focus-within:border-primary focus-within:bg-surface focus-within:ring-4 focus-within:ring-primary/10">
                    <IconSearch className="h-4 w-4 shrink-0 text-primary-600" />
                    <input
                      autoFocus
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Services, démarches, actualités…"
                      aria-label="Rechercher dans le portail"
                      className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-slate-400"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                        aria-label="Effacer"
                      >
                        <IconClose className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </form>

                {searching && (
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-100 bg-surface px-3 py-2.5">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:0.12s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:0.24s]" />
                    </span>
                    <span className="text-sm text-slate-500">Recherche en cours…</span>
                  </div>
                )}

                {!searching && suggestions.length > 0 && (
                  <ul role="listbox" aria-label="Suggestions" className="mt-2 overflow-hidden rounded-xl border border-slate-100 bg-surface animate-fade-in">
                    {suggestions.map((s, i) => (
                      <li
                        key={s.href + s.title}
                        role="option"
                        aria-selected="false"
                        className={i > 0 ? "border-t border-slate-50" : ""}
                      >
                        <Link
                          href={s.href}
                          onClick={() => setSearchOpen(false)}
                          className="group flex items-center justify-between px-3 py-2.5 text-sm text-slate-700 transition-colors hover:bg-primary-50/60 hover:text-primary-600"
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={cn(
                                "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                                s.type === "Service" || s.type === "Démarche"
                                  ? "bg-primary-50 text-primary-600"
                                  : s.type === "Actualité"
                                    ? "bg-accent-50 text-accent-700"
                                    : "bg-slate-100 text-slate-500"
                              )}
                            >
                              {s.type}
                            </span>
                            <span className="truncate">{s.title}</span>
                          </span>
                          <IconArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                {!searching && query.trim().length >= 2 && suggestions.length === 0 && (
                  <p className="mt-2 rounded-xl border border-dashed border-slate-200 bg-surface px-3 py-3 text-center text-sm text-slate-500">
                    Aucun résultat pour « {query.trim()} ».
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between px-1">
                  <button
                    onClick={submitSearch}
                    className="group flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                  >
                    Recherche avancée
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <IconSearch className="h-3 w-3" /> Recherche instantanée
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Thème clair / sombre */}
          <ThemeToggle />

          {/* Espace citoyen — visible dans le bandeau institutionnel (lg+) et le menu mobile */}
          <span className="hidden xl:inline-flex">
            <Link href="/mes-demarches" className="btn-primary text-[13px] shadow-glow-primary/40">
              Espace citoyen
            </Link>
          </span>

          {/* Menu mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl p-0 text-slate-700 transition-all duration-200 hover:bg-primary-50/70 hover:text-primary-600 xl:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            {mobileOpen ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={cn(
          "overflow-hidden bg-surface/95 backdrop-blur-xl transition-all duration-500 ease-out xl:hidden",
          mobileOpen ? "max-h-[70vh] animate-fade-down border-t border-slate-100" : "max-h-0"
        )}
      >
        <nav aria-label="Navigation mobile" className="container-site py-4">
          <ul className="space-y-1">
            {mainNav.map((item, i) => {
              const isDropdown = Boolean(item.children?.length);
              const active = isDropdown
                ? item.children!.some((c) => pathname?.startsWith(c.href))
                : item.href
                  ? pathname === "/"
                    ? item.href === "/"
                    : pathname?.startsWith(item.href)
                  : false;
              const isExpanded = mobileExpanded === item.label;

              if (isDropdown) {
                return (
                  <li
                    key={item.label}
                    className={cn(
                      "transition-all duration-300",
                      mobileOpen ? "animate-fade-up opacity-100" : "opacity-0"
                    )}
                    style={mobileOpen ? { animationDelay: `${i * 30 + 50}ms` } : undefined}
                  >
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      className={cn(
                        "group flex w-full items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-all duration-200",
                        active
                          ? "bg-gradient-to-r from-primary-50 to-transparent font-semibold text-primary-600"
                          : "text-slate-700 hover:bg-primary-50/50"
                      )}
                    >
                      {item.label}
                      <IconChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isExpanded ? "rotate-180 text-primary-600" : "text-slate-400"
                        )}
                      />
                    </button>
                    {isExpanded && (
                      <ul className="ml-3 mt-1 space-y-0.5 border-l-2 border-primary/20 pl-3">
                        {item.children!.map((child) => {
                          const childActive = pathname === child.href || pathname?.startsWith(child.href + "/");
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={cn(
                                  "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
                                  childActive
                                    ? "bg-primary-50 font-semibold text-primary-600"
                                    : "text-slate-600 hover:bg-primary-50/50 hover:text-primary-600"
                                )}
                              >
                                {child.label}
                                <IconArrowRight
                                  className={cn(
                                    "h-3.5 w-3.5 transition-all duration-200",
                                    childActive
                                      ? "text-primary-600 opacity-100"
                                      : "-translate-x-1 text-slate-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                                  )}
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li
                  key={item.href}
                  className={cn(
                    "transition-all duration-300",
                    mobileOpen ? "animate-fade-up opacity-100" : "opacity-0"
                  )}
                  style={mobileOpen ? { animationDelay: `${i * 30 + 50}ms` } : undefined}
                >
                  <Link
                    href={item.href!}
                    className={cn(
                      "group flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-all duration-200",
                      active
                        ? "bg-gradient-to-r from-primary-50 to-transparent font-semibold text-primary-600"
                        : "text-slate-700 hover:bg-primary-50/50"
                    )}
                  >
                    {item.label}
                    <IconArrowRight
                      className={cn(
                        "h-4 w-4 transition-all duration-200",
                        active
                          ? "text-primary-600 opacity-100"
                          : "-translate-x-1 text-slate-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
            <Link href="/demarches" className="btn-primary text-center text-sm">
              Mes démarches
            </Link>
            <Link href="/signalement" className="btn-outline text-center text-sm">
              Signaler un problème
            </Link>
            <Link
              href="/mes-demarches/suivi"
              className="btn-secondary col-span-2 text-center text-sm"
            >
              Suivre une demande
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}