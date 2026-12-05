import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Quote } from "@/components/ui/quote";

export const metadata: Metadata = {
  title: "Mot du Maire",
  description:
    "Le message du Maire de la commune de Malika à la population : engagements et vision municipale.",
};

export default function MotDuMairePage() {
  return (
    <>
      <PageHero
        title="Mot du Maire"
        subtitle="La parole de l'édile et l'engagement de l'équipe municipale au service de la population."
        crumbs={[{ label: "La Commune", href: "/la-commune" }, { label: "Mot du Maire" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="space-y-5 text-[17px] leading-relaxed text-slate-600">
              <Quote>
                &ldquo;Malika, au service de la population. Ensemble, construisons une commune
                moderne, solidaire et tournée vers l&apos;avenir.&rdquo;
              </Quote>
              <p>
                Chers habitants de Malika, c&apos;est avec fierté et détermination que l&apos;équipe
                municipale travaille chaque jour à améliorer votre cadre de vie et la qualité des
                services publics de la commune.
              </p>
              <p>
                Notre action se concentre sur des priorités concrètes : des services publics de
                proximité, des infrastructures au profit des quartiers, la jeunesse et les femmes,
                le sport, la culture ainsi que la protection de notre environnement.
              </p>
              <p>
                La transparence et le dialogue citoyen guident notre gestion. Ce portail est la
                vitrine de cette démarche : vous y trouverez l&apos;information municipale, vos services
                et démarches, ainsi que les projets en cours dans votre commune.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card sticky top-24 overflow-hidden text-center">
              <div className="aspect-square bg-primary" />
              <div className="-mt-12 px-6 pb-8">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-primary text-white shadow-lg">
                  <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  Maire de Malika
                </h2>
                <p className="text-sm text-slate-500">
                  L&apos;équipe municipale au service de la population
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                  Commune de Malika
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}