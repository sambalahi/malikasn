import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Alert } from "@/components/ui/alert";
import { DocumentCard } from "@/components/widgets/document-card";
import { getCollection } from "@/lib/data/site-store";
import { documents as documentsFallback } from "@/lib/data/documents";
import type { BudgetLine } from "@/lib/content-mapper";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Budget communal",
  description:
    "Le budget communal de Malika : prévisions (budgets primitifs) et exécutions, par chapitre et par ligne.",
};

const fmtFCFA = (n: number) =>
  new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(n) + " FCFA";

const SECTION_LABELS: Record<string, string> = {
  FONCTIONNEMENT: "Fonctionnement",
  INVESTISSEMENT: "Investissement",
};
const DIRECTION_LABELS: Record<string, string> = {
  RECETTES: "Recettes",
  DEPENSES: "Dépenses",
};

function rate(realise: number, prevu: number): number {
  if (!prevu || !Number.isFinite(prevu)) return 0;
  return Math.min(100, Math.round((realise / prevu) * 100));
}

function LinesTable({
  lines,
  direction,
}: {
  lines: BudgetLine[];
  direction: "RECETTES" | "DEPENSES";
}) {
  const total = lines.reduce((acc, l) => acc + (l.direction === direction ? l.prevu : 0), 0);
  const totalRealise = lines.reduce((acc, l) => acc + (l.direction === direction ? l.realise : 0), 0);
  const totalRate = rate(totalRealise, total);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4">
        <h3 className="font-extrabold text-slate-900">{DIRECTION_LABELS[direction]}</h3>
        <p className="text-sm text-slate-500">
          Total : <span className="font-bold text-slate-800">{fmtFCFA(total)}</span>
        </p>
      </div>
      {lines.filter((l) => l.direction === direction).length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-slate-400">
          Aucune ligne renseignée pour ce volet.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {lines
            .filter((l) => l.direction === direction)
            .map((l) => (
              <li key={l.id} className="px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-800">{l.line}</p>
                    <p className="text-xs text-slate-400">
                      Prévision : {fmtFCFA(l.prevu)} · Réalisé : {fmtFCFA(l.realise)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                      totalRate >= 100 ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {rate(l.realise, l.prevu)} % exécuté
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${rate(l.realise, l.prevu)}%` }}
                  />
                </div>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}

export default async function BudgetPage() {
  const [budget, docs] = await Promise.all([
    getCollection<BudgetLine[]>("budget", []),
    getCollection<typeof documentsFallback>("documents", documentsFallback),
  ]);
  const budgetDocs = docs.filter((d) => d.category === "Budget");
  const years = [...new Set(budget.map((l) => l.year))].sort((a, b) => b - a);

  return (
    <>
      <PageHero
        title="Budget communal"
        subtitle="Prévisions et exécutions budgétaires par chapitre, publiées par la municipalité de Malika."
        crumbs={[{ label: "Transparence", href: "/transparence" }, { label: "Budget communal" }]}
      />
      <section className="py-14">
        <div className="container-site">
          {years.length === 0 ? (
            <Reveal>
              <div className="rounded-2xl border border-dashed border-slate-300 p-16 text-center">
                <p className="text-lg font-semibold text-slate-700">Information à venir</p>
                <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">
                  Les tableaux du budget communal seront publiés ici dès leur validation par le
                  Conseil municipal. La commune s&apos;engage à présenter des chiffres officiels et
                  vérifiables.
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="space-y-10">
              {years.map((year) => {
                const yearLines = budget.filter((l) => l.year === year);
                return (
                  <div key={year}>
                    <div className="mb-4 flex items-center gap-3">
                      <h2 className="text-2xl font-extrabold text-slate-900">Année {year}</h2>
                      <span className="badge bg-primary-50 text-primary">Budget primitif</span>
                    </div>
                    <div className="grid gap-6 lg:grid-cols-2">
                      {(["FONCTIONNEMENT", "INVESTISSEMENT"] as const).map((section) => (
                        <div key={section}>
                          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">
                            {SECTION_LABELS[section]}
                          </p>
                          <div className="space-y-4">
                            <LinesTable lines={yearLines} direction="RECETTES" />
                            <LinesTable lines={yearLines} direction="DEPENSES" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {budgetDocs.length > 0 && (
            <>
              <h2 className="mt-14 text-xl font-extrabold text-slate-900">
                Actes budgétaires et documents
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {budgetDocs.map((d) => (
                  <DocumentCard key={d.id} doc={d} />
                ))}
              </div>
            </>
          )}

          <Alert variant="info" className="mt-10">
            Chiffres publiés à titre indicatif et conformes aux actes budgétaires de la commune.
            Une version consolidée (budget primitif, budget rectificatif, compte administratif)
            est disponible auprès du Secrétariat général.
          </Alert>
        </div>
      </section>
    </>
  );
}