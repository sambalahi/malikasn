"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select, Checkbox } from "@/components/ui/form";
import { Alert } from "@/components/ui/alert";
import {
  MODULES,
  ACTIONS,
  SERVICE_LABELS,
  SERVICE_OPTIONS,
  type Permission,
} from "@/lib/rbac";
import { IconEdit, IconTrash, IconUser, IconShield, IconMail, IconLock, IconSliders } from "@/components/icons";

interface UserRow {
  id: string;
  name: string;
  firstName?: string | null;
  lastName?: string | null;
  email: string;
  role: string;
  service?: string | null;
  department?: string | null;
  permissions?: Permission[];
  active: boolean;
  lastLoginAt?: string | null;
}

const ROLE_LABELS: Record<string, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Super Admin",
  SERVICE_ADMIN: "Agent de service",
  EDITEUR: "Éditeur",
};

const MODULE_LABELS: Record<string, string> = {
  demarches: "Démarches",
  etat_civil: "État civil",
  urbanisme: "Urbanisme",
  voirie: "Voirie",
  finances: "Finances",
  communication: "Communication",
  contenus: "Contenus",
  documents: "Documents",
  projets: "Projets",
  budget: "Budget",
  organigramme: "Organigramme",
  medias: "Médias",
  users: "Utilisateurs",
  audit: "Audit",
  parametres: "Paramètres",
  signalements: "Signalements",
};

const ACTION_LABELS: Record<string, string> = {
  view: "Voir",
  create: "Créer",
  edit: "Modifier",
  delete: "Supprimer",
  process: "Traiter",
  publish: "Publier",
  manage: "Gérer",
};

function formatDate(d?: string | null): string {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
  } catch {
    return "—";
  }
}

type UserRole = "SUPER_ADMIN" | "SERVICE_ADMIN" | "EDITEUR";

const defaultForm = () => ({
  firstName: "",
  lastName: "",
  email: "",
  role: "SERVICE_ADMIN" as UserRole,
  service: "",
  department: "",
  password: "",
  active: true,
});

interface UsersAdminProps {
  isSuper: boolean;
}

