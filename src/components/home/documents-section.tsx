import Link from "next/link";
import type { DocumentItem } from "@/lib/data/documents";
import { DocumentCard } from "@/components/widgets/document-card";
import { Reveal } from "@/components/widgets/reveal";
import {
  IconArrowRight,
  IconBriefcase,
  IconChart,
  IconDocument,
  IconScale,
} from "@/components/icons";

const transparencyLinks = [
  {
    label: "Budget communal",
    description: "Recettes, dépenses et exécution budgétaire",
    href: "/transparence/budget",
    icon: IconChart,
  },
  {
    label: "Délibérations",
    description: "Les décisions du Conseil municipal",
    href: "/transparence/deliberations",
    icon: IconDocument,
  },
  {
    label: "Arrêtés municipaux",
    description: "Les actes réglementaires de la commune",
    href: "/transparence/arretes",
    icon: IconScale,
  },
  {
    label: "Marchés publics",
    description: "Appels d'offres et attributions",
    href: "/transparence/marches-publics",
    icon: IconBriefcase,
  },
];

export function DocumentsSection({ documents }: { documents: DocumentItem[] }) {
  const recent = [...documents]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="section-label">Transparence</p>
              <h2 className="section-title">Documents et publications</h2>
              <p className="section-subtitle">
                Budgets, délibérations, arrêtés et marchés publics : consultez
                les actes officiels de la municipalité.
              </p>
            </div>
            <Link
              href="/transparence/documents"
              className="btn-outline shrink-0"
            >
              Tous les documents
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((doc, i) => (
            <Reveal key={doc.id} delay={i * 70}>
              <DocumentCard doc={doc} />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {transparencyLinks.map((item, i) => (
            <Reveal key={item.href} delay={120 + i * 60}>
              <Link
                href={item.href}
                className="card card-hover flex h-full items-start gap-3 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    {item.label}
                    <IconArrowRight className="h-3.5 w-3.5 text-slate-300" />
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
