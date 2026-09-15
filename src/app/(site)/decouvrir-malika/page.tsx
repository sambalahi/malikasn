import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { Tabs } from "@/components/ui/tabs";
import {
  IconArrowRight,
  IconLandscape,
  IconSun,
  IconTree,
  IconWater,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Découvrir Malika",
  description:
    "Découvrir Malika : Malika Plage, le lac Wouye, le patrimoine, la culture, les espaces naturels et la gastronomie locale.",
};

const spots = [
  {
    title: "Malika Plage",
    icon: IconSun,
    desc: "Le littoral de Malika offre un cadre naturel remarquable. Sa préservation est une priorité pour la commune et les associations locales.",
    points: ["Bordure littorale de la commune", "Actions de nettoyage régulières", "Espace à valoriser"],
  },
  {
    title: "Lac Wouye",
    icon: IconWater,
    desc: "Le lac de Wouye constitue un patrimoine naturel et culturel du territoire de Malika, au cœur de la mémoire locale.",
    points: ["Patrimoine naturel local", "Riche d'histoire collective"],
  },
  {
    title: "Espaces et quartiers",
    icon: IconTree,
    desc: "Les quartiers de Malika respirent une vie de proximité faite de solidarité, d'économie locale et d'espaces de vie partagés.",
    points: ["Vie associative dynamique", "Marchés et commerce de proximité", "Jeunesse engagée"],
  },
];

export default function DecouvrirMalikaPage() {
  return (
    <>
      <PageHero
        title="Découvrir Malika"
        subtitle="Plage, lac, patrimoine, culture et gastronomie : explorez le territoire de la commune."
        crumbs={[{ label: "Découvrir Malika" }]}
      />

      <section className="py-16">
        <div className="container-site space-y-16">
          <Reveal>
            <Section label="Le territoire" title="Les richesses de Malika" align="left" />
            <div className="grid gap-6 md:grid-cols-3">
              {spots.map((s) => (
                <div key={s.title} className="card card-hover h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h2 className="mt-4 text-xl font-extrabold text-slate-900">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <Tabs
              tabs={[
                {
                  id: "patrimoine",
                  label: "Patrimoine & culture",
                  content: (
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="card p-7">
                        <h3 className="font-bold text-slate-900">Patrimoine</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          Le patrimoine de Malika est constitué de ses traditions, de sa mémoire
                          collective et de ses expressions culturelles. La commune valorisera
                          progressivement ses sites et récits patrimoniaux.
                        </p>
                      </div>
                      <div className="card p-7">
                        <h3 className="font-bold text-slate-900">Culture & événements</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          Chants, danses, contes et gastronomie : les artistes et associations
                          de Malika animent le territoire. Consultez l&apos;agenda municipal pour les
                          prochains rendez-vous.
                        </p>
                        <Link href="/agenda" className="btn-secondary mt-4 text-sm">
                          Voir l&apos;agenda
                        </Link>
                      </div>
                    </div>
                  ),
                },
                {
                  id: "gastronomie",
                  label: "Gastronomie",
                  content: (
                    <div className="card p-7">
                      <h3 className="font-bold text-slate-900">Saveurs locales</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        La cuisine locale de Malika reflète la richesse culinaire sénégalaise.
                        Marchés et restaurants de quartier offrent les produits et plats du
                        terroir. La commune mettra en avant l&apos;initiative gastronomique locale.
                      </p>
                    </div>
                  ),
                },
                {
                  id: "nature",
                  label: "Espaces naturels",
                  content: (
                    <div className="card p-7">
                      <h3 className="font-bold text-slate-900">Préserver les espaces naturels</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Littoral et espaces naturels de Malika : la commune s&apos;engage pour leur
                        protection et leur valorisation, en lien avec les campagnes de
                        sensibilisation environnementale.
                      </p>
                      <Link href="/vie-locale/environnement" className="btn-secondary mt-4 text-sm">
                        Environnement
                      </Link>
                    </div>
                  ),
                },
              ]}
            />
          </Reveal>

          <Reveal>
            <div className="rounded-3xl bg-gradient-to-r from-primary to-primary-700 p-10 text-white">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div>
                  <h2 className="text-2xl font-extrabold">Envie de visiter Malika ?</h2>
                  <p className="mt-2 max-w-xl text-primary-100">
                    Le territoire se découvre au fil des quartiers, du littoral et des rendez-vous
                    communautaires. La mairie vous renseigne.
                  </p>
                </div>
                <Link href="/contact" className="btn bg-white text-primary hover:bg-slate-50">
                  Se renseigner
                  <IconArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}