export function UsersAdmin({ isSuper }: UsersAdminProps) {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [permissionsId, setPermissionsId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [form, setForm] = useState(defaultForm());
  // permissions en cours d’édition : module -> actions cochées
  const [permForm, setPermForm] = useState<Record<string, string[]>>({});

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users", { cache: "no-store" });
      const js = (await res.json()) as { ok: boolean; data?: UserRow[] };
      if (res.ok && js.ok) setUsers(js.data ?? []);
    } catch {
      setMessage({ ok: false, text: "Impossible de charger les comptes." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  function clearForm() {
    setForm(defaultForm());
  }

  async function createUser(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const js = (await res.json()) as { ok?: boolean; error?: string };
    if (res.ok && js.ok) {
      setMessage({ ok: true, text: "Compte créé. L’agent peut se connecter immédiatement." });
      setShowForm(false);
      clearForm();
      void refresh();
    } else {
      setMessage({ ok: false, text: js.error ?? "Erreur lors de la création." });
    }
  }

  async function toggleActive(u: UserRow) {
    setMessage(null);
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: u.id, active: !u.active }),
    });
    const js = (await res.json()) as { ok?: boolean; error?: string };
    setMessage(js.ok ? { ok: true, text: "Statut mis à jour." } : { ok: false, text: js.error ?? "Erreur." });
    void refresh();
  }

  async function resetPassword(u: UserRow) {
    const password = window.prompt(`Nouveau mot de passe pour ${u.email} (10 caractères min.) :`);
    if (!password) return;
    if (password.length < 10) {
      setMessage({ ok: false, text: "10 caractères minimum." });
      return;
    }
    setMessage(null);
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: u.id, password }),
    });
    const js = (await res.json()) as { ok?: boolean; error?: string };
    setMessage(js.ok ? { ok: true, text: "Mot de passe réinitialisé." } : { ok: false, text: js.error ?? "Erreur." });
  }

  // ---------- MODIFIER un utilisateur ----------
  function openEdit(u: UserRow) {
    setForm({
      firstName: u.firstName ?? "",
      lastName: u.lastName ?? "",
      email: u.email,
      role: u.role as "SERVICE_ADMIN" | "SUPER_ADMIN" | "EDITEUR",
      service: u.service ?? "",
      department: u.department ?? "",
      password: "",
      active: u.active,
    });
    setEditingId(u.id);
  }

  async function updateUser(e: React.FormEvent) {
    e.preventDefault();
    if (!editingId) return;
    setMessage(null);
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editingId, ...form }),
    });
    const js = (await res.json()) as { ok?: boolean; error?: string };
    if (res.ok && js.ok) {
      setMessage({ ok: true, text: "Compte modifié." });
      setEditingId(null);
      clearForm();
      void refresh();
    } else {
      setMessage({ ok: false, text: js.error ?? "Erreur lors de la modification." });
    }
  }

  function cancelEdit() {
    setEditingId(null);
    clearForm();
    setMessage(null);
  }

  // ---------- PERMISSIONS d’un utilisateur ----------
  function openPermissions(u: UserRow) {
    setPermissionsId(u.id);
    const existing: Record<string, string[]> = {};
    for (const p of u.permissions ?? []) {
      existing[p.module] = p.actions;
    }
    setPermForm(existing);
  }

  function togglePermAction(module: string, action: string) {
    setPermForm((prev) => {
      const actions = new Set(prev[module] ?? []);
      if (actions.has(action)) actions.delete(action);
      else actions.add(action);
      const next = { ...prev, [module]: Array.from(actions) };
      if (next[module].length === 0) delete next[module];
      return next;
    });
  }

  function isPermChecked(module: string, action: string): boolean {
    return (permForm[module] ?? []).includes(action);
  }

  async function savePermissions() {
    if (!permissionsId) return;
    setMessage(null);
    const permissions: Permission[] = Object.entries(permForm).map(([module, actions]) => ({
      module: module as any,
      actions: actions as any,
    }));
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: permissionsId, permissions }),
    });
    const js = (await res.json()) as { ok?: boolean; error?: string };
    if (res.ok && js.ok) {
      setMessage({ ok: true, text: "Permissions mises à jour." });
      setPermissionsId(null);
      setPermForm({});
      void refresh();
    } else {
      setMessage({ ok: false, text: js.error ?? "Erreur lors de l’enregistrement des permissions." });
    }
  }

  function cancelPermissions() {
    setPermissionsId(null);
    setPermForm({});
    setMessage(null);
  }

  // ---------- SUPPRIMER (désactiver) un utilisateur ----------
  async function deleteUser(id: string) {
    setMessage(null);
    const res = await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const js = (await res.json()) as { ok?: boolean; error?: string };
    if (res.ok && js.ok) {
      setMessage({ ok: true, text: "Compte désactivé." });
    } else {
      setMessage({ ok: false, text: js.error ?? "Erreur lors de la suppression." });
    }
    setDeletingId(null);
    void refresh();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <IconUser className="h-5 w-5" /> Comptes & permissions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les comptes des agents : création, modification, suppression et droits d’accès par
            service et par module.
          </p>
        </div>
        <Button onClick={() => setShowForm((s) => !s)}>
          {showForm ? "Annuler" : "Nouveau compte"}
        </Button>
      </div>

      {message && (
        <p
          className={`mt-4 rounded-lg px-4 py-2.5 text-sm font-medium ${
            message.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
          }`}
        >
          {message.text}
        </p>
      )}

      {/* ---------- Formulaire création ---------- */}
      {showForm && (
        <form onSubmit={createUser} className="card mt-6 space-y-4 p-6">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <IconUser className="h-4 w-4" /> Nouveau compte
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Prénom"
              required
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            <Input
              label="Nom"
              required
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Adresse email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="agent@malika.sn"
            />
            <Input
              label="Mot de passe provisoire"
              type="password"
              required
              value={form.password}
              placeholder="10 caractères min."
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Select
              label="Rôle"
              options={[
                { value: "SERVICE_ADMIN", label: "Agent de service" },
                { value: "SUPER_ADMIN", label: "Super administrateur" },
                { value: "EDITEUR", label: "Éditeur (communication)" },
              ]}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as "SERVICE_ADMIN" | "SUPER_ADMIN" | "EDITEUR" })}
            />
            <Select
              label="Service (agents de service)"
              options={SERVICE_OPTIONS}
              placeholder="—"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            />
            <Input
              label="Département / Direction"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              placeholder="Ex: Direction de l’État civil"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Checkbox
              label="Compte actif dès la création"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
            />
            <Button type="submit" size="sm">
              Créer le compte
            </Button>
          </div>
        </form>
      )}

      {/* ---------- Formulaire modification (inline) ---------- */}
      {editingId && (
        <div className="mt-6 card p-6 space-y-4 border border-primary/50 bg-primary-50">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <IconEdit className="h-4 w-4 text-primary-600" /> Modifier le compte
          </h2>
          <form onSubmit={updateUser} className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <Input
              label="Prénom"
              required
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            <Input
              label="Nom"
              required
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
            <Input
              label="Adresse email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Select
              label="Rôle"
              options={[
                { value: "SERVICE_ADMIN", label: "Agent de service" },
                { value: "SUPER_ADMIN", label: "Super administrateur" },
                { value: "EDITEUR", label: "Éditeur (communication)" },
              ]}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as "SERVICE_ADMIN" | "SUPER_ADMIN" | "EDITEUR" })}
            />
            <Select
              label="Service"
              options={SERVICE_OPTIONS}
              placeholder="—"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            />
            <Input
              label="Département"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
            <Checkbox
              label="Compte actif"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
            />
            <div className="flex items-end gap-2">
              <Button type="submit" size="sm" className="bg-primary">
                Enregistrer
              </Button>
              <Button variant="outline" size="sm" onClick={cancelEdit}>
                Annuler
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* ---------- Éditeur de permissions (inline) ---------- */}
      {permissionsId && (
        <div className="mt-6 card p-6 space-y-4 border border-accent/50 bg-accent-50">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <IconSliders className="h-4 w-4 text-accent-700" /> Permissions —{" "}
            {users.find((u) => u.id === permissionsId)?.email}
          </h2>
          <p className="text-sm text-slate-600">
            Cochez les actions autorisées pour chaque module. Les cases non cochées
            interdisent l’accès à cette action.
          </p>
          <div className="grid gap-3 lg:grid-cols-3">
            {(Object.values(MODULES) as string[]).map((module) => (
              <div key={module} className="rounded-xl border border-slate-200 bg-surface p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-semibold text-slate-800 text-sm">{MODULE_LABELS[module] ?? module}</span>
                </div>
                <div className="space-y-1.5">
                  {(Object.values(ACTIONS) as string[]).map((action) => (
                    <label
                      key={action}
                      className="flex items-center gap-2 cursor-pointer rounded border border-slate-200 p-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      <Checkbox
                        checked={isPermChecked(module, action)}
                        onChange={() => togglePermAction(module, action)}
                      />
                      <span>{ACTION_LABELS[action] ?? action}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" size="sm" onClick={cancelPermissions}>
              Annuler
            </Button>
            <Button type="button" size="sm" onClick={savePermissions} className="bg-accent-600">
              Enregistrer les permissions
            </Button>
          </div>
        </div>
      )}

      {/* ---------- Liste des comptes ---------- */}
      <div className="card mt-6 overflow-x-auto">
        {loading ? (
          <p className="p-6 text-sm text-slate-400">Chargement des comptes…</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 text-xs font-bold uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3">Agent</th>
                <th className="px-5 py-3">Rôle</th>
                <th className="px-5 py-3">Service</th>
                <th className="px-5 py-3">Département</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Dernière connexion</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3">
                    <p className="font-semibold text-slate-800">{u.name}</p>
                    <p className="text-xs text-slate-400">{u.email}</p>
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone={u.role === "SERVICE_ADMIN" ? "accent" : "primary"}>
                      {ROLE_LABELS[u.role] ?? u.role}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {u.service ? SERVICE_LABELS[u.service] ?? u.service : "—"}
                  </td>
                  <td className="px-5 py-3 text-slate-500">
                    {u.department ?? "—"}
                  </td>
                  <td className="px-5 py-3">
                    {u.active ? (
                      <Badge tone="green">Actif</Badge>
                    ) : (
                      <Badge tone="red">Désactivé</Badge>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{formatDate(u.lastLoginAt)}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      {!editingId && !permissionsId && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEdit(u)}
                            className="text-primary-600 hover:bg-primary-50"
                          >
                            <IconEdit className="h-3.5 w-3.5" /> Modifier
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openPermissions(u)}
                            className="text-accent-700 hover:bg-accent-50"
                          >
                            <IconSliders className="h-3.5 w-3.5" /> Permissions
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => void resetPassword(u)}
                            className="text-slate-600 hover:bg-slate-50"
                          >
                            <IconLock className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleActive(u)}
                            className="text-slate-600 hover:bg-red-50 hover:text-red-700"
                          >
                            {u.active ? "Désactiver" : "Réactiver"}
                          </Button>
                          {isSuper && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                if (
                                  window.confirm(
                                    `Désactiver définitivement le compte ${u.email} ?\nL’agent ne pourra plus se connecter.`
                                  )
                                ) {
                                  setDeletingId(u.id);
                                  void deleteUser(u.id);
                                }
                              }}
                              disabled={deletingId === u.id}
                              className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                            >
                              {deletingId === u.id ? "Suppression…" : (
                                <>
                                  <IconTrash className="h-3.5 w-3.5" /> Supprimer
                                </>
                              )}
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {users.length === 0 && !loading && (
        <Alert variant="info" title="Aucun compte">
          Aucun compte utilisateur n’a été créé pour le moment.
        </Alert>
      )}
    </div>
  );
}
