"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/form";
import { IconRefresh } from "@/components/icons";

interface AuditRow {
  id: string;
  action: string;
  module?: string | null;
  result?: string | null;
  ip?: string | null;
  data?: string | null;
  createdAt: string;
  user?: { email?: string } | null;
}

const MODULE_OPTIONS = [
  { value: "", label: "Tous les modules" },
  { value: "auth", label: "Connexion" },
  { value: "users", label: "Comptes" },
  { value: "organigramme", label: "Organigramme" },
  { value: "medias", label: "Médias" },
  { value: "demarches", label: "Démarches" },
  { value: "signalements", label: "Signalements" },
];

function fmtDate(d: string): string {
  try {
    return new Date(d).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "medium" });
  } catch {
    return d;
  }
}

export function AuditLog() {
  const [module, setModule] = useState("");
  const [logs, setLogs] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const q = module ? `?module=${encodeURIComponent(module)}` : "";
      const res = await fetch(`/api/admin/audit${q}`, { cache: "no-store" });
      const js = (await res.json()) as { ok: boolean; data?: AuditRow[] };
      if (res.ok && js.ok) setLogs(js.data ?? []);
      else setLogs([]);
    } catch {
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, [module]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Journal d&apos;audit</h1>
          <p className="mt-1 text-sm text-slate-500">
            Trace des actions sensibles réalisées dans l&apos;administration (connexions,
            comptes, publications, dossiers).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-56">
            <Select
              value={module}
              options={MODULE_OPTIONS}
              onChange={(e) => setModule(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" onClick={() => void refresh()}>
            <IconRefresh className="h-4 w-4" />
            Actualiser
          </Button>
        </div>
      </div>

      <div className="card mt-6 overflow-x-auto">
        {loading ? (
          <p className="p-6 text-sm text-slate-400">Chargement du journal…</p>
        ) : logs.length === 0 ? (
          <p className="p-6 text-sm text-slate-400">Aucune entrée.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 text-xs font-bold uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Action</th>
                <th className="px-5 py-3">Module</th>
                <th className="px-5 py-3">Résultat</th>
                <th className="px-5 py-3">Acteur</th>
                <th className="px-5 py-3">IP</th>
                <th className="px-5 py-3">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((l) => {
                let detail = l.data;
                if (detail) {
                  try {
                    const parsed = JSON.parse(detail) as Record<string, unknown>;
                    detail = Object.entries(parsed)
                      .map(([k, v]) => `${k}=${String(v)}`)
                      .join(" · ");
                  } catch {
                    // texte brut
                  }
                }
                return (
                  <tr key={l.id}>
                    <td className="whitespace-nowrap px-5 py-3 text-slate-500">{fmtDate(l.createdAt)}</td>
                    <td className="px-5 py-3 font-mono text-xs font-semibold text-slate-700">{l.action}</td>
                    <td className="px-5 py-3 text-slate-600">{l.module ?? "—"}</td>
                    <td className="px-5 py-3">
                      {l.result === "REJECTED" || l.result === "DENIED" ? (
                        <Badge tone="red">Refusé</Badge>
                      ) : l.result === "ERROR" ? (
                        <Badge tone="amber">Erreur</Badge>
                      ) : (
                        <Badge tone="green">OK</Badge>
                      )}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{l.user?.email ?? "—"}</td>
                    <td className="px-5 py-3 text-slate-400">{l.ip ?? "—"}</td>
                    <td className="max-w-xs truncate px-5 py-3 text-xs text-slate-400" title={detail ?? undefined}>
                      {detail ?? "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}