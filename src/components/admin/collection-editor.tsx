"use client";

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconPlus, IconTrash } from "@/components/icons";
import { PhotoUploader } from "@/components/admin/photo-uploader";

// ---------------------------------------------------------------
// Éditeur générique de collections (CMS sans code)
// Chaque collection est configurée par un tableau de champs.
// ---------------------------------------------------------------

export type FieldDef =
  | { type: "text"; key: string; label: string; required?: boolean; placeholder?: string; hint?: string; autoSlug?: string }
  | { type: "textarea"; key: string; label: string; rows?: number; hint?: string }
  | { type: "lines"; key: string; label: string; hint?: string }
  | { type: "number"; key: string; label: string; min?: number; max?: number }
  | { type: "date"; key: string; label: string }
  | { type: "select"; key: string; label: string; options?: string[]; fromCollection?: string; valueKey?: string; labelKey?: string }
  | { type: "tags"; key: string; label: string; hint?: string }
  | { type: "boolean"; key: string; label: string }
  | { type: "image"; key: string; label: string; hint?: string };

export interface CollectionConfig {
  key: string;
  singular: string;
  titleKey: string;
  subtitleKey?: string;
  fields: FieldDef[];
  makeNew: () => Record<string, unknown>;
  validate: (row: Record<string, unknown>) => string | null;
  sourceCollections?: string[];
  sourcesFallback?: Record<string, unknown[]>;
  fallback: unknown[];
}

type Row = Record<string, unknown>;

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function fieldDefault(f: FieldDef): unknown {
  switch (f.type) {
    case "boolean":
      return false;
    case "number":
      return 0;
    case "lines":
    case "tags":
      return [];
    default:
      return "";
  }
}

function normalizeRow(row: Row, fields: FieldDef[]): Row {
  const out: Row = {};
  for (const f of fields) {
    const v = row[f.key];
    if (f.type === "lines" || f.type === "tags") {
      out[f.key] = Array.isArray(v)
        ? v
        : typeof v === "string" && v.trim()
          ? v.split(/\n|,|\|/).map((s) => s.trim()).filter(Boolean)
          : [];
    } else if (f.type === "boolean") {
      out[f.key] = v === true || v === "true";
    } else if (f.type === "number") {
      const n = Number(v);
      out[f.key] = Number.isFinite(n) ? n : 0;
    } else {
      out[f.key] = v ?? fieldDefault(f);
    }
  }
  return out;
}

