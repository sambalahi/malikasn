"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input, Textarea, Select, Checkbox } from "@/components/ui/form";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { IconArrowRight, IconCheckCircle } from "@/components/icons";
import { services as staticServices } from "@/lib/data/services";

interface ServiceOption {
  id: string;
  name: string;
}

export function DemandeForm({ preSelected }: { preSelected?: string }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ code: string; submitted: boolean } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [availableServices, setAvailableServices] = useState<ServiceOption[]>(staticServices);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    serviceSlug: preSelected ?? "",
    serviceName: "",
    fullName: "",
    phone: "",
    email: "",
    description: "",
    consent: false,
  });

  // La liste des services est le reflet de la base de données
  // (replis sur les données statiques si l'API est indisponible).
  useEffect(() => {
    let cancelled = false;
    fetch("/api/site-data?key=services")
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { ok?: boolean; data?: ServiceOption[] } | null) => {
        if (cancelled || !body?.data || !Array.isArray(body.data) || body.data.length === 0) return;
        setAvailableServices(body.data);
      })
      .catch(() => {
        // offline : on conserve la liste statique
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const service = availableServices.find((s) => s.id === form.serviceSlug);

  const set = (k: string, v: unknown) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.serviceSlug) e.serviceSlug = "Sélectionnez un service.";
    if (form.fullName.trim().length < 3) e.fullName = "Indiquez votre nom complet.";
    if (!/^\+?[0-9][0-9\s]{7,15}$/.test(form.phone.trim()))
      e.phone = "Indiquez un numéro de téléphone valide.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Adresse email invalide.";
    if (!form.consent) e.consent = "L'acceptation est nécessaire pour traiter votre demande.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);

    const payload = {
      serviceSlug: form.serviceSlug,
      serviceName: service?.name ?? form.serviceSlug,
      fullName: form.fullName,
      phone: form.phone,
      email: form.email || null,
      description: form.description || null,
    };

    try {
      const res = await fetch("/api/demandes", {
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
        setResult({ code: data.trackingCode, submitted: true });
        setSubmitting(false);
        return;
      }
      // Jamais de faux succès : si le service tombe, on le dit clairement.
      setSubmitError(
        data.error ?? "La demande n'a pas pu être transmise au service. Réessayez dans quelques instants.",
      );
    } catch {
      setSubmitError(
        "Connexion au service impossible. Vérifiez votre réseau puis réessayez.",
      );
    }
    setSubmitting(false);
  };

  if (result) {
    return (
      <div className="card mx-auto max-w-xl p-8 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <IconCheckCircle className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-xl font-extrabold text-slate-900">Demande enregistrée</h2>
        <p className="mt-2 text-slate-600">
          Votre demande a bien été préparée. Conservez votre numéro de dossier&nbsp;:
        </p>
        <p className="mt-4 inline-block rounded-xl bg-primary px-6 py-3 text-2xl font-extrabold tracking-widest text-white">
          {result.code}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            onClick={() => {
              setResult(null);
              setForm({ serviceSlug: "", serviceName: "", fullName: "", phone: "", email: "", description: "", consent: false });
            }}
          >
            Préparer une autre demande
          </Button>
          <Button variant="secondary" onClick={() => router.push("/mes-demarches/suivi")}>
            Suivre mon dossier
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card mx-auto max-w-2xl p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-slate-900">Préparer une demande</h2>
        <p className="mt-1 text-sm text-slate-500">
          Remplissez le formulaire pour préparer votre démarche auprès de la mairie de Malika.
        </p>

        {submitError && (
          <Alert variant="error" title="Transmission impossible" className="mt-6">
            {submitError}
          </Alert>
        )}

      <div className="mt-6 space-y-5">
        <Select
          label="Service concerné"
          required
          value={form.serviceSlug}
          onChange={(e) => set("serviceSlug", e.target.value)}
          placeholder="Sélectionnez un service…"
          error={errors.serviceSlug}
          options={availableServices.map((s) => ({ value: s.id, label: s.name }))}
        />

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
          hint="Permet d'être notifié du suivi de votre demande."
          error={errors.email}
        />

        <Textarea
          label="Description de votre demande"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Décrivez votre besoin…"
        />

        <div>
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Pièces justificatives</span>
          <p className="text-xs text-slate-500">
            Vous fournirez les pièces justificatives (pièce d&apos;identité, justificatif de domicile,
            actes d&apos;état civil…) lors de votre passage au guichet du service concerné. La liste
            précise figure sur la fiche du service.
          </p>
        </div>

        <Checkbox
          required
          checked={form.consent}
          onChange={(e) => set("consent", e.target.checked)}
          label="J'accepte que mes informations soient utilisées pour le traitement de ma demande dans le cadre prévu par la politique de confidentialité."
        />
        {errors.consent && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {errors.consent}
          </p>
        )}

        <Button type="submit" disabled={submitting} fullWidth size="lg">
          {submitting ? "Enregistrement…" : "Envoyer ma demande"}
          {!submitting && <IconArrowRight className="h-4 w-4" />}
        </Button>

        <p className="text-center text-xs text-slate-400">
          Votre demande est transmise au service concerné avec accusé de réception. Le suivi en
          ligne vous permet de connaître son avancement à tout moment.
        </p>
      </div>
    </form>
  );
}