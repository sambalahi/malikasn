import Link from "next/link";
import type { Projet } from "@/lib/data/projets";
import { ProjectCard } from "@/components/widgets/project-card";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight } from "@/components/icons";

const statusOrder: Record<Projet["status"], number> = {
  "EN COURS": 0,
  PLANIFIÉ: 1,
  ACHEVÉ: 2,
};

export function ProjectsSection({ projets }: { projets: Projet[] }) {
  const featured = [...projets]
    .sort((a, b) => statusOrder[a.status] - statusOrder[b.status])
    .slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="section-label">Projets &amp; réalisations</p>
              <h2 className="section-title">
                Ce que nous construisons pour Malika
              </h2>
              <p className="section-subtitle">
                Voirie, assainissement, équipements publics : suivez
                l&apos;avancement des investissements qui transforment le cadre
                de vie.
              </p>
            </div>
            <Link href="/projets" className="btn-outline shrink-0">
              Tous les projets
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((projet, i) => (
            <Reveal key={projet.slug ?? projet.id} delay={i * 80}>
              <ProjectCard projet={projet} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
