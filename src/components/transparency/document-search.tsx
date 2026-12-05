"use client";

import React, { useMemo, useState } from "react";
import { documents, documentCategories } from "@/lib/data/documents";
import { DocumentCard } from "@/components/widgets/document-card";
import { Input, Select } from "@/components/ui/form";
import { IconSearch, IconShield } from "@/components/icons";
import { Alert } from "@/components/ui/alert";
import { EmptyState } from "@/components/ui/empty-state";

const yearOptions = Array.from(new Set(documents.map((d) => d.year)))
  .sort((a, b) => b.localeCompare(a))
  .map((y) => ({ value: y, label: y }));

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
      const inQ = !q || d.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q);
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
            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-4"
          icon={<IconSearch className="h-6 w-6" />}
          title="Aucun document trouvé"
          description="Aucun document ne correspond à votre recherche. Modifiez vos filtres ou explorez l'ensemble du fonds documentaire."
        />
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