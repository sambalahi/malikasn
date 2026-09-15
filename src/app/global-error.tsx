"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Erreur globale", error);
  }, [error]);

  return (
    <html lang="fr">
      <body style={{ backgroundColor: "#f8fafc" }}>
        <main
          style={{
            display: "flex",
            minHeight: "100vh",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <div style={{ maxWidth: 480, textAlign: "center" }}>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                color: "#004D80",
              }}
            >
              Erreur inattendue
            </p>
            <h1
              style={{
                marginTop: "0.75rem",
                fontSize: "1.875rem",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Quelque chose s&apos;est mal passé
            </h1>
            <p style={{ marginTop: "1rem", color: "#475569" }}>
              Une erreur est survenue lors de l&apos;affichage de cette page. Réessayez ou revenez
              plus tard.
            </p>
            <button
              type="button"
              onClick={reset}
              style={{
                marginTop: "1.5rem",
                borderRadius: "0.75rem",
                border: 0,
                backgroundColor: "#004D80",
                color: "#fff",
                padding: "0.75rem 1.5rem",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Réessayer
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}