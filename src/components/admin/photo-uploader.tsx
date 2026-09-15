"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { IconUpload, IconTrash } from "@/components/icons";

const MAX_BYTES = 5 * 1024 * 1024;

export function PhotoUploader({
  value,
  onUpload,
  onRemove,
}: {
  value?: string;
  onUpload: (path: string) => void;
  onRemove: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      if (res.ok && js.ok && js.path) {
        onUpload(js.path);
      } else {
        setError(js.error ?? "L'upload a échoué.");
      }
    } catch {
      setError("L'upload a échoué. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    if (!value) return;
    setError(null);
    try {
      await fetch(`/api/admin/media?path=${encodeURIComponent(value)}`, { method: "DELETE" });
    } catch {
      // la suppression du fichier est best-effort ; on retire la référence
    }
    onRemove();
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-slate-700">Photo officielle</span>
      <div className="flex items-center gap-4">
        {value ? (
          <div className="relative aspect-[4/5] w-28 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <Image src={value} alt="Photo du responsable" fill className="object-cover" sizes="112px" />
          </div>
        ) : (
          <div className="flex aspect-[4/5] w-28 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-xs text-slate-400">
            Aucune photo
          </div>
        )}
        <div className="space-y-2">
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
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
          >
            <IconUpload className="h-4 w-4" />
            {busy ? "Envoi…" : value ? "Changer" : "Importer"}
          </Button>
          {value && (
            <Button type="button" variant="ghost" size="sm" className="text-red-600" onClick={handleRemove}>
              <IconTrash className="h-4 w-4" />
              Retirer
            </Button>
          )}
        </div>
      </div>
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
      <p className="mt-1 text-xs text-slate-500">
        JPG, PNG ou WEBP — 5 Mo maximum.
      </p>
    </div>
  );
}