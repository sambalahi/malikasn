import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { DocumentSearch } from "@/components/transparency/document-search";
import { Alert } from "@/components/ui/alert";
import {
  IconArrowRight,
  IconChart,
  IconDocument,
  IconGavel,
  IconScale,
  IconTruck,
  IconUsers,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Transparence",
  description:
    "La transparence de la commune de Malika : budget, délibérations, arrêtés, décisions, rapports, marchés publics et documents officiels en libre consultation.",
};

const rubrics = [
  {
    title: "Budget communal",
    desc: "Budgets primitifs, comptes administratifs et actes budgétaires.",
    href: "/transparence/budget",
    icon: IconChart,
  },
  {
    title: "Délibérations",
    desc: "Les décisions du Conseil municipal.",
    href: "/transparence/deliberations",
    icon: IconGavel,
  },
  {
    title: "Arrêtés",
    desc: "Les actes réglementaires du Maire.",
    href: "/transparence/arretes",
    icon: IconScale,
  },
  {
    title: "Marchés publics",
    desc: "Avis, appels d'offres et attributions.",
    href: "/transparence/marches-publics",
    icon: IconTruck,
  },
  {
    title: "Rapports",
    desc: "Rapports d'activités et documents de gestion.",
    href: "/transparence/rapports",
    icon: IconUsers,
  },
  {
    title: "Documents officiels",
    desc: "L'ensemble du fonds documentaire communal.",
    href: "/transparence/documents",
    icon: IconDocument,
  },
];

export default function TransparencePage() {
  return (
    <>
      <PageHero
        title="Transparence"
        subtitle="La transparence de la gestion municipale renforce la confiance citoyenne. Budgets, actes et documents sont publiés ici."
        crumbs={[{ label: "Transparence" }]}
      >
        <span className="badge bg-white/15 text-white">Engagement : publication des actes</span>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rubrics.map((r, i) => (
              <Reveal key={r.href} delay={i * 60}>
                <Link href={r.href} className="card card-hover group flex h-full flex-col p-6">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-white">
                    <r.icon className="h-6 w-6" />
                  </span>
                  <h2 className="font-bold text-slate-900">{r.title}</h2>
                  <p className="mt-1.5 flex-1 text-sm text-slate-500">{r.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                    Consulter
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-3xl bg-slate-50 p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary-600 shadow-sm">
                  <IconDocument className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">Moteur de recherche documentaire</h2>
                  <p className="text-sm text-slate-500">
                    Recherchez dans l&apos;ensemble des documents publiés par la commune.
                  </p>
                </div>
              </div>
              <DocumentSearch />
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <Alert variant="info" title="Un espace unique de consultation">
              Budgets, délibérations, arrêtés, rapports, marchés publics et documents officiels de la
              commune de Malika sont regroupés dans cet espace, consultables et téléchargeables en
              toute transparence.
            </Alert>
          </Reveal>
        </div>
      </section>
    </>
  );
}