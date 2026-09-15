import { test } from "node:test";
import assert from "node:assert/strict";

import {
  toStatusToken,
  toStatusAccented,
  joinLines,
  splitLines,
  toJsonArray,
  parseJsonArray,
  toJsonObjects,
  parseJsonObjects,
  articleToBusiness,
  documentToBusiness,
  projetToBusiness,
} from "../src/lib/content-mapper";

test("statuts : conversion accentué <> jeton", () => {
  assert.equal(toStatusToken("PLANIFIÉ"), "PLANIFIE");
  assert.equal(toStatusToken("ACHEVÉ"), "ACHEVE");
  assert.equal(toStatusToken("EN COURS"), "EN COURS");
  assert.equal(toStatusAccented("PLANIFIE"), "PLANIFIÉ");
  assert.equal(toStatusAccented("ACHEVE"), "ACHEVÉ");
  assert.equal(toStatusAccented("EN COURS"), "EN COURS");
  // Valeurs inconnues : transmises telles quelles
  assert.equal(toStatusToken("BROUILLON"), "BROUILLON");
  assert.equal(toStatusAccented("BROUILLON"), "BROUILLON");
});

test("joinLines / splitLines : tableaux et chaînes multi-lignes", () => {
  assert.equal(joinLines(["une", "deux"]), "une\ndeux");
  assert.equal(joinLines("  une\ndeux  "), "une\ndeux");
  assert.equal(joinLines([]), null);
  assert.equal(joinLines(undefined), null);
  assert.deepEqual(splitLines("une\ndeux\n\n"), ["une", "deux"]);
  assert.deepEqual(splitLines(null), []);
});

test("toJsonArray / parseJsonArray : sérialisation et désérialisation", () => {
  assert.equal(toJsonArray(["a", "b"]), '["a","b"]');
  assert.equal(toJsonArray('["a","b"]'), '["a","b"]'); // déjà du JSON
  assert.equal(toJsonArray("a,b| c"), '["a","b","c"]');
  assert.deepEqual(parseJsonArray('["x","y"]'), ["x", "y"]);
  assert.deepEqual(parseJsonArray("bogus"), []);
  assert.deepEqual(parseJsonArray(null), []);
});

test("toJsonObjects / parseJsonObjects : listes d'objets (ex. FAQ)", () => {
  const faq = [{ q: "Horaires ?", a: "8h-16h" }];
  assert.equal(toJsonObjects(faq), JSON.stringify(faq));
  assert.equal(toJsonObjects(JSON.stringify(faq)), JSON.stringify(faq));
  assert.deepEqual(parseJsonObjects<{ q: string; a: string }>(JSON.stringify(faq)), faq);
  assert.deepEqual(parseJsonObjects("{}"), []);
});

test("articleToBusiness : mapping ligne Prisma -> forme frontend", () => {
  const row = {
    slug: "exemple",
    title: "Titre",
    excerpt: "Résumé",
    content: "<p>Contenu</p>",
    image: "/images/x.jpg",
    author: null,
    tags: '["a"]',
    featured: true,
    date: new Date("2026-09-10T12:00:00Z"),
    category: { name: "Commune" },
  };
  const article = articleToBusiness(row);
  assert.equal(article.slug, "exemple");
  assert.equal(article.author, "Service Communication — Commune de Malika");
  assert.equal(article.date, "2026-09-10");
  assert.equal(article.category, "Commune");
  assert.deepEqual(article.tags, ["a"]);
  assert.equal(article.featured, true);
});

test("projetToBusiness : statut accentué + partenaires multi-lignes", () => {
  const row = {
    id: "p1",
    slug: "projet-a",
    title: "Projet A",
    description: "Desc",
    status: "PLANIFIE",
    progress: 50,
    category: null,
    location: null,
    budget: "12 M FCFA",
    timeline: null,
    partners: "Partenariat\nCommune",
    supervisor: null,
    image: null,
  };
  const projet = projetToBusiness(row);
  assert.equal(projet.status, "PLANIFIÉ");
  assert.deepEqual(projet.partners, ["Partenariat", "Commune"]);
  assert.equal(projet.category, "");
});

test("documentToBusiness : downloadUrl vide -> '#' conservé", () => {
  const row = {
    id: "d1",
    title: "Rapport",
    category: "Rapports",
    year: "2025",
    date: new Date("2025-06-01T08:00:00Z"),
    description: null,
    size: null,
    fileSize: "1,2 Mo",
    format: "PDF",
    downloadUrl: null,
  };
  const doc = documentToBusiness(row);
  assert.equal(doc.title, "Rapport");
  assert.equal(doc.downloadUrl, "#");
  assert.equal(doc.size, 0);
  assert.equal(doc.date, "2025-06-01");
});