export function CollectionEditor({ config }: { config: CollectionConfig }) {
  const [items, setItems] = useState<Row[] | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [form, setForm] = useState<Row | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [message, setMessage] = useState<string>("");
  const sourcesRef = useRef<Record<string, unknown[]>>({});

  const { fields, key } = config;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/site-data?key=${key}`);
        const js = await res.json();
        if (!cancelled && Array.isArray(js?.data)) {
          setItems(js.data as Row[]);
        } else if (!cancelled) {
          setItems(config.fallback as Row[]);
        }
      } catch {
        if (!cancelled) setItems(config.fallback as Row[]);
      }
      const keys = config.sourceCollections ?? [];
      for (const src of keys) {
        try {
          const res = await fetch(`/api/site-data?key=${src}`);
          const js = await res.json();
          if (!cancelled) {
            sourcesRef.current[src] = Array.isArray(js?.data)
              ? (js.data as unknown[])
              : (config.sourcesFallback?.[src] ?? []);
          }
        } catch {
          if (!cancelled) {
            sourcesRef.current[src] = config.sourcesFallback?.[src] ?? [];
          }
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [key, config]);

  const reset = useCallback(() => {
    setForm(null);
    setEditIndex(null);
    setStatus("idle");
    setMessage("");
  }, []);

  const openAdd = useCallback(() => {
    setEditIndex(null);
    setForm(normalizeRow(config.makeNew(), fields));
    setStatus("idle");
  }, [config, fields]);

  const openEdit = useCallback(
    (index: number) => {
      const row = items?.[index];
      if (!row) return;
      setEditIndex(index);
      setForm(normalizeRow(row, fields));
      setStatus("idle");
    },
    [items, fields]
  );

  const touch = useCallback(
    (patch: Partial<Row>) => {
      setForm((f) => {
        if (!f) return f;
        const next = { ...f, ...patch };
        for (const fld of fields) {
          if (fld.type === "text" && fld.autoSlug) {
            const title = next[fld.key] as string;
            const slugKey = fld.autoSlug;
            const currentSlug = next[slugKey] as string;
            const targetSlug = slugify(title);
            const f = fields.find((x) => x.key === slugKey);
            if (f && f.type === "text" && (!currentSlug || currentSlug === targetSlug || (next as Row & { __autoSlug?: boolean }).__autoSlug !== false)) {
              next[slugKey] = targetSlug;
            }
          }
        }
        return next;
      });
    },
    [fields]
  );

  const selectOptions = useCallback(
    (f: Extract<FieldDef, { type: "select" }>): { value: string; label: string }[] => {
      if (f.fromCollection) {
        const cols = sourcesRef.current[f.fromCollection] ?? [];
        return cols
          .map((c) => {
            const r = c as Row;
            return {
              value: String(r[f.valueKey ?? "id"] ?? ""),
              label: String(r[f.labelKey ?? "name"] ?? ""),
            };
          })
          .filter((o) => o.value);
      }
      return (f.options ?? []).map((o) => ({ value: o, label: o }));
    },
    []
  );

  const save = useCallback(async () => {
    if (!form || !items) return;
    const err = config.validate(form);
    if (err) {
      setStatus("error");
      setMessage(err);
      return;
    }
    setSaving(true);
    setStatus("idle");
    const next = [...items];
    if (editIndex === null) {
      next.push(form);
    } else {
      next[editIndex] = form;
    }
    try {
      const res = await fetch("/api/site-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: config.key, data: next }),
      });
      const js = await res.json();
      if (res.ok && js?.ok) {
        setItems(next);
        setStatus("saved");
        setMessage("Contenu publié sur le site.");
        reset();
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
  }, [form, items, editIndex, config, reset]);

  const remove = useCallback(
    async (index: number) => {
      if (!items) return;
      const next = items.filter((_, i) => i !== index);
      try {
        const res = await fetch("/api/site-data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: config.key, data: next }),
        });
        const js = await res.json();
        if (res.ok && js?.ok) {
          setItems(next);
          setMessage("Élément supprimé et publication mise à jour.");
        } else {
          setMessage(js?.error ?? "Échec de la suppression.");
        }
      } catch {
        setMessage("Erreur réseau : la suppression a échoué.");
      }
    },
    [items, config]
  );

  function renderField(f: FieldDef) {
    const value = form?.[f.key];
    const base = "rounded-lg border border-slate-300 bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30";

    switch (f.type) {
      case "textarea":
        return (
          <textarea
            rows={f.rows ?? 4}
            value={String(value ?? "")}
            onChange={(e) => touch({ [f.key]: e.target.value })}
            placeholder={f.hint}
            className={`${base} w-full`}
          />
        );
      case "lines":
        return (
          <div>
            <textarea
              rows={6}
              value={Array.isArray(value) ? value.join("\n") : String(value ?? "")}
              onChange={(e) => touch({ [f.key]: e.target.value.split("\n") })}
              placeholder={f.hint}
              className={`${base} w-full`}
            />
            <p className="mt-1 text-xs text-slate-400">Une ligne par élément.</p>
          </div>
        );
      case "number":
        return (
          <input
            type="number"
            value={String(value ?? 0)}
            onChange={(e) => touch({ [f.key]: Number(e.target.value) })}
            className={`${base} w-full`}
          />
        );
      case "date":
        return (
          <input
            type="date"
            value={String(value ?? "")}
            onChange={(e) => touch({ [f.key]: e.target.value })}
            className={`${base} w-full`}
          />
        );
      case "select":
        return (
          <select
            value={String(value ?? "")}
            onChange={(e) => touch({ [f.key]: e.target.value })}
            className={`${base} w-full`}
          >
            <option value="">— Choisir —</option>
            {selectOptions(f).map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        );
      case "tags":
        return (
          <div>
            <input
              value={Array.isArray(value) ? value.join(", ") : String(value ?? "")}
              onChange={(e) =>
                touch({
                  [f.key]: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder={f.hint}
              className={`${base} w-full`}
            />
            <p className="mt-1 text-xs text-slate-400">Séparez les éléments par une virgule.</p>
          </div>
        );
      case "boolean":
        return (
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={value === true}
              onChange={(e) => touch({ [f.key]: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary"
            />
            {f.label}
          </label>
        );
      case "image": {
        const imgValue = typeof value === "string" ? value : "";
        return (
          <div className="space-y-2">
            <PhotoUploader
              value={imgValue || undefined}
              onUpload={(path) => touch({ [f.key]: path })}
              onRemove={() => touch({ [f.key]: "" })}
            />
            {f.hint && <p className="mt-1 text-xs text-slate-400">{f.hint}</p>}
          </div>
        );
      }
      default:
        return (
          <div>
            <input
              value={String(value ?? "")}
              onChange={(e) => {
                const patch: Partial<Row> = { [f.key]: e.target.value };
                touch(patch);
              }}
              placeholder={f.placeholder}
              className={`${base} w-full`}
            />
            {f.hint && <p className="mt-1 text-xs text-slate-400">{f.hint}</p>}
          </div>
        );
    }
  }

  if (!items) {
    return <p className="text-sm text-slate-400">Chargement…</p>;
  }

  const titleField = fields.find((f) => f.key === config.titleKey);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          <span className="font-bold text-slate-800">{items.length}</span> élément
          {items.length > 1 ? "s" : ""}{" "}
          <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            Publié sur le site
          </span>
        </p>
        <button onClick={openAdd} className="btn-primary text-sm">
          <IconPlus className="h-4 w-4" /> Ajouter un·e {config.singular}
        </button>
      </div>

      {status !== "idle" && (
        <div
          className={`mt-4 rounded-xl border border-slate-200 px-4 py-3 text-sm ${
            status === "saved"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      {form && (
        <div className="mt-5 rounded-2xl border border-primary/30 bg-primary-50/40 p-5">
          <h3 className="mb-4 font-bold text-slate-900">
            {editIndex === null ? `Nouvel·le ${config.singular}` : `Modifier : ${String(form[titleField?.key ?? config.titleKey] ?? "")}`}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) =>
              f.type === "boolean" ? (
                <div key={f.key} className="sm:col-span-2">
                  {renderField(f)}
                </div>
              ) : (
                <label key={f.key} className="block text-sm font-medium text-slate-700 sm:col-span-1">
                  {f.label}
                  <div className="mt-1.5 font-normal">{renderField(f)}</div>
                </label>
              )
            )}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button onClick={save} disabled={saving} className="btn-primary text-sm" type="button">
              {saving ? "Publication…" : "Enregistrer et publier"}
            </button>
            <button onClick={reset} className="btn-secondary text-sm" type="button">
              Annuler
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-surface">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Titre</th>
              {config.subtitleKey && <th className="hidden px-4 py-3 md:table-cell">Détail</th>}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item, index) => (
              <tr key={`${JSON.stringify(item[titleField?.key ?? config.titleKey])}-${index}`} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-800">
                  {String(item[config.titleKey] ?? "")}{" "}
                  <span className="ml-1 font-normal text-slate-400">
                    {String(item[config.subtitleKey ?? ""] ?? "")}
                  </span>
                </td>
                {config.subtitleKey && (
                  <td className="hidden px-4 py-3 text-slate-500 md:table-cell">
                    {String(item[config.subtitleKey] ?? "")}
                  </td>
                )}
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => openEdit(index)}
                    className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-primary-600 transition-colors hover:bg-primary-50"
                    type="button"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => remove(index)}
                    className="ml-1 rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50"
                    aria-label="Supprimer"
                    type="button"
                  >
                    <IconTrash className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={config.subtitleKey ? 3 : 2} className="px-4 py-8 text-center text-sm text-slate-400">
                  Aucun élément. Cliquez sur « Ajouter » pour créer le premier.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}