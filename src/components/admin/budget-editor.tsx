"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { IconPlus, IconTrash } from "@/components/icons";
import type { BudgetLine } from "@/lib/content-mapper";

// ---------------------------------------------------------------
// Éditeur du budget communal.
// Les chiffres ne sont jamais inventés : ils sont saisis par la
// municipalité. Tant que le budget est vide, la page publique
// présente la structure du budget communal.
// ---------------------------------------------------------------

const SECTIONS: BudgetLine["section"][] = ["FONCTIONNEMENT", "INVESTISSEMENT"];
const DIRECTIONS: BudgetLine["direction"][] = ["RECETTES", "DEPENSES"];
const SECTION_LABELS: Record<string, string> = { FONCTIONNEMENT: "Fonctionnement", INVESTISSEMENT: "Investissement" };
const DIRECTION_LABELS: Record<string, string> = { RECETTES: "Recettes", DEPENSES: "Dépenses" };

function fmtFCFA(n: number): string {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(n || 0) + " FCFA";
}

export function BudgetEditor() {
  const [rows, setRows] = useState<BudgetLine[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/site-data?key=budget");
        const js = (await res.json()) as { ok?: boolean; data?: BudgetLine[] };
        if (!cancelled && Array.isArray(js?.data)) setRows(js.data);
      } catch {
        if (!cancelled) setRows([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const years = useMemo(
    () => [...new Set((rows ?? []).map((r) => r.year))].sort((a, b) => b - a),
    [rows],
  );
  const defaultYear = years[0] ?? new Date().getFullYear();

  const addRow = useCallback(() => {
    setRows((prev) => [
      ...(prev ?? []),
      {
        year: defaultYear,
        section: "FONCTIONNEMENT",
        direction: "RECETTES",
        line: "",
        prevu: 0,
        realise: 0,
        sortOrder: (prev ?? []).length,
      },
    ]);
    setStatus("idle");
  }, [defaultYear]);

  const patchRow = useCallback((index: number, patch: Partial<BudgetLine>) => {
    setRows((prev) => {
      if (!prev) return prev;
      const next = [...prev];
      next[index] = { ...next[index], ...patch };
      return next;
    });
    setStatus("idle");
  }, []);

  const removeRow = useCallback((index: number) => {
    setRows((prev) => (prev ?? []).filter((_, i) => i !== index));
    setStatus("idle");
  }, []);

  const save = useCallback(async () => {
    if (!rows) return;
    const clean = rows
      .map((r, i) => ({ ...r, sortOrder: i }))
      .filter((r) => String(r.line ?? "").trim() !== "");
    setSaving(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/site-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "budget", data: clean }),
      });
      const js = (await res.json()) as { ok?: boolean; error?: string };
      if (res.ok && js?.ok) {
        setRows(clean);
        setStatus("saved");
        setMessage(
          clean.length === 0
            ? "Budget vidé : la page publique présente la structure du budget communal."
            : "Budget publié sur la page publique.",
        );
      } else {
        setStatus("error");
        setMessage(js?.error ?? "Échec de la publication.");
      }
    } catch {
      setStatus("error");
      setMessage("Erreur réseau : la publication a échoué.");
    } finally {
      setSaving(false);
    }
  }, [rows]);

  if (rows === null) {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  const linesCount = rows.filter((r) => String(r.line ?? "").trim() !== "").length;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">
            {rows.length} lignes dont {linesCount} renseignées · {years.length} année
            {years.length > 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={addRow}>
          <IconPlus className="h-4 w-4" /> Ajouter une ligne
        </Button>
      </div>

      {status === "saved" && <Alert variant="success" className="mt-4">{message}</Alert>}
      {status === "error" && <Alert variant="error" className="mt-4">{message}</Alert>}

      {rows.length === 0 ? (
        <Alert variant="info" className="mt-6">
          Le budget est vide : la page publique présente la structure du budget communal. Aucun
          chiffre n&apos;est inventé — saisissez les lignes validées par le Conseil municipal.
        </Alert>
      ) : (
        <div className="mt-6 space-y-6">
          {years.map((year) => (
            <div key={year} className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-3">
                <h3 className="font-extrabold text-slate-900">Année {year}</h3>
                <span className="text-xs text-slate-400">
                  Total prévu :{" "}
                  <span className="font-bold text-slate-700">
                    {fmtFCFA(
                      rows.filter((r) => r.year === year).reduce((a, r) => a + (r.prevu || 0), 0),
                    )}
                  </span>
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-left text-xs font-bold uppercase tracking-wide text-slate-400">
                      <th className="px-4 py-3 w-24">Année</th>
                      <th className="px-4 py-3 w-40">Section</th>
                      <th className="px-4 py-3 w-40">Volet</th>
                      <th className="px-4 py-3">Ligne</th>
                      <th className="px-4 py-3 w-40 text-right">Prévu (FCFA)</th>
                      <th className="px-4 py-3 w-40 text-right">Réalisé (FCFA)</th>
                      <th className="px-4 py-3 w-14" />
                    </tr>
                  </thead>
                  <tbody>
                    {rows
                      .map((r, i) => ({ r, i }))
                      .filter(({ r }) => r.year === year)
                      .map(({ r, i }) => (
                        <tr key={r.id ?? i} className="border-b border-slate-50 last:border-0">
                          <td className="px-4 py-2.5">
                            <input
                              type="number"
                              min={2000}
                              max={2100}
                              value={r.year}
                              onChange={(e) => patchRow(i, { year: Number(e.target.value) })}
                              className="w-full rounded-lg border border-slate-200 bg-surface px-2 py-1.5 text-sm outline-none focus:border-primary"
                            />
                          </td>
                          <td className="px-4 py-2.5">
                            <select
                              value={r.section}
                              onChange={(e) => patchRow(i, { section: e.target.value as BudgetLine["section"] })}
                              className="w-full rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-primary"
                            >
                              {SECTIONS.map((s) => (
                                <option key={s} value={s}>{SECTION_LABELS[s]}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-2.5">
                            <select
                              value={r.direction}
                              onChange={(e) => patchRow(i, { direction: e.target.value as BudgetLine["direction"] })}
                              className="w-full rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-primary"
                            >
                              {DIRECTIONS.map((d) => (
                                <option key={d} value={d}>{DIRECTION_LABELS[d]}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-2.5">
                            <input
                              value={r.line}
                              onChange={(e) => patchRow(i, { line: e.target.value })}
                              placeholder="ex. Règlement budget primitif 2026"
                              className="w-full rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-primary"
                            />
                          </td>
                          <td className="px-4 py-2.5">
                            <input
                              type="number"
                              min={0}
                              value={r.prevu || 0}
                              onChange={(e) => patchRow(i, { prevu: Number(e.target.value) })}
                              className="w-full rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-right text-sm outline-none focus:border-primary"
                            />
                          </td>
                          <td className="px-4 py-2.5">
                            <input
                              type="number"
                              min={0}
                              value={r.realise || 0}
                              onChange={(e) => patchRow(i, { realise: Number(e.target.value) })}
                              className="w-full rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-right text-sm outline-none focus:border-primary"
                            />
                          </td>
                          <td className="px-4 py-2.5 text-right">
                            <button
                              onClick={() => removeRow(i)}
                              aria-label={`Supprimer ${r.line || "la ligne"}`}
                              className="rounded-lg p-2 text-red-400 transition-colors hover:bg-red-50 hover:text-red-600"
                            >
                              <IconTrash className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
                <span>
                  Le réalisé peut rester à 0 tant que la situation d&apos;exécution n&apos;est pas
                  arrêtée. Ajoutez une ligne puis ajustez son année pour ouvrir un nouvel exercice.
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-end gap-3">
        <Button variant="secondary" onClick={() => setRows([])}>
          Vider le budget
        </Button>
        <Button onClick={save} disabled={saving} size="lg">
          {saving ? "Publication…" : "Publier le budget"}
        </Button>
      </div>
    </div>
  );
}