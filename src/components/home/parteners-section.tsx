import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconMapPin } from "@/components/icons";
import { projets as fallbackProjets, type Projet } from "@/lib/data/projets";
import { Reveal } from "@/components/widgets/reveal";

export { ProjectsTeaser as PartnersSection } from "./parteners-section";

export function ProjectsTeaser() {
  const projetsEnCours = [...fallbackProjets].filter(
    (p) => p.status === "EN COURS"
  );

  return (
    <section
      className="relative overflow-hidden bg-slate-50 py-24 sm:py-32 lg:py-40"
      aria-label="Projets en cours"
    >
      <div className="container-site">
        <Reveal>
          <Section
            label="Projets municipaux"
            title="Nos projets en cours"
            subtitle="Investissements pour l'avenir de Malika"
          />
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projetsEnCours.map((projet) => (
            <Reveal key={projet.id} delay={projet.id.length * 30}>
              <article
                className="card card-hover group relative flex h-full flex-col overflow-hidden"
              >
                {projet.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={projet.image}
                      alt={projet.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge tone="amber" className="px-2 py-1 text-xs font-semibold">
                      {projet.status}
                    </Badge>
                    <span className="text-xs text-slate-500">{projet.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 line-clamp-2">
                    <Link
                      href={`/projets/${projet.slug}`}
                      className="hover:text-primary-600"
                    >
                      {projet.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                    {projet.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      <IconMapPin className="h-3 w-3" /> {projet.location}
                    </span>
                    <Link
                      href={`/projets/${projet.slug}`}
                      className="text-primary-600 text-sm font-medium transition-colors hover:underline"
                    >
                      Voir le projet
                      <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}