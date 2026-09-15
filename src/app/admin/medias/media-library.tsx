"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconUpload, IconTrash } from "@/components/icons";

interface MediaRow {
  id: string;
  filename: string;
  path: string;
  mimeType: string;
  size: number;
  alt?: string | null;
  createdAt: string;
  uploader?: { email?: string } | null;
}

const MAX_BYTES = 5 * 1024 * 1024;

function bytes(n: number): string {
  if (n < 1024) return `${n} o`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} Ko`;
  return `${(n / (1024 * 1024)).toFixed(1)} Mo`;
}

function fmtDate(d: string): string {
  try {
    return new Date(d).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
  } catch {
    return d;
  }
}

export function MediaLibrary() {
  const [items, setItems] = useState<MediaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media", { cache: "no-store" });
      const js = (await res.json()) as { ok: boolean; data?: MediaRow[] };
      if (res.ok && js.ok) setItems(js.data ?? []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function handleFile(f: File) {
    setError(null);
    if (!f) return;
    if (f.size > MAX_BYTES) {
      setError("Image trop volumineuse (maximum 5 Mo).");
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", f);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const js = (await res.json()) as { ok?: boolean; path?: string; error?: string };
      if (!res.ok || !js.ok) {
        setError(js.error ?? "L'upload a échoué.");
      } else {
        void refresh();
      }
    } catch {
      setError("L'upload a échoué. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(m: MediaRow) {
    setError(null);
    if (!window.confirm(`Supprimer le média « ${m.filename} » ?`)) return;
    const res = await fetch(`/api/admin/media?path=${encodeURIComponent(m.path)}`, { method: "DELETE" });
    if (res.ok) void refresh();
    else setError("Impossible de supprimer ce média.");
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Médiathèque</h1>
          <p className="mt-1 text-sm text-slate-500">
            Images officielles (photos d&apos;organigramme, illustrations) — JPG, PNG, WEBP, 5 Mo max.
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
            e.target.value = "";
          }}
        />
        <Button onClick={() => inputRef.current?.click()} disabled={busy}>
          <IconUpload className="h-4 w-4" />
          {busy ? "Envoi…" : "Importer une image"}
        </Button>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">{error}</p>
      )}

      {loading ? (
        <p className="mt-8 text-sm text-slate-400">Chargement de la médiathèque…</p>
      ) : items.length === 0 ? (
        <div className="card mt-8 p-10 text-center text-sm text-slate-400">
          Aucune image pour l&apos;instant. Importez la première image officielle.
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((m) => (
            <div key={m.id} className="card overflow-hidden">
              <div className="relative aspect-[4/3] bg-slate-100">
                <Image src={m.path} alt={m.alt ?? m.filename} fill className="object-cover" sizes="320px" />
              </div>
              <div className="p-3">
                <p className="truncate text-sm font-semibold text-slate-800" title={m.filename}>
                  {m.filename}
                </p>
                <p className="mt-1 flex items-center justify-between text-xs text-slate-400">
                  <span>{m.mimeType} · {bytes(m.size)}</span>
                  <span>{fmtDate(m.createdAt)}</span>
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <Badge tone="gray" className="text-[10px]">{m.uploader?.email ?? "—"}</Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => void remove(m)}
                  >
                    <IconTrash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}