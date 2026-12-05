import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { MapWrapper } from "@/components/widgets/map-wrapper";
import { geographie } from "@/lib/data/commune";

export const metadata: Metadata = {
  title: "Situation géographique",
  description:
    "Situation géographique de la commune de Malika : localisation dans le département de Keur Massar, région de Dakar.",
};

export default function GeographiePage() {
  return (
    <>
      <PageHero
        title="Situation géographique"
        subtitle="Localisation et cadre territorial de la commune de Malika."
        crumbs={[{ label: "La Commune", href: "/la-commune" }, { label: "Géographie" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <MapWrapper
                center={[14.7723, -17.3673]}
                markers={[
                  {
                    position: [14.7723, -17.3673],
                    title: "Commune de Malika",
                    description: "Département de Keur Massar — Région de Dakar",
                  },
                ]}
              />
            </div>
            <Reveal delay={120}>
              <div className="space-y-5 text-[17px] leading-relaxed text-slate-600">
                <h2 className="text-2xl font-extrabold text-slate-900">Localisation</h2>
                <p>{geographie.position}</p>
                <p className="mt-4 rounded-2xl bg-primary-50/70 p-5 text-base text-slate-700">
                  <strong className="font-semibold text-slate-900">Limites :</strong>{" "}
                  {geographie.limites}
                </p>
                <div className="card p-6">
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <dt className="font-semibold text-slate-500">Région</dt>
                      <dd className="font-bold text-slate-900">{geographie.region}</dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <dt className="font-semibold text-slate-500">Département</dt>
                      <dd className="font-bold text-slate-900">{geographie.departement}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="font-semibold text-slate-500">Superficie</dt>
                      <dd className="font-bold text-slate-900">{geographie.superficie}</dd>
                    </div>
</dl>
              </div>
            </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}