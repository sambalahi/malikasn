// =====================================================
// CONTENT MAPPER — COMMUNE DE MALIKA
// -----------------------------------------------------
// Fonctions pures de conversion entre les formes métier
// utilisées par le frontend (cartes, pages, admin) et les
// lignes relationnelles stockées en base de données.
// Ce module ne touche PAS à la base : il est testable
// unitairement et partagé par le store et les API.
// =====================================================

import type { Article } from "@/lib/data/articles";
import type { EventItem } from "@/lib/data/events";
import type { Projet } from "@/lib/data/projets";
import type { DocumentItem } from "@/lib/data/documents";
import type { ServiceCat } from "@/lib/data/services";
import type { Demarche } from "@/lib/data/demarches";

export interface BudgetLine {
  id?: string;
  year: number;
  section: "FONCTIONNEMENT" | "INVESTISSEMENT";
  direction: "RECETTES" | "DEPENSES";
  line: string;
  prevu: number;
  realise: number;
  sortOrder?: number;
}

type IsoDateString = string;

function toIsoString(d: Date): IsoDateString {
  return d.toISOString().slice(0, 10);
}

// ---------------------------------------------------------
// Statut des projets : la base stocke des jetons sans
// accent (contrainte de tri SQL/filtres), le frontend
// affiche les formes accentuées.
// ---------------------------------------------------------
const STATUS_ACCENTED_TO_TOKEN: Record<string, string> = {
  "PLANIFIÉ": "PLANIFIE",
  "EN COURS": "EN COURS",
  "ACHEVÉ": "ACHEVE",
};

const STATUS_TOKEN_TO_ACCENTED: Record<string, string> = {
  PLANIFIE: "PLANIFIÉ",
  "EN COURS": "EN COURS",
  ACHEVE: "ACHEVÉ",
};

export function toStatusToken(status: string): string {
  return STATUS_ACCENTED_TO_TOKEN[status] ?? status;
}

export function toStatusAccented(status: string): string {
  return STATUS_TOKEN_TO_ACCENTED[status] ?? status;
}

// ---------------------------------------------------------
// Arrêts / chaînes
// ---------------------------------------------------------
export function joinLines(values: string[] | string | null | undefined): string | null {
  if (Array.isArray(values)) return values.join("\n") || null;
  if (typeof values === "string") {
    const trimmed = values.trim();
    return trimmed ? trimmed : null;
  }
  return null;
}

export function splitLines(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function toJsonArray(values: string[] | string | null | undefined): string {
  if (Array.isArray(values)) return JSON.stringify(values);
  if (typeof values === "string") {
    try {
      const parsed = JSON.parse(values);
      return Array.isArray(parsed) ? values : JSON.stringify(values.split(/\n|,|\|/).map((s) => s.trim()).filter(Boolean));
    } catch {
      return JSON.stringify(values.split(/\n|,|\|/).map((s) => s.trim()).filter(Boolean));
    }
  }
  return "[]";
}

export function parseJsonArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function toJsonObjects(value: unknown): string {
  if (Array.isArray(value)) return JSON.stringify(value);
  if (typeof value === "string") return value;
  return "[]";
}

export function parseJsonObjects<T = unknown>(raw: string | null | undefined): T[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

// ---------------------------------------------------------
// FLUX : Article <-> Article DB (avec catégorie)
// ---------------------------------------------------------
export interface ArticleRow {
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  image: string | null;
  author: string | null;
  tags: string;
  featured: boolean;
  date: Date;
  category?: { name: string } | null;
}

export function articleToBusiness(row: ArticleRow): Article {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    content: row.content,
    image: row.image ?? "",
    author: row.author ?? "Service Communication — Commune de Malika",
    date: toIsoString(row.date),
    category: row.category?.name ?? "Commune",
    featured: row.featured,
    tags: parseJsonArray(row.tags),
  };
}

// ---------------------------------------------------------
// FLUX : EventItem
// ---------------------------------------------------------
export interface EventRow {
  id: string;
  title: string;
  type: string;
  date: Date;
  time: string | null;
  location: string;
  description: string | null;
  image: string | null;
}

export function eventToBusiness(row: EventRow): EventItem {
  return {
    id: row.id,
    title: row.title,
    type: row.type,
    date: toIsoString(row.date),
    time: row.time ?? "",
    location: row.location,
    description: row.description ?? "",
    image: row.image ?? undefined,
  };
}

// ---------------------------------------------------------
// FLUX : Projet
// ---------------------------------------------------------
export interface ProjetRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  status: string;
  progress: number;
  category: string | null;
  location: string | null;
  budget: string | null;
  timeline: string | null;
  partners: string | null;
  supervisor: string | null;
  image: string | null;
}

export function projetToBusiness(row: ProjetRow): Projet {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    status: toStatusAccented(row.status) as Projet["status"],
    progress: row.progress,
    category: row.category ?? "",
    location: row.location ?? "",
    budget: row.budget ?? "",
    timeline: row.timeline ?? "",
    partners: splitLines(row.partners),
    supervisor: row.supervisor ?? "",
    image: row.image ?? undefined,
  };
}

// ---------------------------------------------------------
// FLUX : DocumentItem
// ---------------------------------------------------------
export interface DocumentRow {
  id: string;
  title: string;
  category: string;
  year: string;
  date: Date;
  description: string | null;
  size: number | null;
  fileSize: string | null;
  format: string;
  downloadUrl: string | null;
}

export function documentToBusiness(row: DocumentRow): DocumentItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    year: row.year,
    date: toIsoString(row.date),
    description: row.description ?? "",
    size: row.size ?? 0,
    fileSize: row.fileSize ?? "",
    format: (row.format as DocumentItem["format"]) || "PDF",
    downloadUrl: row.downloadUrl ?? "#",
  };
}

// ---------------------------------------------------------
// FLUX : Service
// ---------------------------------------------------------
export interface ServiceRow {
  slug: string;
  name: string;
  description: string;
  audience: string | null;
  requiredDocuments: string | null;
  cost: string | null;
  timeline: string | null;
  location: string | null;
  hours: string | null;
  department: string | null;
  faq: string;
}

export function serviceToBusiness(row: ServiceRow): ServiceCat {
  return {
    id: row.slug,
    name: row.name,
    description: row.description,
    audience: row.audience ?? "",
    requiredDocuments: splitLines(row.requiredDocuments),
    cost: row.cost ?? "",
    timeline: row.timeline ?? "",
    location: row.location ?? "",
    hours: row.hours ?? "",
    faq: parseJsonObjects<{ q: string; a: string }>(row.faq),
    contactDepartment: row.department ?? "",
  };
}

// ---------------------------------------------------------
// FLUX : Demarche
// ---------------------------------------------------------
export interface DemarcheRow {
  slug: string;
  title: string;
  summary: string;
  steps: string;
  requiredDocuments: string;
  cost: string | null;
  timeline: string | null;
  serviceSlug: string | null;
  phone: string | null;
  email: string | null;
  department: string | null;
  location: string | null;
}

export function demarcheToBusiness(row: DemarcheRow): Demarche {
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    steps: parseJsonArray(row.steps),
    requiredDocuments: parseJsonArray(row.requiredDocuments),
    cost: row.cost ?? "",
    timeline: row.timeline ?? "",
    serviceId: row.serviceSlug ?? "",
    phone: row.phone ?? "",
    email: row.email ?? "",
    department: row.department ?? "",
    location: row.location ?? "",
  };
}