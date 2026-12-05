import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { newsCategories } from "@/lib/data/articles";
import { IconArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Vivre à Malika",
  description:
    "La vie locale de Malika : jeunesse, femmes, sport, culture, environnement et économie locale.",
};

const sections = [
  { title: "Jeunesse", href: "/vie-locale/jeunesse", desc: "Formations, emploi, sport et engagement des jeunes." },
  { title: "Femmes", href: "/vie-locale/femmes", desc: "Programmes, autonomisation et accompagnement." },
  { title: "Sport", href: "/vie-locale/sport", desc: "Les activités et équipements sportifs de la commune." },
  { title: "Culture", href: "/vie-locale/culture", desc: "Artistes, patrimoine et expressions culturelles." },
  { title: "Environnement", href: "/vie-locale/environnement", desc: "Cadre de vie, littoral, propreté et nature." },
  { title: "Économie locale", href: "/vie-locale/economie", desc: "Entrepreneuriat, marchés et commerce de proximité." },
];

export default function VieLocaleIndexPage() {
  return (
    <>
      <PageHero
        title="Vivre à Malika"
        subtitle="Jeunesse, femmes, sport, culture, environnement, économie : la vie locale dans toutes ses dimensions."
        crumbs={[{ label: "Vie locale" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <Section label="Vivre à Malika" title="Votre quotidien dans la commune" align="left" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((s, i) => (
              <Reveal key={s.href} delay={i * 60}>
                <Link href={s.href} className="card card-hover group flex h-full flex-col p-6">
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-primary-600">{s.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-slate-500">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                    Découvrir
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-3xl bg-primary px-8 py-10 text-white">
              <h2 className="text-xl font-extrabold">Initiatives citoyennes</h2>
              <p className="mt-2 max-w-2xl text-primary-100">
                Les associations, jeunes et bénévoles de Malika portent de nombreuses initiatives.
                La commune met à l&apos;honneur ces dynamiques de solidarité et de participation.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {newsCategories.slice(0, 8).map((c) => (
                  <Link
                    key={c}
                    href={`/actualites?cat=${encodeURIComponent(c)}`}
                    className="badge bg-white/15 text-white hover:bg-white/25"
                  >
                    Actualités {c.toLowerCase()}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}