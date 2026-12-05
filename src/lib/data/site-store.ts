import { unstable_cache, revalidateTag, revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_SITE_CONFIG,
  type SiteConfig,
} from "@/lib/data/site-config";
import {
  articleToBusiness,
  eventToBusiness,
  projetToBusiness,
  documentToBusiness,
  serviceToBusiness,
  demarcheToBusiness,
  toStatusToken,
  joinLines,
  toJsonArray,
  toJsonObjects,
  type BudgetLine,
} from "@/lib/content-mapper";

export const CONTENT_KEYS = [
  "articles",
  "events",
  "projets",
  "documents",
  "services",
  "demarches",
  "budget",
  "quartiers",
  "conseillers",
  "anciens_maires",
  "promos",
  "alertes",
  "commissions",
  "settings",
] as const;

export type ContentKey = (typeof CONTENT_KEYS)[number];

export function isContentKey(key: string): key is ContentKey {
  return (CONTENT_KEYS as readonly string[]).includes(key);
}

function parseData<T>(raw: string | null | undefined): T | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as T;
    if (parsed !== null) return parsed;
  } catch {}
  return null;
}

function rowToIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

// ---------------------------------------------------------
// LECTURE (le source de vérité est la base relationnelle)
// ---------------------------------------------------------
async function readArticles() {
  const rows = await prisma.article.findMany({
    orderBy: { date: "desc" },
    include: { category: true },
  });
  return rows.map(articleToBusiness);
}

async function readEvents() {
  const rows = await prisma.eventItem.findMany({ orderBy: { date: "asc" } });
  return rows.map(eventToBusiness);
}

async function readProjets() {
  const rows = await prisma.projet.findMany({ orderBy: { updatedAt: "desc" } });
  return rows.map(projetToBusiness);
}

async function readDocuments() {
  const rows = await prisma.documentItem.findMany({
    orderBy: [{ category: "asc" }, { year: "desc" }],
  });
  return rows.map(documentToBusiness);
}

async function readServices() {
  const rows = await prisma.service.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  });
  return rows.map(serviceToBusiness);
}

async function readDemarches() {
  const rows = await prisma.demarche.findMany({
    where: { active: true },
    orderBy: { title: "asc" },
  });
  return rows.map(demarcheToBusiness);
}

async function readBudgets(): Promise<BudgetLine[]> {
  const rows = await prisma.budgetItem.findMany({
    orderBy: [{ year: "desc" }, { section: "asc" }, { direction: "asc" }, { sortOrder: "asc" }],
  });
  return rows.map((r) => ({
    id: r.id,
    year: r.year,
    section: r.section as BudgetLine["section"],
    direction: r.direction as BudgetLine["direction"],
    line: r.line,
    prevu: r.prevu,
    realise: r.realise,
    sortOrder: r.sortOrder,
  }));
}

// ---------- Lecture cacheée (limite les allers-retours base de données) ----------
const getCachedArticles = unstable_cache(
  async () => readArticles(),
  ["malika-articles"],
  { revalidate: 60, tags: ["content:articles", "content:all"] }
);
const getCachedEvents = unstable_cache(
  async () => readEvents(),
  ["malika-events"],
  { revalidate: 60, tags: ["content:events", "content:all"] }
);
const getCachedProjets = unstable_cache(
  async () => readProjets(),
  ["malika-projets"],
  { revalidate: 60, tags: ["content:projets", "content:all"] }
);
const getCachedDocuments = unstable_cache(
  async () => readDocuments(),
  ["malika-documents"],
  { revalidate: 60, tags: ["content:documents", "content:all"] }
);
const getCachedServices = unstable_cache(
  async () => readServices(),
  ["malika-services"],
  { revalidate: 300, tags: ["content:services", "content:all"] }
);
const getCachedDemarches = unstable_cache(
  async () => readDemarches(),
  ["malika-demarches"],
  { revalidate: 300, tags: ["content:demarches", "content:all"] }
);
const getCachedBudgets = unstable_cache(
  async () => readBudgets(),
  ["malika-budgets"],
  { revalidate: 300, tags: ["content:budget", "content:all"] }
);

const getCachedSiteData = unstable_cache(
  async (key: string) => {
    const row = await prisma.siteData.findUnique({ where: { key } });
    return row?.data ?? null;
  },
  ["malika-site-data"],
  { revalidate: 60, tags: ["content:site-data", "content:all"] }
);

