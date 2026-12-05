import Link from "next/link";
import type { ReactNode } from "react";
import { ServiceCard } from "@/components/widgets/service-card";
import { HomeDemarcheSearch } from "@/components/home/demarche-search";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight } from "@/components/icons";
import type { Demarche } from "@/lib/data/demarches";
import { services as fallbackServices } from "@/lib/data/services";

const priority = [
  "etat-civil",
  "urbanisme",
  "fiscalite",
  "voirie",
  "paiement",
  "reclamations",
  "legalisations",
  "marches-occupations",
];

export function ServicesSection({
  services,
  demarches,
}: {
  services: typeof fallbackServices;
  demarches: Demarche[];
}): ReactNode {
  const ordered = [...services].sort((a, b) => {
    const rankA = priority.indexOf(a.id);
    const rankB = priority.indexOf(b.id);
    return (rankA === -1 ? 99 : rankA) - (rankB === -1 ? 99 : rankB);
  });
  const featured = ordered.slice(0, 8);

  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="section-label">Services aux citoyens</p>
              <h2 className="section-title">Vos démarches, simplement</h2>
              <p className="section-subtitle">
                État civil, urbanisme, fiscalité, voirie : retrouvez les services
                municipaux et le détail de chaque procédure, sans vous déplacer.
              </p>
            </div>
            <Link href="/services" className="btn-outline shrink-0">
              Tous les services
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="rounded-2xl border border-primary/15 bg-primary-50/60 p-5 sm:p-6">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary-600">
                  Assistant démarche
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  Que souhaitez-vous faire ?
                </h3>
              </div>
              <p className="text-sm text-slate-500">
                Trouvez la bonne démarche en quelques secondes.
              </p>
            </div>

            <HomeDemarcheSearch demarches={demarches} services={services} />
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s, i) => (
            <Reveal key={s.id} delay={Math.min(i * 55, 300)}>
              <ServiceCard slug={s.id} name={s.name} description={s.description} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
