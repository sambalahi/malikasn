"use client";

import React, { useState } from "react";
import { Input, Textarea, Select, Checkbox } from "@/components/ui/form";
import { IconArrowRight, IconCheckCircle } from "@/components/icons";

const topics = [
  { value: "information", label: "Demande d'information" },
  { value: "etat-civil", label: "État civil" },
  { value: "demarche", label: "Suivi d'une démarche" },
  { value: "signalement", label: "Signalement d'un problème" },
  { value: "evenement", label: "Proposer un événement" },
  { value: "autre", label: "Autre demande" },
];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      topic: String(formData.get("topic") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    };
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const js = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(js?.error ?? "Une erreur est survenue. Réessayez.");
      } else {
        setSent(true);
      }
    } catch {
      setError("Service momentanément indisponible. Réessayez dans quelques instants.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent)
    return (
      <div className="card flex flex-col items-center gap-4 p-12 text-center">
        <IconCheckCircle className="h-12 w-12 text-green-600" />
        <h2 className="text-xl font-extrabold text-slate-900">Message envoyé</h2>
        <p className="max-w-md text-slate-600">
          Votre message a bien été transmis aux services de la commune. Une réponse vous sera
          adressée à l&apos;adresse indiquée.
        </p>
        <button onClick={() => setSent(false)} className="btn-secondary mt-2 text-sm">
          Envoyer un autre message
        </button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-8">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900">Nous écrire</h2>
        <p className="mt-1 text-sm text-slate-500">
          Les champs marqués d&apos;un astérisque (*) sont obligatoires.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="Nom et prénom" name="name" required placeholder="Votre nom" />
        <Input label="Email" name="email" type="email" required placeholder="vous@exemple.com" />
      </div>
      <Select
        label="Objet de la demande"
        name="topic"
        required
        options={topics}
      />
      <Textarea
        label="Votre message"
        name="message"
        required
        placeholder="Décrivez votre demande…"
        className="min-h-[140px]"
      />
      {/* Champ anti-spam invisible (honeypot) */}
      <div className="hidden" aria-hidden="true">
        <Input label="Website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <Checkbox
        label="J'accepte que mes informations soient utilisées pour traiter ma demande, conformément à la politique de confidentialité."
        required
      />
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
      <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
        {submitting ? "Envoi en cours…" : "Envoyer le message"}
        {!submitting && <IconArrowRight className="h-4 w-4" />}
      </button>
    </form>
  );
}