export async function getCollection<T>(key: ContentKey, fallback: T): Promise<T> {
  try {
    switch (key) {
      case "articles":
        return (await getCachedArticles()) as unknown as T;
      case "events":
        return (await getCachedEvents()) as unknown as T;
      case "projets":
        return (await getCachedProjets()) as unknown as T;
      case "documents":
        return (await getCachedDocuments()) as unknown as T;
      case "services":
        return (await getCachedServices()) as unknown as T;
      case "demarches":
        return (await getCachedDemarches()) as unknown as T;
      case "budget":
        return (await getCachedBudgets()) as unknown as T;
      case "quartiers":
      case "anciens_maires":
      case "promos":
      case "alertes":
      case "conseillers": {
        const raw = await getCachedSiteData(key);
        const parsed = parseData(raw);
        if (Array.isArray(parsed)) return parsed as unknown as T;
        return fallback;
      }
      case "commissions": {
        const raw = await getCachedSiteData(key);
        const parsed = parseData(raw);
        if (Array.isArray(parsed)) return parsed as unknown as T;
        return fallback;
      }
      case "settings": {
        const raw = await getCachedSiteData("settings");
        const parsed = parseData<SiteConfig>(raw);
        if (parsed) return parsed as unknown as T;
        return fallback;
      }
    }
  } catch {
    // Base indisponible : repli sur les valeurs par défaut (contenu statique).
  }
  return fallback;
}

// ---------------------------------------------------------
// ÉCRITURE (reprend les formes métier de l'administration)
// ---------------------------------------------------------
async function writeArticles(items: unknown[]) {
  const list = items as {
    slug?: string;
    title?: string;
    excerpt?: string;
    content?: string;
    category?: string;
    image?: string;
    date?: string;
    author?: string;
    featured?: boolean;
    tags?: string[];
  }[];

  const slugs: string[] = [];
  for (const a of list) {
    const slug = String(a.slug ?? "").trim();
    const title = String(a.title ?? "").trim();
    if (!slug || !title) continue;
    slugs.push(slug);

    const categoryName = String(a.category ?? "Commune").trim() || "Commune";
    const category = await prisma.category.upsert({
      where: { slug: categoryName.toLowerCase() },
      update: { name: categoryName },
      create: { name: categoryName, slug: categoryName.toLowerCase() },
    });

    const date = a.date ? new Date(`${String(a.date).slice(0, 10)}T00:00:00`) : new Date();
    const data = {
      title,
      excerpt: a.excerpt ?? null,
      content: a.content ?? "",
      image: a.image || null,
      author: a.author || null,
      tags: toJsonArray(a.tags),
      categoryId: category.id,
      featured: a.featured === true,
      date,
    };
    await prisma.article.upsert({ where: { slug }, update: data, create: { ...data, slug } });
  }

  // Liste source de vérité : suppression des articles non présents.
  const removed = await prisma.article.findMany({ where: { slug: { notIn: slugs } }, select: { id: true } });
  if (removed.length) {
    await prisma.article.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
  }
}

async function writeEvents(items: unknown[]) {
  const list = items as {
    id?: string;
    title?: string;
    type?: string;
    date?: string;
    time?: string;
    location?: string;
    description?: string;
    image?: string;
  }[];

  const ids: string[] = [];
  for (const e of list) {
    const title = String(e.title ?? "").trim();
    if (!title) continue;

    const date = e.date ? new Date(`${String(e.date).slice(0, 10)}T00:00:00`) : new Date();
    const data = {
      title,
      type: String(e.type ?? "Événement"),
      date,
      time: e.time || null,
      location: String(e.location ?? ""),
      description: e.description ?? null,
      image: e.image || null,
    };

    if (e.id) {
      ids.push(e.id);
      await prisma.eventItem.upsert({ where: { id: e.id }, update: data, create: { ...data, id: e.id } });
    } else {
      const created = await prisma.eventItem.create({ data });
      ids.push(created.id);
    }
  }

  const removed = await prisma.eventItem.findMany({ where: { id: { notIn: ids } }, select: { id: true } });
  if (removed.length) {
    await prisma.eventItem.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
  }
}

