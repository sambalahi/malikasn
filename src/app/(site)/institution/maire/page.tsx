import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { PortraitBlock } from "@/components/institution/official-card";
import { MAIRE, adjoints } from "@/lib/data/institution";
import { coordonnees } from "@/lib/data/commune";
import { Avatar } from "@/components/ui/avatar";
import { IconArrowRight, IconUsers } from "@/components/icons";

export const metadata: Metadata = {
  title: "Le Maire",
  description: "Le Maire de la commune de Malika : sa fonction, sa fiche et son engagement.",
};

export default function MairePage() {
  return (
    <>
      <PageHero
        title="Le Maire"
        subtitle="Le Maire est l'organe exécutif de la commune de Malika."
        crumbs={[{ label: "Institution", href: "/institution" }, { label: "Le Maire" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.25fr]">
          <Reveal>
            <PortraitBlock official={MAIRE} />
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Link
                href="/institution/adjoints"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
              >
                <IconUsers className="h-4 w-4" />
                Les adjoints au Maire
                <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="card mt-6 p-6 text-left">
              <h3 className="font-bold text-slate-900">Contact de la mairie</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>{coordonnees.adresse}</li>
                <li>{coordonnees.adresse2}</li>
                <li>{coordonnees.telephone[0]}</li>
                <li>{coordonnees.email}</li>
                <li>{coordonnees.horaires}</li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-6 text-[17px] leading-relaxed text-slate-600">
              <Section label="L'exécutif communal" title="La fonction de Maire" align="left" />
              <p>
                Élu par suffrage universel direct, le Maire est l&apos;organe exécutif de la commune.
                Il préside aux destinées de la collectivité, exécute les décisions du Conseil et
                représente la commune dans les actes de la vie civile et administrative.
              </p>

              <div className="card p-6">
                <h3 className="font-bold text-slate-900">Attributions du Maire</h3>
                <ul className="mt-4 space-y-2.5">
                  {MAIRE.attributions.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-slate-900">L&apos;équipe exécutive</h3>
                <div className="mt-3 flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <Avatar name={MAIRE.name} seed="Maire" photo={MAIRE.photo} size="md" />
                  <p className="text-sm text-slate-600">
                    Le Maire travaille avec <strong>{adjoints.length} adjoints</strong>, titulaires
                    de délégations précises, et le Conseil municipal qui fixe les grandes
                    orientations.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}