export default function SiteLoading() {
  return (
    <div
      className="fixed inset-0 z-[200] flex min-h-screen flex-col items-center justify-center gap-5 bg-surface/95 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label="Chargement de la page"
    >
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
      <p className="text-base font-semibold text-slate-600">Chargement en cours…</p>
    </div>
  );
}