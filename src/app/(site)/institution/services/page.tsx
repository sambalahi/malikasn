import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Alert } from "@/components/ui/alert";
import { Section } from "@/components/ui/section";
import { organigrammeDirectorates } from "@/lib/data/institution";
import { services as fallbackServices } from "@/lib/data/services";
import { getCollection } from "@/lib/data/site-store";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconBuilding } from "@/components/icons";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Services municipaux",
  description:
    "Les services municipaux de la commune de Malika : divisions, bureaux, rôles et fiches détaillées.",
};

export default async function ServicesMunicipauxPage() {
  const services = await getCollection("services", fallbackServices);

  return (
    <>
      <PageHero
        title="Services municipaux"
        subtitle="Retrouvez le rôle de chaque division, service et bureau de la mairie de Malika."
        crumbs={[{ label: "Institution", href: "/institution" }, { label: "Services municipaux" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <Section
              label="Qui fait quoi ?"
              title="Les divisions, services et bureaux"
              subtitle="Chaque service du portail est rattaché à une division et a un rôle précis. Cliquez sur un service pour ouvrir sa fiche complète."
            />
          </Reveal>

          <div className="space-y-6">
            {organigrammeDirectorates.map((div, i) => (
              <Reveal key={div.id} delay={i * 60}>
                <div className="card overflow-hidden">
                  <div className="flex items-center gap-4 bg-gradient-to-r from-primary to-primary-900 px-6 py-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                      <IconBuilding className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-primary-100">
                        Division {String(i + 1).padStart(2, "0")}
                      </p>
                      <h2 className="text-lg font-extrabold text-white">{div.name}</h2>
                    </div>
                  </div>
                  <p className="border-b border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                    {div.mission}
                  </p>

                  <ul className="divide-y divide-slate-100">
                    {div.units.map((unit) => {
                      const unitServices = unit.services
                        .map((id) => services.find((s) => s.id === id))
                        .filter((s): s is NonNullable<typeof s> => Boolean(s));
                      return (
                        <li key={unit.id} className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-start">
                          {unit.head && (
                            <Avatar
                              name={unit.head.name}
                              seed={`${div.id}-${unit.id}`}
                              photo={unit.head.photo}
                              size="md"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-slate-900">{unit.name}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">{unit.role}</p>
                            {unit.head && (
                              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary-600">
                                {unit.head.title} · {unit.head.name}
                              </p>
                            )}
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {unitServices.map((s) => (
                                <Link
                                  key={s.id}
                                  href={`/services/${s.id}`}
                                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-primary hover:text-white"
                                >
                                  {s.name}
                                  <IconArrowRight className="h-3 w-3" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="rounded-2xl border border-primary/20 bg-primary-50/60 p-6 text-center sm:p-8">
              <Badge tone="accent">Guichet unique</Badge>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-700">
                En cas de doute sur le service à contacter, préparez votre demande ou signalez un
                problème : la mairie vous orientera vers la bonne division.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <a href="/mes-demarches" className="btn-secondary text-sm">Mes démarches</a>
                <a href="/signalement" className="btn-secondary text-sm">Signaler un problème</a>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-6">
            <Alert variant="info">
              L&apos;organisation des services peut évoluer avec la structuration des divisions
              communales. Chaque fiche présente les missions, les principaux responsables et les
              démarches associées du service.
            </Alert>
          </Reveal>
        </div>
      </section>
    </>
  );
}