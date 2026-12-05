"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Erreur d'application", error);
  }, [error]);

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-primary-600">Erreur</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Une erreur est survenue
        </h1>
        <p className="mt-4 text-slate-600">
          Le chargement de cette page a échoué. Réessayez&nbsp;; si le problème persiste, contactez
          la mairie via la page&nbsp;
          <a href="/contact" className="font-semibold text-primary-600 hover:underline">
            Contact
          </a>
          .
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}