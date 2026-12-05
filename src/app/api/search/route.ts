import { NextResponse } from "next/server";
import { getCollection } from "@/lib/data/site-store";
import { services as fallbackServices } from "@/lib/data/services";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { articles as fallbackArticles } from "@/lib/data/articles";
import { projets as fallbackProjets } from "@/lib/data/projets";
import { events as fallbackEvents } from "@/lib/data/events";
import { documents as fallbackDocuments } from "@/lib/data/documents";
import { anciensMaires as fallbackAnciensMaires, type AncienMaire } from "@/lib/data/commune";
import { promos as fallbackPromos, type Promo } from "@/lib/data/promos";

export interface SearchResult {
  title: string;
  type: string;
  href: string;
}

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

const MAX_RESULTS = 30;

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function contains(haystack: string, needle: string): boolean {
  return normalize(haystack).includes(needle);
}

export async function GET(req: Request) {
  const query = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  const nq = normalize(query);
  if (nq.length < 2) {
    return NextResponse.json({ ok: true, query, data: [] });
  }

  const inQuery = (s: string) => contains(s, nq);
  const data: SearchResult[] = [];

  // Pages statiques du portail.
  STATIC_PAGES.filter((p) => contains(p.title, nq)).forEach((p) => data.push(p));

  try {
    // Les collections replient automatiquement sur les données statiques du
    // portail : la recherche reste cohérente avec les pages affichées, même
    // si la base n'est pas disponible.
    const [services, demarches, articles, projets, documents, events, anciensMaires, promos] =
      await Promise.all([
        getCollection("services", fallbackServices),
        getCollection("demarches", fallbackDemarches),
        getCollection("articles", fallbackArticles),
        getCollection("projets", fallbackProjets),
        getCollection("documents", fallbackDocuments),
        getCollection("events", fallbackEvents),
        getCollection<AncienMaire[]>("anciens_maires", fallbackAnciensMaires),
        getCollection<Promo[]>("promos", fallbackPromos),
      ]);

    services
      .filter((s) => inQuery(s.name) || inQuery(s.description ?? ""))
      .forEach((s) => data.push({ title: s.name, type: "Service", href: `/services/${String(s.id ?? s.slug)}` }));

    demarches
      .filter((d) => inQuery(d.title) || inQuery(d.summary) || (d.requiredDocuments ?? []).some(inQuery))
      .forEach((d) => data.push({ title: d.title, type: "Démarche", href: `/demarches/${d.slug}` }));

    articles
      .filter((a) => inQuery(a.title) || inQuery(a.excerpt ?? "") || inQuery(a.category ?? ""))
      .forEach((a) => data.push({ title: a.title, type: "Actualité", href: `/actualites/${a.slug}` }));

    projets
      .filter((p) => inQuery(p.title) || inQuery(p.description) || inQuery(p.status ?? ""))
      .forEach((p) => data.push({ title: p.title, type: "Projet", href: `/projets/${p.slug}` }));

    documents
      .filter((d) => inQuery(d.title) || inQuery(d.category ?? ""))
      .forEach((d) => data.push({ title: d.title, type: "Document", href: "/transparence/documents" }));

    events
      .filter((e) => inQuery(e.title) || inQuery(e.location ?? ""))
      .forEach((e) => data.push({ title: e.title, type: "Événement", href: "/agenda" }));

    anciensMaires
      .filter((m) => inQuery(m.name) || inQuery(m.delegation ?? ""))
      .forEach((m) =>
        data.push({
          title: m.name,
          type: "Ancien maire",
          href: "/la-commune/histoire#anciens-maires",
        })
      );

    promos
      .filter((p) => inQuery(p.title) || inQuery(p.description ?? "") || inQuery(p.location ?? ""))
      .forEach((p) =>
        data.push({
          title: p.title,
          type: "Événement phare",
          href: p.link || "/",
        })
      );

    const unique = Array.from(new Map(data.map((r) => [`${r.type}:${r.title}:${r.href}`, r])).values());
    return NextResponse.json(
      { ok: true, query, data: unique.slice(0, MAX_RESULTS) },
      { headers: { "Cache-Control": "public, max-age=300" } }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Service temporairement indisponible" }, { status: 503 });
  }
}