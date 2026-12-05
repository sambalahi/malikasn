import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Alert } from "@/components/ui/alert";
import {
  IconArrowRight,
  IconBriefcase,
  IconDocument,
  IconParking,
  IconScale,
  IconStore,
  IconWrench,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Espace professionnels",
  description:
    "L'espace professionnels de la commune de Malika : marchés publics, patentes, licences, marchés et commerce, installations et démarches.",
};

const cards = [
  {
    title: "Marchés publics",
    desc: "Les avis, appels d'offres et attributions des marchés de la commune.",
    href: "/transparence/marches-publics",
    icon: IconBriefcase,
  },
  {
    title: "Patente et licence",
    desc: "Paiement et renouvellement de la patente, licences commerciales.",
    href: "/services/fiscalite",
    icon: IconScale,
  },
  {
    title: "Marchés et emplacements",
    desc: "Occupation des marchés de Malika et emplacements commerciaux.",
    href: "/services/marches-occupations",
    icon: IconStore,
  },
  {
    title: "Autorisations",
    desc: "Autorisation d'occupation, d'affichage, d'exploitation et formalités.",
    href: "/services/autorisations",
    icon: IconDocument,
  },
  {
    title: "Travaux et installations",
    desc: "Raccordements, installations économiques et travaux relevant de la commune.",
    href: "/services/bornage",
    icon: IconWrench,
  },
  {
    title: "Stationnement",
    desc: "Zones de stationnement et conditions d'usage pour les professionnels.",
    href: "/services/stationnement",
    icon: IconParking,
  },
];

export default function EntreprisesPage() {
  return (
    <>
      <PageHero
        title="Espace professionnels"
        subtitle="Marchés publics, patente, marchés, autorisations : les démarches dédiées aux entreprises et commerçants de Malika."
        crumbs={[{ label: "Espace professionnels" }]}
      >
        <span className="badge bg-white/15 text-white">Commerçants · Entrepreneurs · Promoteurs</span>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site space-y-12">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, i) => (
              <Reveal key={c.href} delay={i * 60}>
                <Link href={c.href} className="card card-hover group flex h-full flex-col p-6">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-white">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <h2 className="font-bold text-slate-900">{c.title}</h2>
                  <p className="mt-1.5 flex-1 text-sm text-slate-500">{c.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                    Accéder
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="rounded-3xl bg-primary px-8 py-10 text-white">
              <h2 className="text-xl font-extrabold">Paiement des taxes et redevances</h2>
              <p className="mt-2 max-w-2xl text-primary-100">
                Le règlement de la patente, des licences, des taxes et redevances communales
                s&apos;effectue auprès du Service des Recettes et de la Fiscalité, à la mairie, aux
                horaires d&apos;ouverture du guichet. Les justificatifs de paiement sont délivrés
                par ce service.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/services/fiscalite" className="btn-secondary">
                  Démarche fiscale
                </Link>
                <Link href="/mes-demarches" className="btn-secondary">
                  Suivre ma demande
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <Alert variant="info" title="Textes et barèmes">
              Les textes, barèmes et procédures en vigueur sont publiés par la municipalité et
              actualisés régulièrement.
            </Alert>
          </Reveal>
        </div>
      </section>
    </>
  );
}