"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/admin";
import { Input } from "@/components/ui/form";
import { IconArrowRight, IconLock, IconShield } from "@/components/icons";

export default function AdminLoginPage() {
  const { session, hydrated, login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    if (hydrated && session) router.replace("/admin/dashboard");
  }, [hydrated, session, router]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    void (async () => {
      const res = await login(email.trim(), password);
      setSubmitting(false);
      if ("error" in res && res.error) {
        setError(res.error);
      } else {
        router.push("/admin/dashboard");
      }
    })();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-night-950 px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-2xl font-extrabold text-white">
            M
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-white">
            Administration — Malika
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Accès réservé aux services municipaux
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-surface p-8 shadow-2xl">
          <div className="space-y-5">
            <Input
              label="Adresse email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@malika.sn"
              required
              autoComplete="username"
            />
            <Input
              label="Mot de passe"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                {error}
              </p>
            )}
            <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
              {submitting ? "Connexion…" : "Se connecter"}
              {!submitting && <IconArrowRight className="h-4 w-4" />}
            </button>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
            <p className="flex items-center gap-1.5 font-bold text-slate-600">
              <IconLock className="h-3.5 w-3.5" /> Accès sécurisé
            </p>
            <p className="mt-1.5">
              Utilisez le compte administrateur créé lors de l&apos;initialisation de la base de
              données. Ses identifiants sont gérés par les services municipaux.
            </p>
            <p className="mt-2 flex items-start gap-1.5 text-slate-400">
              <IconShield className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Accès réservé aux agents habilités de la commune de Malika.
            </p>
          </div>
        </form>

        <p className="mt-4 text-center">
          <Link href="/" className="text-sm text-slate-400 underline hover:text-white">
            Retour au site public
          </Link>
        </p>
      </div>
    </div>
  );
}