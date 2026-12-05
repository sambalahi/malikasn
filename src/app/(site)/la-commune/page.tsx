import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { quartiers, chiffresCles, geographie, histoire } from "@/lib/data/commune";
import {
  IconArrowRight,
  IconBook,
  IconBuilding,
  IconCalendar,
  IconChart,
  IconGlobe,
  IconHistory,
  IconLayers,
  IconMap,
  IconMapPin,
  IconUsers,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "La Commune",
  description:
    "Présentation de la commune de Malika (département de Keur Massar, région de Dakar) : histoire, géographie, quartiers, données clés et patrimoine.",
};

const pages = [
  {
    title: "Mot du Maire",
    desc: "Le message du Maire de Malika aux citoyens.",
    href: "/la-commune/mot-du-maire",
    icon: IconBuilding,
  },
  {
    title: "Présentation",
    desc: "Malika : une commune moderne du département de Keur Massar.",
    href: "/la-commune",
    icon: IconGlobe,
  },
  {
    title: "Histoire",
    desc: "Découvrez l'histoire du terroir de Malika.",
    href: "/la-commune/histoire",
    icon: IconHistory,
  },
  {
    title: "Situation géographique",
    desc: "Localisation, limites et environnement de la commune.",
    href: "/la-commune/geographie",
    icon: IconMap,
  },
  {
    title: "Données clés",
    desc: "Les chiffres officiels de la commune de Malika.",
    href: "/la-commune/chiffres-cles",
    icon: IconChart,
  },
  {
    title: "Quartiers",
    desc: "Les quartiers qui composent la commune.",
    href: "/la-commune/quartiers",
    icon: IconLayers,
  },
  {
    title: "Patrimoine & environnement",
    desc: "Richesses naturelles et patrimoniales du territoire.",
    href: "/decouvrir-malika",
    icon: IconMapPin,
  },
  {
    title: "Institution municipale",
    desc: "Le Maire, le Conseil municipal et les services.",
    href: "/institution",
    icon: IconUsers,
  },
];

export default function LaCommunePage() {
  return (
    <>
      <PageHero
        title="La Commune de Malika"
        subtitle="Une commune moderne du département de Keur Massar, dans la région de Dakar, au service de sa population."
        crumbs={[{ label: "La Commune" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <Section
              label="Présentation"
              title="Malika, un territoire en pleine dynamique"
              align="left"
            />
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="space-y-5 text-[17px] leading-relaxed text-slate-600">
                <p>
                  <strong className="text-slate-900">Malika</strong> est une commune de la région
                  de Dakar, rattachée au département de{" "}
                  <strong className="text-slate-900">Keur Massar</strong>. Comme de nombreuses
                  communes de la grande banlieue de Dakar, elle connaît une dynamique urbaine
                  et démographique soutenue.
                </p>
                <p>
                  La municipalité porte une ambition claire : offrir à chaque habitant un service
                  public local plus proche, plus accessible et plus numérique, dans le cadre d&apos;une
                  gestion transparente et participative.
                </p>
                <p>
                  Le territoire se distingue par ses ressources naturelles — dont son littoral et
                  le lac de Wouye —, sa vie de quartier, sa jeunesse et la vitalité de ses
                  associations et acteurs économiques.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card p-6">
                <h3 className="text-lg font-bold text-slate-900">Données essentielles</h3>
                <dl className="mt-4 space-y-4">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Région
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-800">{geographie.region}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Département
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-800">{geographie.departement}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Superficie
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-800">{chiffresCles.superficie}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Population
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-800">{chiffresCles.population}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <Section label="Explorer" title="Tout sur la Commune" align="left" />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pages.map((p, i) => (
              <Reveal key={p.href} delay={i * 60}>
                <Link href={p.href} className="card card-hover group flex h-full flex-col p-6">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-white">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-slate-500">{p.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                    Consulter
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}