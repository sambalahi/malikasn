import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Alert } from "@/components/ui/alert";
import { Section } from "@/components/ui/section";
import {
  IconArrowRight,
  IconAuthority,
  IconBuilding,
  IconCheckCircle,
  IconNetwork,
  IconUsers,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "L'institution municipale",
  description:
    "L'institution municipale de Malika : le Maire, le Conseil municipal, les adjoints, les services et l'organigramme.",
};

const rubrics = [
  {
    title: "Le Maire",
    desc: "L'édile de la commune : sa fiche, sa fonction et ses attributions.",
    href: "/institution/maire",
    icon: IconBuilding,
  },
  {
    title: "Les adjoints au Maire",
    desc: "L'équipe exécutive et les délégations de chaque adjoint.",
    href: "/institution/adjoints",
    icon: IconUsers,
  },
  {
    title: "Conseil municipal",
    desc: "Les élus, les commissions et les instances délibérantes.",
    href: "/institution/conseil-municipal",
    icon: IconUsers,
  },
  {
    title: "Services municipaux",
    desc: "Les divisions, services et bureaux de la mairie : qui fait quoi ?",
    href: "/institution/services",
    icon: IconAuthority,
  },
  {
    title: "Commissions",
    desc: "Les commissions permanentes du Conseil municipal",
    href: "/institution/commissions",
    icon: IconCheckCircle,
  },
  {
    title: "Commissions",
    desc: "Les commissions permanentes du Conseil municipal",
    href: "/institution/commissions",
    icon: IconCheckCircle,
  },
  {
    title: "Organigramme",
    desc: "La structure organisationnelle de la municipalité, du Conseil au guichet.",
    href: "/institution/organigramme",
    icon: IconNetwork,
  },
];

export default function InstitutionPage() {
  return (
    <>
      <PageHero
        title="Votre mairie"
        subtitle="L'organisation institutionnelle de la Commune de Malika au service des citoyens."
        crumbs={[{ label: "Institution" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <Section label="Institution" title="Découvrir l'organisation municipale" align="left" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {rubrics.map((r, i) => (
              <Reveal key={r.href} delay={i * 70}>
                <Link href={r.href} className="card card-hover group flex h-full items-start gap-5 p-8">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-white">
                    <r.icon className="h-7 w-7" />
                  </span>
                  <div className="flex-1">
                    <h2 className="text-xl font-extrabold text-slate-900">{r.title}</h2>
                    <p className="mt-2 leading-relaxed text-slate-600">{r.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                      En savoir plus
                      <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <Alert variant="info" title="Publication des élus">
              Les noms et photos des élus et des responsables sont publiés dès validation officielle
              par la municipalité. Les fiches du portail (Maire, adjoints, conseillers,
              organigramme) sont prêtes à les accueillir.
            </Alert>
          </Reveal>
        </div>
      </section>
    </>
  );
}