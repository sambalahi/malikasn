import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { services as fallbackServices } from "@/lib/data/services";
import { getCollection } from "@/lib/data/site-store";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconClock, IconDocument, IconSearch } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mes démarches",
  description:
    "L'ensemble des démarches administratives de la commune de Malika : état civil, urbanisme, fiscalité. Préparez votre demande en ligne.",
};

export default async function DemarchesListPage() {
  const [demarches, services] = await Promise.all([
    getCollection("demarches", fallbackDemarches),
    getCollection("services", fallbackServices),
  ]);

  return (
    <>
      <PageHero
        title="Mes démarches"
        subtitle="Préparez et suivez vos démarches administratives auprès de la mairie de Malika."
        crumbs={[{ label: "Mes démarches" }]}
      >
        <div className="flex flex-wrap gap-2">
          <span className="badge badge-white bg-white/15 text-white">Suivi de dossier en ligne</span>
          <span className="badge badge-white bg-white/15 text-white">Numéro de dossier</span>
          <span className="badge badge-white bg-white/15 text-white">Notification</span>
        </div>
      </PageHero>

      <section className="py-14">
        <div className="container-site">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">Toutes les démarches</h2>
              <p className="mt-1 text-slate-500">
                {demarches.length} démarches disponibles en préparation en ligne.
              </p>
            </div>
            <Link href="/demarches?g=" className="btn-outline">
              <IconSearch className="h-4 w-4" />
              Rechercher une démarche
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {demarches.map((d, i) => {
              const service = services.find((s) => s.id === d.serviceId);
              return (
                <Reveal key={d.slug} delay={Math.min(i * 50, 300)}>
                  <Link href={`/demarches/${d.slug}`} className="card card-hover group flex h-full flex-col p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <Badge tone="primary">{service?.name ?? "Service municipal"}</Badge>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary">
                      {d.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{d.summary}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <IconClock className="h-3.5 w-3.5" />
                        {d.timeline}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        Voir la démarche
                        <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-3xl border border-primary/15 bg-primary-50/50 p-8 lg:p-10">
              <div className="grid items-center gap-6 lg:grid-cols-[1.5fr_1fr]">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Suivre une demande déjà déposée
                  </h2>
                  <p className="mt-2 text-slate-600">
                    Renseignez votre numéro de dossier pour connaître l&apos;état d&apos;avancement de votre
                    demande : reçue, en cours, à compléter, validée, rejetée ou terminée.
                  </p>
                </div>
                <Link href="/mes-demarches/suivi" className="btn-primary justify-center">
                  <IconDocument className="h-4 w-4" />
                  Suivre mon dossier
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}