"use client";

import { useMemo, useState } from "react";
import { useDossiers, DEMANDE_STATUSES, SIGNALEMENT_STATUSES } from "@/lib/admin";
import { IconFile, IconMegaphone, IconSearch, IconTrash } from "@/components/icons";
import { Modal } from "@/components/ui/modal";

const statusBadge: Record<string, string> = {
  RECU: "bg-slate-100 text-slate-600",
  EN_COURS: "bg-blue-50 text-blue-700",
  A_COMPLETER: "bg-amber-50 text-amber-700",
  VALIDEE: "bg-emerald-50 text-emerald-700",
  REJETEE: "bg-red-50 text-red-700",
  EN_COURS_ANALYSE: "bg-amber-50 text-amber-700",
  TRANSMIS_SERVICE: "bg-blue-50 text-blue-700",
  EN_INTERVENTION: "bg-purple-50 text-purple-700",
  RESOLU: "bg-emerald-50 text-emerald-700",
};

export default function DossiersPage() {
  const {
    demandes,
    signalements,
    loading,
    setDemandeStatus,
    setSignalementStatus,
    deleteDemande,
    deleteSignalement,
  } = useDossiers();
  const [tab, setTab] = useState<"demandes" | "signalements">("demandes");
  const [query, setQuery] = useState("");
  const [detail, setDetail] = useState<{ type: "demande" | "signalement"; data: any } | null>(null);

  const norm = (s: string) => s.toLowerCase().replace(/[\u0300-\u036f]/g, "");

  const filteredDemandes = useMemo(
    () =>
      demandes.filter(
        (d) =>
          !query ||
          norm(d.fullName).includes(norm(query)) ||
          norm(d.trackingCode).toLowerCase().includes(norm(query).toLowerCase()) ||
          norm(d.serviceName).includes(norm(query))
      ),
    [demandes, query]
  );

  const filteredSignalements = useMemo(
    () =>
      signalements.filter(
        (s) =>
          !query ||
          norm(s.fullName).includes(norm(query)) ||
          norm(s.trackingCode).toLowerCase().includes(norm(query).toLowerCase()) ||
          norm(s.category).includes(norm(query))
      ),
    [signalements, query]
  );

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900">Dossiers citoyens</h1>
      <p className="mt-1 text-sm text-slate-500">
        Demandes administratives et signalements envoyés via le portail.
      </p>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setTab("demandes")}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${tab === "demandes" ? "bg-primary text-white" : "bg-surface text-slate-600 hover:bg-slate-100"}`}
          >
            <IconFile className="h-4 w-4" /> Demandes ({demandes.length})
          </button>
          <button
            onClick={() => setTab("signalements")}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${tab === "signalements" ? "bg-primary text-white" : "bg-surface text-slate-600 hover:bg-slate-100"}`}
          >
            <IconMegaphone className="h-4 w-4" /> Signalements ({signalements.length})
          </button>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-surface px-3 focus-within:border-primary">
          <IconSearch className="h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un dossier…"
            aria-label="Rechercher un dossier"
            className="w-full bg-transparent py-2 text-sm outline-none"
          />
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-surface">
        {loading && (
          <p className="border-b border-slate-100 bg-primary-50 px-4 py-2 text-xs font-medium text-primary-600">
            Synchronisation avec la base de données…
          </p>
        )}
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Référence</th>
              {tab === "demandes" ? <th className="px-4 py-3">Service</th> : <th className="px-4 py-3">Catégorie</th>}
              <th className="px-4 py-3">Demandeur / Signalant</th>
              {tab === "signalements" && <th className="hidden px-4 py-3 lg:table-cell">Localisation</th>}
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Détails</th>
              <th className="px-4 py-3 text-right">Suppr.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tab === "demandes"
              ? filteredDemandes.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-primary-600">{d.trackingCode}</td>
                    <td className="px-4 py-3 text-slate-700">{d.serviceName}</td>
                    <td className="px-4 py-3 text-slate-600">{d.fullName}</td>
                    <td className="px-4 py-3">
                      <select
                        value={d.status}
                        onChange={(e) => setDemandeStatus(d.id, e.target.value)}
                        className={`rounded-lg border-0 px-2.5 py-1.5 text-xs font-bold ${statusBadge[d.status] ?? "bg-slate-100 text-slate-600"} cursor-pointer outline-none`}
                      >
                        {DEMANDE_STATUSES.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setDetail({ type: "demande", data: d })}
                         className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary-600"
                       >
                         Voir
                       </button>
                     </td>
                     <td className="px-4 py-3 text-right">
                       <button
                         type="button"
                         onClick={() => deleteDemande(d.id)}
                        aria-label={`Supprimer ${d.trackingCode}`}
                        title="Supprimer ce dossier"
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <IconTrash className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              : filteredSignalements.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-primary-600">{s.trackingCode}</td>
                    <td className="px-4 py-3 text-slate-700">{s.category}</td>
                    <td className="px-4 py-3 text-slate-600">{s.fullName}</td>
                    <td className="hidden px-4 py-3 text-slate-500 lg:table-cell">{s.location}</td>
                    <td className="px-4 py-3">
                      <select
                        value={s.status}
                        onChange={(e) => setSignalementStatus(s.id, e.target.value)}
                        className={`rounded-lg border-0 px-2.5 py-1.5 text-xs font-bold ${statusBadge[s.status] ?? "bg-slate-100 text-slate-600"} cursor-pointer outline-none`}
                      >
                        {SIGNALEMENT_STATUSES.map((st) => (
                          <option key={st.value} value={st.value}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setDetail({ type: "signalement", data: s })}
                         className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary-600"
                       >
                         Voir
                       </button>
                     </td>
                     <td className="px-4 py-3 text-right">
                       <button
                         type="button"
                         onClick={() => deleteSignalement(s.id)}
                        aria-label={`Supprimer ${s.trackingCode}`}
                        title="Supprimer ce signalement"
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <IconTrash className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
        {filteredDemandes.length === 0 && tab === "demandes" && (
          <p className="p-8 text-center text-sm text-slate-400">Aucune demande trouvée.</p>
        )}
        {filteredSignalements.length === 0 && tab === "signalements" && (
          <p className="p-8 text-center text-sm text-slate-400">Aucun signalement trouvé.</p>
        )}
      </div>

    <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.type === "demande" ? "Détails de la demande" : "Détails du signalement"}>
      {detail?.type === "demande" && detail.data ? (
        <div className="space-y-3 text-sm">
          <p>Référence : {detail.data.trackingCode}</p>
          <p>Service : {detail.data.serviceName}</p>
          <p>Demandeur : {detail.data.fullName}</p>
          <p>Téléphone : {detail.data.phone}</p>
          {detail.data.email && <p>Email : {detail.data.email}</p>}
          {detail.data.description && <p>Description : {detail.data.description}</p>}
          {detail.data.attachments && (
            <p>
              Pièces jointes :{" "}
              {Array.isArray(detail.data.attachments) ? detail.data.attachments.join(", ") : detail.data.attachments}
            </p>
          )}
          <p>Statut : {detail.data.status}</p>
          <p>Reçu le : {new Date(detail.data.createdAt).toLocaleString("fr-FR")}</p>
        </div>
      ) : null}
      {detail?.type === "signalement" && detail.data ? (
        <div className="space-y-3 text-sm">
          <p>Référence : {detail.data.trackingCode}</p>
          <p>Catégorie : {detail.data.category}</p>
          <p>Signalant : {detail.data.fullName}</p>
          <p>Téléphone : {detail.data.phone}</p>
          {detail.data.email && <p>Email : {detail.data.email}</p>}
          <p>Description : {detail.data.description}</p>
          {detail.data.location && <p>Localisation : {detail.data.location}</p>}
          {detail.data.photo && <p>Photo : {detail.data.photo}</p>}
          <p>Statut : {detail.data.status}</p>
          <p>Reçu le : {new Date(detail.data.createdAt).toLocaleString("fr-FR")}</p>
        </div>
      ) : null}
    </Modal>
    </div>
  );
}