import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { DemarcheFinder } from "@/components/demarches/demarche-finder";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { services as fallbackServices } from "@/lib/data/services";
import { getCollection } from "@/lib/data/site-store";
import {
  IconCheckCircle,
  IconDocument,
  IconSearch,
} from "@/components/icons";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Mes démarches",
  description:
    "Trouvez facilement votre démarche administrative à la commune de Malika : état civil, urbanisme, fiscalité, voirie. Préparez vos pièces et suivez votre dossier en ligne.",
};

const steps = [
  {
    icon: IconSearch,
    title: "Trouvez votre démarche",
    description:
      "Recherchez par mot-clé ou filtrez par service pour identifier la bonne procédure.",
  },
  {
    icon: IconDocument,
    title: "Préparez vos pièces",
    description:
      "Consultez la liste exacte des documents, le coût et le délai avant de déposer.",
  },
  {
    icon: IconCheckCircle,
    title: "Déposez et suivez",
    description:
      "Préparez votre demande en ligne, recevez un numéro de dossier et suivez son état.",
  },
];

export default async function DemarchesListPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; service?: string }>;
}) {
  const { q, service } = await searchParams;
  const [demarches, services] = await Promise.all([
    getCollection("demarches", fallbackDemarches),
    getCollection("services", fallbackServices),
  ]);

  const safeDemarches =
    demarches.length > 0 ? demarches : fallbackDemarches;
  const safeServices = services.length > 0 ? services : fallbackServices;

  return (
    <>
      <PageHero
        title="Mes démarches"
        subtitle="Trouvez la démarche adaptée, préparez vos pièces et suivez votre dossier en ligne."
        crumbs={[{ label: "Mes démarches" }]}
      >
        <div className="flex flex-wrap gap-2">
          <span className="badge badge-white bg-white/15 text-white">
            Assistant de recherche
          </span>
          <span className="badge badge-white bg-white/15 text-white">
            Pièces à fournir
          </span>
          <span className="badge badge-white bg-white/15 text-white">
            Suivi de dossier
          </span>
        </div>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {steps.map((step, i) => (
                <div key={step.title} className="card p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                      <step.icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Étape {i + 1}
                    </span>
                  </div>
                  <h2 className="mt-3 text-sm font-bold text-slate-900">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <DemarcheFinder
              demarches={safeDemarches}
              services={safeServices}
              initialQuery={q}
              initialService={service}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
