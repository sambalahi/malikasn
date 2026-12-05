"use client";

import { useEffect, useState } from "react";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/data/site-config";

type Status = "idle" | "saving" | "saved" | "error";

function reseauxToLines(reseaux: { label: string; url: string }[]): string[] {
  return reseaux.map((r) => (r.url ? `${r.label}|${r.url}` : r.label));
}

function linesToReseaux(lines: string[]): { label: string; url: string }[] {
  return lines
    .filter((l) => l.trim())
    .map((l) => {
      const [label = "", url = ""] = l.split("|");
      return { label: label.trim(), url: url.trim() };
    });
}

function emptyForm(): SiteConfig {
  return {
    nom: "",
    slogan: "",
    descriptionShort: "",
    adresse: "",
    adresse2: "",
    telephone: [],
    email: "",
    emailProcedures: "",
    horaires: "",
    reseaux: [],
    heroImage: "",
  };
}

export default function ParametresPage() {
  const [form, setForm] = useState<SiteConfig | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/site-data?key=settings");
        const js = await res.json();
        if (!cancelled && js?.data && typeof js.data === "object") {
          setForm({ ...emptyForm(), ...(js.data as SiteConfig) });
        } else if (!cancelled) {
          setForm({ ...emptyForm(), ...DEFAULT_SITE_CONFIG });
        }
      } catch {
        if (!cancelled) setForm({ ...emptyForm(), ...DEFAULT_SITE_CONFIG });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!form) {
    return <p className="text-sm text-slate-400">Chargement…</p>;
  }

  const set = <K extends keyof SiteConfig>(key: K, value: SiteConfig[K]) =>
    setForm((f) => (f ? { ...f, [key]: value } : f));

  const telephones = Array.isArray(form.telephone) ? form.telephone : [];
  const reseaux = Array.isArray(form.reseaux) ? form.reseaux : [];

  async function save() {
    if (!form?.nom.trim()) {
      setStatus("error");
      setMessage("Le nom de la commune est obligatoire.");
      return;
    }
    setStatus("saving");
    try {
      const res = await fetch("/api/site-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "settings", data: form }),
      });
      const js = await res.json();
      if (res.ok && js?.ok) {
        setStatus("saved");
        setMessage("Paramètres publiés sur tout le site.");
      } else {
        setStatus("error");
        setMessage(js?.error ?? "Échec de l'enregistrement.");
      }
    } catch {
      setStatus("error");
      setMessage("Erreur réseau : l'enregistrement a échoué.");
    }
  }

  const inputCls =
    "rounded-lg border border-slate-300 bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30";
  const labelCls = "block text-sm font-medium text-slate-700";

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900">Paramètres du site</h1>
      <p className="mt-1 text-sm text-slate-500">
        Identité et coordonnées affichées sur l&apos;ensemble du portail (pied de page, contact,
        démarches).
      </p>

      {status !== "idle" && (
        <div
          className={`mt-4 rounded-xl border border-slate-200 px-4 py-3 text-sm ${
            status === "saved"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : status === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-slate-200 bg-slate-50 text-slate-600"
          }`}
        >
          {status === "saving" ? "Enregistrement en cours…" : message}
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="mb-4 font-bold text-slate-900">Identité</h2>
          <div className="grid gap-4">
            <label className={labelCls}>
              Nom de la commune
              <input className={`${inputCls} mt-1.5 w-full`} value={form.nom} onChange={(e) => set("nom", e.target.value)} />
            </label>
            <label className={labelCls}>
              Slogan
              <input className={`${inputCls} mt-1.5 w-full`} value={form.slogan} onChange={(e) => set("slogan", e.target.value)} />
            </label>
            <label className={labelCls}>
              Description courte (pied de page)
              <textarea className={`${inputCls} mt-1.5 w-full`} rows={3} value={form.descriptionShort} onChange={(e) => set("descriptionShort", e.target.value)} />
            </label>
            <label className={labelCls}>
              Image de la page d&apos;accueil (chemin)
              <input className={`${inputCls} mt-1.5 w-full`} placeholder="/images/hero-ville.jpg" value={form.heroImage ?? ""} onChange={(e) => set("heroImage", e.target.value)} />
              <span className="mt-1 block text-xs text-slate-400">
                Fichier placé dans le dossier <code className="rounded bg-slate-100 px-1">public/images/</code> — ex. /images/hero-ville.jpg
              </span>
            </label>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="mb-4 font-bold text-slate-900">Coordonnées</h2>
          <div className="grid gap-4">
            <label className={labelCls}>
              Adresse
              <input className={`${inputCls} mt-1.5 w-full`} value={form.adresse} onChange={(e) => set("adresse", e.target.value)} />
            </label>
            <label className={labelCls}>
              Adresse (complément)
              <input className={`${inputCls} mt-1.5 w-full`} value={form.adresse2} onChange={(e) => set("adresse2", e.target.value)} />
            </label>
            <label className={labelCls}>
              Téléphones
              <textarea
                className={`${inputCls} mt-1.5 w-full`}
                rows={3}
                value={telephones.join("\n")}
                onChange={(e) => set("telephone", e.target.value.split("\n"))}
              />
              <span className="mt-1 block text-xs text-slate-400">Un numéro par ligne.</span>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelCls}>
                Email général
                <input className={`${inputCls} mt-1.5 w-full`} value={form.email} onChange={(e) => set("email", e.target.value)} />
              </label>
              <label className={labelCls}>
                Email démarches
                <input className={`${inputCls} mt-1.5 w-full`} value={form.emailProcedures} onChange={(e) => set("emailProcedures", e.target.value)} />
              </label>
            </div>
            <label className={labelCls}>
              Horaires
              <input className={`${inputCls} mt-1.5 w-full`} value={form.horaires} onChange={(e) => set("horaires", e.target.value)} />
            </label>
          </div>
        </section>

        <section className="card p-6 lg:col-span-2">
          <h2 className="mb-4 font-bold text-slate-900">Réseaux sociaux</h2>
          <label className={labelCls}>
            Liens (Nom|URL)
            <textarea
              className={`${inputCls} mt-1.5 w-full`}
              rows={4}
              value={reseauxToLines(reseaux).join("\n")}
              onChange={(e) => set("reseaux", linesToReseaux(e.target.value.split("\n")))}
            />
            <span className="mt-1 block text-xs text-slate-400">
              Format « Facebook|https://facebook.com/… » — un lien par ligne.
            </span>
          </label>
        </section>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button onClick={save} disabled={status === "saving"} className="btn-primary" type="button">
          {status === "saving" ? "Enregistrement…" : "Enregistrer et publier"}
        </button>
        <span className="text-xs text-slate-400">
          Modifications visibles après quelques secondes (cache court).
        </span>
      </div>
    </div>
  );
}