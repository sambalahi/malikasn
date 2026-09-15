import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { ProjectCard } from "@/components/widgets/project-card";
import { projets as fallbackProjets, type Projet } from "@/lib/data/projets";
import { getCollection } from "@/lib/data/site-store";
import { Section } from "@/components/ui/section";
import { IconArrowRight } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Les projets de Malika",
  description:
    "Les projets de la commune de Malika : infrastructures, environnement, social, jeunesse et équipements. Suivi de l'avancement des réalisations.",
};

export default async function ProjetsPage() {
  const projets = await getCollection("projets", fallbackProjets);
  const inProgress = projets.filter((p) => p.status === "EN COURS");
  const planned = projets.filter((p) => p.status === "PLANIFIÉ");
  const done = projets.filter((p) => p.status === "ACHEVÉ");

  const renderGrid = (items: Projet[], delayBase = 0) => (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <Reveal key={p.slug ?? p.id} delay={delayBase + i * 70}>
          <ProjectCard projet={p} />
        </Reveal>
      ))}
    </div>
  );

  return (
    <>
      <PageHero
        title="Les projets de Malika"
        subtitle="Les projets et réalisations de la commune, leur localisation, leur budget et leur avancement."
        crumbs={[{ label: "Projets" }]}
      />

      <section className="py-14">
        <div className="container-site space-y-16">
          <Reveal>
            <Section label="En cours de réalisation" title="Projets en cours" align="left" />
          </Reveal>
          {renderGrid(inProgress)}

          {planned.length > 0 && (
            <>
              <Reveal>
                <Section label="À venir" title="Projets planifiés" align="left" />
              </Reveal>
              {renderGrid(planned, 100)}
            </>
          )}

          {done.length > 0 && (
            <>
              <Reveal>
                <Section label="Réalisations" title="Projets achevés" align="left" />
              </Reveal>
              {renderGrid(done, 100)}
            </>
          )}

          <Reveal>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 text-center">
              <h2 className="text-xl font-extrabold text-slate-900">
                Un projet à proposer ou un partenariat ?
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-slate-600">
                La commune de Malika est ouverte aux initiatives citoyennes et aux partenariats.
                Contactez les services municipaux pour toute proposition.
              </p>
              <Link href="/contact" className="btn-primary mt-6">
                Contacter la mairie
                <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}