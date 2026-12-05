import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { projets as fallbackProjets } from "@/lib/data/projets";
import { getCollection } from "@/lib/data/site-store";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/widgets/reveal";
import { Alert } from "@/components/ui/alert";
import { IconMapPin, IconMegaphone, IconMoney, IconUser } from "@/components/icons";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const projets = await getCollection("projets", fallbackProjets);
  const p = projets.find((x) => x.slug === slug);
  return {
    title: p?.title ?? "Projet",
    description: p?.description,
  };
}

const statusTone = { PLANIFIÉ: "primary", "EN COURS": "amber", ACHEVÉ: "green" } as const;

export default async function ProjetDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projets = await getCollection("projets", fallbackProjets);
  const p = projets.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <PageHero
        title={p.title}
        subtitle={p.description}
        crumbs={[{ label: "Projets", href: "/projets" }, { label: p.title }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone={statusTone[p.status]}>{p.status}</Badge>
          <span className="badge bg-white/15 text-white">{p.category}</span>
        </div>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            {p.image && (
              <Reveal>
                <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-lg">
                  <Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 100vw, 900px" className="object-cover" priority />
                </div>
              </Reveal>
            )}

            <Reveal>
              <h2 className="text-2xl font-extrabold text-slate-900">Présentation du projet</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{p.description}</p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className="mb-4 text-xl font-extrabold text-slate-900">Avancement</h2>
              <div className="card p-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">Taux de réalisation</span>
                  <span className="text-xl font-extrabold text-primary-600">{p.progress}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-primary-500 transition-all" style={{ width: `${p.progress}%` }} />
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  Calendrier prévisionnel : <strong className="text-slate-700">{p.timeline}</strong>
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-10">
              <Alert variant="info" title="Suivi du projet">
                Les financements et les partenaires du projet sont détaillés par la municipalité
                lors de la publication officielle des étapes.
              </Alert>
            </Reveal>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <div className="card p-6">
                <h2 className="font-bold text-slate-900">Informations du projet</h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconMapPin className="h-4 w-4" /> Localisation
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-700">{p.location}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconMoney className="h-4 w-4" /> Budget
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-700">{p.budget}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconUser className="h-4 w-4" /> Responsable
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-700">{p.supervisor}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconMegaphone className="h-4 w-4" /> Partenaires
                    </dt>
                    <dd className="mt-1">
                      <ul className="space-y-1">
                        {p.partners.map((part) => (
                          <li key={part} className="text-slate-600">• {part}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="card bg-primary-50/60 p-6">
                <h3 className="font-bold text-slate-900">Questions sur ce projet ?</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Contactez le service concerné via la mairie de Malika.
                </p>
                <a href="/contact" className="btn-primary mt-4 w-full text-sm">Contacter</a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}