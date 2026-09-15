"use client";

import React, { useMemo, useState } from "react";
import { documents, documentCategories } from "@/lib/data/documents";
import { DocumentCard } from "@/components/widgets/document-card";
import { Input, Select } from "@/components/ui/form";
import { IconSearch, IconShield } from "@/components/icons";
import { Alert } from "@/components/ui/alert";

const yearOptions = ["2026", "2025", "2024"].map((y) => ({ value: y, label: y }));

export function DocumentSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [year, setYear] = useState("");

  const filtered = useMemo(() => {
    const q = query
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    return documents.filter((d) => {
      const inQ = !q || d.title.toLowerCase().replace(/[\u0300-\u036f]/g, "").includes(q);
      const inCat = !category || d.category === category;
      const inYear = !year || d.year === year;
      return inQ && inCat && inYear;
    });
  }, [query, category, year]);

  return (
    <div>
      <div className="card p-6">
        <div className="grid gap-4 md:grid-cols-[1fr_200px_160px]">
          <Input
            label="Rechercher un document"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Titre, référence, mot-clé…"
          />
          <Select
            label="Type de document"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Tous les types"
            options={documentCategories.map((c) => ({ value: c, label: c }))}
          />
          <Select
            label="Année"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="Toutes"
            options={yearOptions}
          />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          <span className="font-bold text-slate-800">{filtered.length}</span> document
          {filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
        </p>
        {(category || year || query) && (
          <button
            onClick={() => {
              setQuery("");
              setCategory("");
              setYear("");
            }}
            className="text-sm font-semibold text-primary hover:text-primary-700"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-14 text-center">
          <IconSearch className="h-8 w-8 text-slate-300" />
          <p className="text-slate-500">
            Aucun document ne correspond à votre recherche.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <DocumentCard key={d.id} doc={d} />
          ))}
        </div>
      )}

      <Alert variant="info" className="mt-10">
        Les actes officiels (délibérations, arrêtés, budgets) sont publiés par la municipalité
        avec leur version PDF certifiée.
      </Alert>
    </div>
  );
}