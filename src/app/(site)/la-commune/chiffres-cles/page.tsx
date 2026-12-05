import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { chiffresCles } from "@/lib/data/commune";

export const metadata: Metadata = {
  title: "Données clés",
  description: "Les données clés de la commune de Malika : population, superficie, quartiers.",
};

const data = [
  { label: "Population", value: chiffresCles.population },
  { label: "Superficie", value: chiffresCles.superficie },
  { label: "Nombre de zones", value: chiffresCles.quartiers },
  { label: "Région", value: "Dakar" },
  { label: "Département", value: "Keur Massar" },
  { label: "Services en ligne", value: "15 services" },
];

export default function ChiffresClesPage() {
  return (
    <>
      <PageHero
        title="Malika en chiffres"
        subtitle="Les repères essentiels pour comprendre le territoire de la commune."
        crumbs={[{ label: "La Commune", href: "/la-commune" }, { label: "Données clés" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((d, i) => (
              <Reveal key={d.label} delay={i * 60}>
                <div className="card p-8 text-center">
                  <p className="break-words text-3xl font-extrabold text-primary-600">{d.value}</p>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                    {d.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-2xl border border-primary/20 bg-primary-50/60 p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-slate-900">Un territoire en mouvement</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                La commune de Malika connaît une croissance démographique et urbaine soutenue,
                portée par la proximité de Dakar et le dynamisme de Keur Massar. La municipalité
                investit dans les services de proximité et accompagne l&apos;urbanisation du
                territoire.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}