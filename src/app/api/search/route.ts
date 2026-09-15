import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { splitLines, toStatusAccented } from "@/lib/content-mapper";

export interface SearchResult {
  title: string;
  type: string;
  href: string;
}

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
    return NextResponse.json({ ok: true, data: [] });
  }

  const inQuery = (s: string) => contains(s, nq);
  const data: SearchResult[] = [];

  try {
    const [services, demarches, articles, projets, documents, events] = await Promise.all([
      prisma.service.findMany({ where: { active: true } }),
      prisma.demarche.findMany({ where: { active: true } }),
      prisma.article.findMany({ include: { category: true } }),
      prisma.projet.findMany(),
      prisma.documentItem.findMany(),
      prisma.eventItem.findMany(),
    ]);

    services
      .filter((s) => inQuery(s.name) || inQuery(s.description))
      .forEach((s) => data.push({ title: s.name, type: "Service", href: `/services/${s.slug}` }));

    demarches
      .filter((d) => inQuery(d.title) || inQuery(d.summary) || splitLines(d.requiredDocuments).some(inQuery))
      .forEach((d) => data.push({ title: d.title, type: "Démarche", href: `/demarches/${d.slug}` }));

    articles
      .filter((a) => inQuery(a.title) || inQuery(a.excerpt ?? "") || inQuery(a.category?.name ?? ""))
      .forEach((a) => data.push({ title: a.title, type: "Actualité", href: `/actualites/${a.slug}` }));

    projets
      .filter((p) => inQuery(p.title) || inQuery(p.description) || inQuery(toStatusAccented(p.status)))
      .forEach((p) => data.push({ title: p.title, type: "Projet", href: `/projets/${p.slug}` }));

    documents
      .filter((d) => inQuery(d.title) || inQuery(d.category))
      .forEach((d) => data.push({ title: d.title, type: "Document", href: "/transparence/documents" }));

    events
      .filter((e) => inQuery(e.title) || inQuery(e.location))
      .forEach((e) => data.push({ title: e.title, type: "Événement", href: "/agenda" }));

    return NextResponse.json({ ok: true, query, data }, { headers: { "Cache-Control": "public, max-age=300" } });
  } catch {
    return NextResponse.json({ ok: false, error: "Service temporairement indisponible" }, { status: 503 });
  }
}