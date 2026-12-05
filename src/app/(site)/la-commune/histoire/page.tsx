import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { histoire } from "@/lib/data/commune";
import { AnciensMairesSection } from "@/components/commune/anciens-maires";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Histoire de Malika",
  description:
    "L'histoire de la commune de Malika, dans le département de Keur Massar : origines, développement du terroir et anciens maires.",
};

export default function HistoirePage() {
  return (
    <>
      <PageHero
        title="Histoire de Malika"
        subtitle="Les racines du terroir et le développement de la commune."
        crumbs={[{ label: "La Commune", href: "/la-commune" }, { label: "Histoire" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="space-y-5 text-[17px] leading-relaxed text-slate-600">
              <h2 className="text-2xl font-extrabold text-slate-900">{histoire.title}</h2>
              {histoire.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-4">
              <div className="card p-6">
                <h3 className="font-bold text-slate-900">Repères territoriaux</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Région : Dakar</li>
                  <li>• Département : Keur Massar</li>
                  <li>• Commune : Malika</li>
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="font-bold text-slate-900">En savoir plus</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Consultez aussi la présentation de la commune et sa situation géographique.
                </p>
                <a href="/la-commune/geographie" className="btn-secondary mt-4 text-sm">
                  Situation géographique
                </a>
                <a href="#anciens-maires" className="btn-secondary mt-2 text-sm">
                  Les anciens maires
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <AnciensMairesSection />
    </>
  );
}