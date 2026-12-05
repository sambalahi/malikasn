"use client";

import React, { useState } from "react";
import { Input, Textarea, Select } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { IconAlertTriangle, IconCheckCircle } from "@/components/icons";
import { MapWrapper } from "@/components/widgets/map-wrapper";

export const signalementCategories = [
  "Éclairage public",
  "Voirie",
  "Déchets",
  "Occupation anarchique",
  "Problème environnemental",
  "Sécurité",
  "Eau",
  "Assainissement",
  "Équipements publics",
  "Autre",
];

const categories = signalementCategories.map((c) => ({ value: `cat_${c}`, label: c }));

export function SignalementForm() {
  const [submitting, setSubmitting] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [resultCode, setResultCode] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoPath, setPhotoPath] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    category: "",
    description: "",
    location: "",
  });

  const set = (k: string, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.fullName.trim().length < 3) e.fullName = "Indiquez votre nom complet.";
    if (!/^\+?[0-9][0-9\s]{7,15}$/.test(form.phone.trim()))
      e.phone = "Numéro de téléphone valide requis.";
    if (!form.category) e.category = "Sélectionnez une catégorie.";
    if (form.description.trim().length < 10)
      e.description = "Décrivez le problème (10 caractères minimum).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);

    const payload: Record<string, unknown> = {
      ...form,
      category: form.category.replace("cat_", ""),
      email: form.email || null,
      location: form.location || null,
    };

    // Upload éventuel de la photo avant l'enregistrement du signalement.
    if (photoFile && !photoPath) {
      setUploadingPhoto(true);
      try {
        const fd = new FormData();
        fd.append("file", photoFile);
        const up = await fetch("/api/signalements/photo", { method: "POST", body: fd });
        const upData = (await up.json()) as { ok?: boolean; path?: string; error?: string };
        if (!up.ok || !upData.ok || !upData.path) {
          setSubmitError(upData.error ?? "La photo n'a pas pu être téléversée.");
          setSubmitting(false);
          setUploadingPhoto(false);
          return;
        }
        setPhotoPath(upData.path);
        payload.photo = upData.path;
      } catch {
        setSubmitError("Connexion au service impossible. Vérifiez votre réseau puis réessayez.");
        setSubmitting(false);
        setUploadingPhoto(false);
        return;
      }
      setUploadingPhoto(false);
    } else if (photoPath) {
      payload.photo = photoPath;
    }

    try {
      const res = await fetch("/api/signalements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        trackingCode?: string;
        error?: string;
      };
      if (res.ok && data.ok && data.trackingCode) {
        setResultCode(data.trackingCode);
        setSubmitting(false);
        return;
      }
      // Jamais de faux succès : si le service tombe, on le dit clairement.
      setSubmitError(
        data.error ?? "Le signalement n'a pas pu être transmis au service. Réessayez dans quelques instants.",
      );
    } catch {
      setSubmitError(
        "Connexion au service impossible. Vérifiez votre réseau puis réessayez.",
      );
    }
    setSubmitting(false);
  };

  if (resultCode) {
    return (
      <div className="card mx-auto max-w-xl p-8 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <IconCheckCircle className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-xl font-extrabold text-slate-900">Signalement enregistré</h2>
        <p className="mt-2 text-slate-600">Votre numéro de signalement&nbsp;:</p>
        <p className="mt-4 inline-block rounded-xl bg-primary px-6 py-3 text-2xl font-extrabold tracking-widest text-white">
          {resultCode}
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Statut : <strong>Signalement reçu</strong> — vous pourrez suivre son avancement.
        </p>
        <Alert variant="info" className="mt-5 text-left">
          Suivi prévu : signalement reçu → en cours d&apos;analyse → transmis au service → en
          intervention → résolu.
        </Alert>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => {
            setResultCode(null);
            setPhotoFile(null);
            setPhotoPreview(null);
            setPhotoPath(null);
          }}
        >
          Signaler un autre problème
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card mx-auto max-w-2xl p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
          <IconAlertTriangle className="h-6 w-6" />
        </span>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Signaler un problème</h2>
          <p className="mt-1 text-sm text-slate-500">
            Éclairage public, voirie, déchets, assainissement… Signalez un problème dans votre
            quartier. Vous recevrez un numéro de signalement.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {submitError && (
          <Alert variant="error" title="Transmission impossible">
            {submitError}
          </Alert>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Nom complet"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            placeholder="Votre nom et prénom"
            error={errors.fullName}
          />
          <Input
            label="Téléphone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="77 000 00 00"
            error={errors.phone}
          />
        </div>

        <Input
          label="Email (facultatif)"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          placeholder="vous@exemple.sn"
        />

        <Select
          label="Catégorie du problème"
          required
          value={form.category}
          onChange={(e) => set("category", e.target.value)}
          placeholder="Choisir une catégorie…"
          options={categories}
          error={errors.category}
        />

        <Textarea
          label="Description"
          required
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Décrivez le problème constaté (lieu, nature, fréquence…)"
          error={errors.description}
        />

        <Input
          label="Localisation"
          value={form.location}
          onChange={(e) => set("location", e.target.value)}
          placeholder="Quartier, rue, point de repère…"
        />

        <div>
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Localisation approximative</span>
          <p className="text-xs text-slate-500">
            La carte permet de situer approximativement le problème. Pour joindre une photo du
            problème constaté, adressez-la ensemble avec votre numéro de signalement aux services
            techniques (voir contact).
          </p>
        </div>

        <MapWrapper center={[14.7723, -17.3673]} height={240} zoom={12} />

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Photo du problème (facultatif — JPG, PNG, WEBP, max. 5 Mo)
          </label>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;
              if (file) {
                setPhotoFile(file);
                setPhotoPath(null);
                setPhotoPreview(URL.createObjectURL(file));
              }
            }}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white"
          />
          <p className="mt-1.5 text-xs text-slate-500">
            Sur smartphone, la caméra s&apos;ouvre automatiquement pour photographier le problème.
          </p>
          {photoPreview && (
            <div className="mt-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoPreview}
                alt="Aperçu de la photo"
                className="max-h-48 w-full rounded-xl object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setPhotoFile(null);
                  setPhotoPreview(null);
                  setPhotoPath(null);
                }}
                className="mt-2 text-xs font-semibold text-red-600 hover:underline"
              >
                Retirer la photo
              </button>
            </div>
          )}
        </div>

        <Button type="submit" loading={submitting || uploadingPhoto} fullWidth size="lg">
          Envoyer le signalement
        </Button>

        <p className="text-center text-xs text-slate-400">
          Votre signalement est orienté vers le service compétent et consultable via le suivi
          public en ligne.
        </p>
      </div>
    </form>
  );
}