"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select, Checkbox } from "@/components/ui/form";
import { SERVICE_LABELS, SERVICE_OPTIONS } from "@/lib/rbac";

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  service?: string | null;
  active: boolean;
  lastLoginAt?: string | null;
}

const ROLE_LABELS: Record<string, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Super Admin",
  SERVICE_ADMIN: "Agent de service",
  EDITEUR: "Éditeur",
};

function formatDate(d?: string | null): string {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
  } catch {
    return "—";
  }
}

export function UsersAdmin() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "SERVICE_ADMIN",
    service: "",
    department: "",
    password: "",
    active: true,
  });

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
      setMessage({ ok: true, text: "Compte créé. L'agent peut se connecter immédiatement." });
      setShowForm(false);
      setForm({ ...form, firstName: "", lastName: "", email: "", password: "", service: "" });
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

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Comptes & permissions</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les comptes des agents et leurs droits d&apos;accès par service.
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

      {showForm && (
        <form onSubmit={createUser} className="card mt-6 space-y-4 p-6">
          <h2 className="font-bold text-slate-900">Nouveau compte</h2>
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
              onChange={(e) => setForm({ ...form, role: e.target.value })}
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
              placeholder="Ex: Direction de l'État civil"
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
                    <Badge tone={u.role === "SERVICE_ADMIN" ? "blue" : "primary"}>
                      {ROLE_LABELS[u.role] ?? u.role}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {u.service ? SERVICE_LABELS[u.service] ?? u.service : "—"}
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
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => void resetPassword(u)}>
                        Mot de passe
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => void toggleActive(u)}>
                        {u.active ? "Désactiver" : "Réactiver"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}