async function writeProjets(items: unknown[]) {
  const list = items as {
    slug?: string;
    title?: string;
    status?: string;
    progress?: number;
    category?: string;
    location?: string;
    budget?: string;
    description?: string;
    timeline?: string;
    partners?: string[];
    supervisor?: string;
    image?: string;
  }[];

  const slugs: string[] = [];
  for (const p of list) {
    const slug = String(p.slug ?? "").trim();
    const title = String(p.title ?? "").trim();
    if (!slug || !title) continue;
    slugs.push(slug);

    const data = {
      title,
      description: p.description ?? "",
      status: toStatusToken(String(p.status ?? "PLANIFIÉ")),
      progress: Math.max(0, Math.min(100, Number(p.progress) || 0)),
      category: p.category || null,
      location: p.location || null,
      budget: p.budget || null,
      timeline: p.timeline || null,
      partners: joinLines(p.partners),
      supervisor: p.supervisor || null,
      image: p.image || null,
    };
    await prisma.projet.upsert({ where: { slug }, update: data, create: { ...data, slug } });
  }

  const removed = await prisma.projet.findMany({ where: { slug: { notIn: slugs } }, select: { id: true } });
  if (removed.length) {
    await prisma.projet.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
  }
}

async function writeDocuments(items: unknown[]) {
  const list = items as {
    id?: string;
    title?: string;
    category?: string;
    year?: string;
    date?: string;
    description?: string;
    size?: number;
    fileSize?: string;
    format?: string;
    downloadUrl?: string;
  }[];

  const ids: string[] = [];
  for (const d of list) {
    const title = String(d.title ?? "").trim();
    if (!title) continue;

    const date = d.date
      ? new Date(`${String(d.date).slice(0, 10)}T00:00:00`)
      : d.year
        ? new Date(`${String(d.year)}-01-01T00:00:00`)
        : new Date();
    const data = {
      title,
      category: String(d.category ?? "Documents officiels"),
      year: String(d.year ?? new Date().getFullYear()),
      date,
      description: d.description ?? null,
      size: Number.isFinite(Number(d.size)) ? Number(d.size) : null,
      fileSize: d.fileSize || null,
      format: String(d.format ?? "PDF"),
      downloadUrl: d.downloadUrl || null,
    };

    if (d.id) {
      ids.push(d.id);
      await prisma.documentItem.upsert({ where: { id: d.id }, update: data, create: { ...data, id: d.id } });
    } else {
      const created = await prisma.documentItem.create({ data });
      ids.push(created.id);
    }
  }

  const removed = await prisma.documentItem.findMany({ where: { id: { notIn: ids } }, select: { id: true } });
  if (removed.length) {
    await prisma.documentItem.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
  }
}

async function writeServices(items: unknown[]) {
  const list = items as {
    id?: string;
    name?: string;
    description?: string;
    audience?: string;
    requiredDocuments?: string[];
    cost?: string;
    timeline?: string;
    location?: string;
    hours?: string;
    contactDepartment?: string;
    faq?: { q: string; a: string }[];
  }[];

  const slugs: string[] = [];
  for (const s of list) {
    const slug = String(s.id ?? "").trim();
    const name = String(s.name ?? "").trim();
    if (!slug || !name) continue;
    slugs.push(slug);

    const data = {
      name,
      description: s.description ?? "",
      audience: s.audience || null,
      requiredDocuments: joinLines(s.requiredDocuments),
      cost: s.cost || null,
      timeline: s.timeline || null,
      location: s.location || null,
      hours: s.hours || null,
      department: s.contactDepartment || null,
      faq: toJsonObjects(s.faq),
    };
    await prisma.service.upsert({ where: { slug }, update: data, create: { ...data, slug } });
  }

  const removed = await prisma.service.findMany({ where: { slug: { notIn: slugs } }, select: { id: true } });
  if (removed.length) {
    await prisma.service.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
  }
}

