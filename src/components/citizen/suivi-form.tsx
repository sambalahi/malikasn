"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { IconSearch } from "@/components/icons";

export interface TrackedRequest {
  trackingCode: string;
  serviceName: string;
  fullName: string;
  status: string;
  statusLabel: string;
  createdAt: string;
  history: { label: string; date: string; done: boolean }[];
}

const statusConfig: Record<
  string,
  { label: string; tone: "gray" | "blue" | "amber" | "green" | "red" }
> = {
  RECU: { label: "Reçue", tone: "blue" },
  EN_COURS: { label: "En cours", tone: "amber" },
  A_COMPLETER: { label: "À compléter", tone: "gray" },
  VALIDEE: { label: "Validée", tone: "green" },
  REJETEE: { label: "Rejetée", tone: "red" },
  TERMINEE: { label: "Terminée", tone: "green" },
};

function getStatus(status: string) {
  return statusConfig[status] ?? { label: status, tone: "gray" as const };
}

function parseDate(createdAt: string) {
  const d = /T/.test(createdAt) ? new Date(createdAt) : new Date(createdAt + "T00:00:00");
  return isNaN(d.getTime()) ? createdAt.slice(0, 10) : d.toLocaleDateString("fr-FR");
}

function findLocalRequest(q: string): TrackedRequest | null {
  try {
    const list = JSON.parse(localStorage.getItem("malika-demarches") ?? "[]") as {
      trackingCode: string;
      serviceName: string;
      fullName: string;
      status?: string;
      createdAt: string;
    }[];
    const rec = list.find((r) => r.trackingCode.toLowerCase() === q);
    if (!rec) return null;
    const status = rec.status ?? "RECU";
    const st = getStatus(status);
    return {
      trackingCode: rec.trackingCode,
      serviceName: rec.serviceName,
      fullName: rec.fullName,
      status,
      statusLabel: st.label,
      createdAt: rec.createdAt.slice(0, 10),
      history: [
        { label: "Demande reçue", date: parseDate(rec.createdAt), done: true },
        { label: st.label, date: "En cours", done: false },
        { label: "Suite donnée par les services", date: "En attente", done: false },
      ],
    };
  } catch {
    return null;
  }
}

export function SuiviForm() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<TrackedRequest | null>(null);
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
      const res = await fetch(`/api/demandes?code=${encodeURIComponent(code.trim())}`);
      if (res.ok) {
        const body = (await res.json()) as { ok?: boolean; data?: unknown[] };
        const rows = body.data ?? [];
        const row = rows[0] as
          | { trackingCode: string; serviceName: string; fullName: string; status: string; createdAt: string }
          | undefined;
        if (row) {
          const st = getStatus(row.status);
          setResult({
            trackingCode: row.trackingCode,
            serviceName: row.serviceName,
            fullName: row.fullName,
            status: row.status,
            statusLabel: st.label,
            createdAt: row.createdAt,
            history: [
              { label: "Demande reçue", date: parseDate(row.createdAt), done: true },
              { label: st.label, date: "En cours", done: false },
              { label: "Suite donnée par les services", date: "En attente", done: false },
            ],
          });
        } else {
          const local = findLocalRequest(q);
          if (local) setResult(local);
          else setNotFound(true);
        }
      } else {
        const local = findLocalRequest(q);
        if (local) setResult(local);
        else setNotFound(true);
      }
    } catch {
      const local = findLocalRequest(q);
      if (local) setResult(local);
      else setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <form onSubmit={search} className="card p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-slate-900">Suivre ma demande</h2>
        <p className="mt-1 text-sm text-slate-500">
          Saisissez le numéro de dossier reçu lors du dépôt de votre demande.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Input
            label="Numéro de dossier"
            required
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Ex : MLK-2026-AB12"
            className="uppercase"
          />
          <Button type="submit" disabled={loading} className="sm:self-end">
            <IconSearch className="h-4 w-4" />
            {loading ? "Recherche…" : "Rechercher"}
          </Button>
        </div>
      </form>

      {searched && notFound && (
        <Alert variant="warning" title="Dossier introuvable">
          Aucune demande ne correspond à ce numéro. Vérifiez la saisie ou contactez la mairie.
        </Alert>
      )}

      {result && (
        <div className="card mt-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <p className="text-sm text-slate-500">Dossier</p>
              <p className="text-lg font-extrabold tracking-wide text-slate-900">
                {result.trackingCode}
              </p>
            </div>
            <Badge tone={getStatus(result.status).tone}>{getStatus(result.status).label}</Badge>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Service</p>
              <p className="mt-1 font-semibold text-slate-800">{result.serviceName}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Demandeur</p>
              <p className="mt-1 font-semibold text-slate-800">{result.fullName}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Déposée le</p>
              <p className="mt-1 font-semibold text-slate-800">
                {parseDate(result.createdAt)}
              </p>
            </div>
          </div>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500">
            Avancement du dossier
          </h3>
          <ol className="mt-4 space-y-0">
            {result.history.map((h, i) => (
              <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
                {i < result.history.length - 1 && (
                  <span
                    className={`absolute left-[15px] top-8 h-full w-px ${
                      h.done ? "bg-emerald-300" : "bg-slate-200"
                    }`}
                  />
                )}
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    h.done
                      ? "bg-emerald-100 text-emerald-700"
                      : "border-2 border-slate-200 text-slate-400"
                  }`}
                >
                  {h.done ? "✓" : i + 1}
                </span>
                <div className="pt-1">
                  <p className={`font-semibold ${h.done ? "text-slate-800" : "text-slate-400"}`}>
                    {h.label}
                  </p>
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