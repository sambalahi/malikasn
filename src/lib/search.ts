import { services } from "./data/services";
import { demarches } from "./data/demarches";
import { articles } from "./data/articles";
import { projets } from "./data/projets";
import { documents } from "./data/documents";
import { events } from "./data/events";

export interface SearchResult {
  title: string;
  type: string;
  href: string;
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function navigateResults(query: string): SearchResult[] {
  const q = normalize(query);
  const contains = (s: string) => normalize(s).includes(q);
  if (q.length < 2) return [];

  const results: SearchResult[] = [];

  services
    .filter((s) => contains(s.name) || contains(s.description))
    .forEach((s) =>
      results.push({ title: s.name, type: "Service", href: `/services/${s.id}` })
    );

  demarches
    .filter((d) => contains(d.title) || contains(d.summary))
    .forEach((d) =>
      results.push({ title: d.title, type: "Démarche", href: `/demarches/${d.slug}` })
    );

  articles
    .filter((a) => contains(a.title) || contains(a.excerpt))
    .forEach((a) =>
      results.push({ title: a.title, type: "Actualité", href: `/actualites/${a.slug}` })
    );

  projets
    .filter((p) => contains(p.title) || contains(p.description))
    .forEach((p) =>
      results.push({ title: p.title, type: "Projet", href: `/projets/${p.slug}` })
    );

  documents
    .filter((d) => contains(d.title))
    .forEach((d) =>
      results.push({ title: d.title, type: "Document", href: `/transparence/documents` })
    );

  events
    .filter((e) => contains(e.title))
    .forEach((e) =>
      results.push({ title: e.title, type: "Événement", href: "/agenda" })
    );

  const pages: { title: string; type: string; href: string; keys: string[] }[] = [
    { title: "État civil", type: "Page", href: "/services", keys: ["état civil", "naissance", "mariage"] },
    { title: "Urbanisme", type: "Page", href: "/services", keys: ["urbanisme", "construire", "permis"] },
    { title: "Fiscalité", type: "Page", href: "/services", keys: ["taxe", "impôt", "fiscalité"] },
    { title: "Signaler un problème", type: "Page", href: "/signalement", keys: ["signaler", "problème", "déchets"] },
    { title: "Mes démarches", type: "Page", href: "/demarches", keys: ["démarche", "suivi", "dossier"] },
    { title: "Transparence", type: "Page", href: "/transparence", keys: ["budget", "délibération", "document"] },
    { title: "La Commune", type: "Page", href: "/la-commune", keys: ["commune", "présentation", "histoire"] },
    { title: "Agenda municipal", type: "Page", href: "/agenda", keys: ["agenda", "événement", "réunion"] },
    { title: "Les projets", type: "Page", href: "/projets", keys: ["projets", "travaux"] },
  ];
  pages
    .filter((p) => contains(p.title) || p.keys.some(contains))
    .forEach((p) => {
      if (!results.some((r) => r.href === p.href && r.title === p.title)) {
        results.push({ title: p.title, type: p.type, href: p.href });
      }
    });

  return results;
}

export function siteSearch(query: string): SearchResult[] {
  return navigateResults(query);
}