async function writeDemarches(items: unknown[]) {
  const list = items as {
    slug?: string;
    title?: string;
    summary?: string;
    steps?: string[];
    requiredDocuments?: string[];
    cost?: string;
    timeline?: string;
    serviceId?: string;
    phone?: string;
    email?: string;
    department?: string;
    location?: string;
  }[];

  const slugs: string[] = [];
  for (const d of list) {
    const slug = String(d.slug ?? "").trim();
    const title = String(d.title ?? "").trim();
    if (!slug || !title) continue;
    slugs.push(slug);

    const data = {
      title,
      summary: d.summary ?? "",
      steps: toJsonArray(d.steps),
      requiredDocuments: toJsonArray(d.requiredDocuments),
      cost: d.cost || null,
      timeline: d.timeline || null,
      serviceSlug: d.serviceId || null,
      phone: d.phone || null,
      email: d.email || null,
      department: d.department || null,
      location: d.location || null,
    };
    await prisma.demarche.upsert({ where: { slug }, update: data, create: { ...data, slug } });
  }

  const removed = await prisma.demarche.findMany({ where: { slug: { notIn: slugs } }, select: { id: true } });
  if (removed.length) {
    await prisma.demarche.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
  }
}

async function writeBudgets(items: unknown[]) {
  const list = items as BudgetLine[];
  const ids: string[] = [];
  for (const b of list) {
    const year = Math.abs(Number(b.year) || 0);
    const section = b.section === "INVESTISSEMENT" ? "INVESTISSEMENT" : "FONCTIONNEMENT";
    const direction = b.direction === "RECETTES" ? "RECETTES" : "DEPENSES";
    const line = String(b.line ?? "").trim();
    if (!year || !line) continue;

    const data = {
      year,
      section,
      direction,
      line,
      prevu: Math.abs(Math.trunc(Number(b.prevu) || 0)),
      realise: Math.abs(Math.trunc(Number(b.realise) || 0)),
      sortOrder: Number(b.sortOrder) || 0,
    };

    if (b.id) {
      ids.push(b.id);
      await prisma.budgetItem.upsert({ where: { id: b.id }, update: data, create: { ...data, id: b.id } });
    } else {
      const created = await prisma.budgetItem.create({ data });
      ids.push(created.id);
    }
  }

  const removed = await prisma.budgetItem.findMany({ where: { id: { notIn: ids } }, select: { id: true } });
  if (removed.length) {
    await prisma.budgetItem.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
  }
}

async function writeSettings(data: unknown): Promise<void> {
  await prisma.siteData.upsert({
    where: { key: "settings" },
    update: { data: JSON.stringify(data) },
    create: { key: "settings", data: JSON.stringify(data) },
  });
}

export async function writeCollection<T>(key: ContentKey, data: T): Promise<void> {
  try {
    if (key === "settings") {
      await writeSettings(data);
      return;
    }
    const items = Array.isArray(data) ? data : [];
    switch (key) {
      case "articles":
        await writeArticles(items);
        return;
      case "events":
        await writeEvents(items);
        return;
      case "projets":
        await writeProjets(items);
        return;
      case "documents":
        await writeDocuments(items);
        return;
      case "services":
        await writeServices(items);
        return;
      case "demarches":
        await writeDemarches(items);
        return;
      case "budget":
        await writeBudgets(items as BudgetLine[]);
        return;
      case "quartiers":
      case "anciens_maires":
      case "promos":
      case "alertes":
      case "conseillers":
        await prisma.siteData.upsert({
          where: { key },
          update: { data: JSON.stringify(items) },
          create: { key, data: JSON.stringify(items) },
        });
        return;
    }
  } finally {
    const cacheTag =
      key === "settings" ||
      key === "quartiers" ||
      key === "conseillers" ||
      key === "anciens_maires" ||
      key === "promos" ||
      key === "alertes"
        ? "content:site-data"
        : `content:${key}`;
    try {
      revalidateTag(cacheTag);
      revalidateTag("content:all");
      revalidatePath("/", "layout");
    } catch {
      // ignore hors contexte de requête
    }
  }
}

// Date ISO pure (réexpose rowToIsoDate pour les tests)
export { rowToIsoDate };

export async function getSiteConfig(): Promise<SiteConfig> {
  return getCollection<SiteConfig>("settings", DEFAULT_SITE_CONFIG);
}

export async function saveSiteConfig(cfg: SiteConfig): Promise<void> {
  await writeCollection<SiteConfig>("settings", cfg);
}

// ---------- Lecture côté public avec cache (ISR) ----------
export const getCachedSiteConfig = unstable_cache(
  async () => getSiteConfig(),
  ["malika-site-config"],
  { revalidate: 60 }
);