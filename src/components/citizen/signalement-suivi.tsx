"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { IconAlertTriangle, IconSearch } from "@/components/icons";

interface TrackedSignal {
  trackingCode: string;
  category: string;
  location: string;
  status: string;
  statusLabel: string;
  createdAt: string;
  history: { label: string; date: string; done: boolean }[];
}

const statusConfig: Record<
  string,
  { label: string; tone: "gray" | "blue" | "amber" | "green" }
> = {
  RECU: { label: "Reçu", tone: "blue" },
  EN_COURS_ANALYSE: { label: "En cours d'analyse", tone: "amber" },
  TRANSMIS_SERVICE: { label: "Transmis au service", tone: "blue" },
  EN_INTERVENTION: { label: "En intervention", tone: "amber" },
  RESOLU: { label: "Résolu", tone: "green" },
};

const SIGNAL_STEPS = [
  { key: "RECU", label: "Signalement reçu" },
  { key: "EN_COURS_ANALYSE", label: "En cours d'analyse" },
  { key: "TRANSMIS_SERVICE", label: "Transmis au service technique" },
  { key: "EN_INTERVENTION", label: "En intervention" },
  { key: "RESOLU", label: "Résolu" },
];

function parseSignalDate(createdAt: string) {
  const d = /T/.test(createdAt) ? new Date(createdAt) : new Date(createdAt + "T00:00:00");
  return isNaN(d.getTime()) ? createdAt.slice(0, 10) : d.toLocaleDateString("fr-FR");
}

function buildHistory(status: string, createdAt: string) {
  const current = SIGNAL_STEPS.findIndex((s) => s.key === status);
  const idx = current === -1 ? 0 : current;
  const d = /T/.test(createdAt) ? new Date(createdAt) : new Date(createdAt + "T00:00:00");
  return SIGNAL_STEPS.map((s, i) => ({
    label: s.label,
    date:
      i <= idx
        ? i === idx && idx < SIGNAL_STEPS.length - 1
          ? "En cours"
          : d.toLocaleDateString("fr-FR")
        : "À venir",
    done: i <= idx,
  }));
}

function findLocalSignal(q: string): TrackedSignal | null {
  try {
    const list = JSON.parse(localStorage.getItem("malika-signalements") ?? "[]") as {
      trackingCode: string;
      category: string;
      location?: string;
      status?: string;
      createdAt: string;
    }[];
    const rec = list.find((s) => s.trackingCode.toLowerCase() === q);
    if (!rec) return null;
    const status = rec.status ?? "RECU";
    const st = statusConfig[status] ?? { label: status, tone: "blue" as const };
    return {
      trackingCode: rec.trackingCode,
      category: rec.category,
      location: rec.location ?? "Non précisée",
      status,
      statusLabel: st.label,
      createdAt: rec.createdAt.slice(0, 10),
      history: buildHistory(status, rec.createdAt.slice(0, 10)),
    };
  } catch {
    return null;
  }
}

export function SignalementSuivi() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<TrackedSignal | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const search = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    setNotFound(false);
    setResult(null);
    const q = code.trim().toLowerCase();
    setLoading(true);
    try {
      const res = await fetch(`/api/signalements?code=${encodeURIComponent(code.trim())}`);
      if (res.ok) {
        const body = (await res.json()) as { ok?: boolean; data?: unknown[] };
        const rows = body.data ?? [];
        const row = rows[0] as
          | { trackingCode: string; category: string; location: string; status: string; createdAt: string }
          | undefined;
        if (row) {
          const st = statusConfig[row.status] ?? { label: row.status, tone: "blue" as const };
          setResult({
            trackingCode: row.trackingCode,
            category: row.category,
            location: row.location ?? "Non précisée",
            status: row.status,
            statusLabel: st.label,
            createdAt: row.createdAt,
            history: buildHistory(row.status, row.createdAt),
          });
        } else {
          const local = findLocalSignal(q);
          if (local) setResult(local);
          else setNotFound(true);
        }
      } else {
        const local = findLocalSignal(q);
        if (local) setResult(local);
        else setNotFound(true);
      }
    } catch {
      const local = findLocalSignal(q);
      if (local) setResult(local);
      else setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const tone = (status: string) =>
    statusConfig[status]?.tone ?? (status === "RESOLU" ? "green" : "blue");

  return (
    <div className="mx-auto max-w-3xl">
      <form onSubmit={search} className="card p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
          <IconAlertTriangle className="h-5 w-5 text-accent" />
          Suivre mon signalement
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Saisissez le numéro de signalement reçu lors de votre déclaration.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Input
            label="Numéro de signalement"
            required
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Ex : SIG-2026-001A"
            className="uppercase"
          />
          <Button type="submit" disabled={loading} className="sm:self-end">
            <IconSearch className="h-4 w-4" />
            {loading ? "Recherche…" : "Rechercher"}
          </Button>
        </div>
      </form>

      {searched && notFound && (
        <Alert variant="warning" title="Signalement introuvable">
          Aucun signalement ne correspond à ce numéro. Vérifiez la saisie ou contactez la mairie.
        </Alert>
      )}

      {result && (
        <div className="card mt-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <p className="text-sm text-slate-500">Signalement</p>
              <p className="text-lg font-extrabold tracking-wide text-slate-900">{result.trackingCode}</p>
            </div>
            <Badge tone={tone(result.status)}>{result.statusLabel}</Badge>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Catégorie</p>
              <p className="mt-1 font-semibold text-slate-800">{result.category}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Localisation</p>
              <p className="mt-1 font-semibold text-slate-800">{result.location}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Déclaré le</p>
              <p className="mt-1 font-semibold text-slate-800">
                {parseSignalDate(result.createdAt)}
              </p>
            </div>
          </div>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500">
            Avancement
          </h3>
          <ol className="mt-4 space-y-0">
            {result.history.map((h, i) => (
              <li key={i} className="relative flex gap-4 pb-5 last:pb-0">
                {i < result.history.length - 1 && (
                  <span className={`absolute left-[15px] top-8 h-full w-px ${h.done ? "bg-emerald-300" : "bg-slate-200"}`} />
                )}
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    h.done ? "bg-emerald-100 text-emerald-700" : "border-2 border-slate-200 text-slate-400"
                  }`}
                >
                  {h.done ? "✓" : i + 1}
                </span>
                <div className="pt-1">
                  <p className={`font-semibold ${h.done ? "text-slate-800" : "text-slate-400"}`}>{h.label}</p>
                  <p className="text-xs text-slate-400">{h.date}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}