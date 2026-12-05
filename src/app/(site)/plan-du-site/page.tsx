import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Plan du site",
  description: "Le plan du site du portail de la commune de Malika.",
};

const groups = [
  {
    title: "La Commune",
    links: [
      { label: "Accueil", href: "/" },
      { label: "La Commune", href: "/la-commune" },
      { label: "Mot du Maire", href: "/la-commune/mot-du-maire" },
      { label: "Histoire", href: "/la-commune/histoire" },
      { label: "Chiffres clés", href: "/la-commune/chiffres-cles" },
      { label: "Géographie", href: "/la-commune/geographie" },
      { label: "Quartiers", href: "/la-commune/quartiers" },
      { label: "Découvrir Malika", href: "/decouvrir-malika" },
    ],
  },
  {
    title: "Institution",
    links: [
      { label: "Institution", href: "/institution" },
      { label: "Le Maire", href: "/institution/maire" },
      { label: "Conseil municipal", href: "/institution/conseil-municipal" },
      { label: "Services municipaux", href: "/institution/services" },
      { label: "Organigramme", href: "/institution/organigramme" },
    ],
  },
  {
    title: "Services et démarches",
    links: [
      { label: "Services aux citoyens", href: "/services" },
      { label: "Démarches", href: "/demarches" },
      { label: "Mes démarches", href: "/mes-demarches" },
      { label: "Suivre une démarche", href: "/mes-demarches/suivi" },
      { label: "Signaler un problème", href: "/signalement" },
      { label: "Suivi d'un signalement", href: "/signalement/suivi" },
      { label: "Espace professionnels", href: "/entreprises" },
    ],
  },
  {
    title: "Actualité et citoyenneté",
    links: [
      { label: "Actualités", href: "/actualites" },
      { label: "Agenda municipal", href: "/agenda" },
      { label: "Projets", href: "/projets" },
      { label: "Vie locale", href: "/vie-locale" },
      { label: "Jeunesse", href: "/vie-locale/jeunesse" },
      { label: "Femmes", href: "/vie-locale/femmes" },
      { label: "Sport", href: "/vie-locale/sport" },
      { label: "Culture", href: "/vie-locale/culture" },
      { label: "Environnement", href: "/vie-locale/environnement" },
      { label: "Économie locale", href: "/vie-locale/economie" },
    ],
  },
  {
    title: "Transparence",
    links: [
      { label: "Transparence", href: "/transparence" },
      { label: "Budget communal", href: "/transparence/budget" },
      { label: "Délibérations", href: "/transparence/deliberations" },
      { label: "Arrêtés", href: "/transparence/arretes" },
      { label: "Marchés publics", href: "/transparence/marches-publics" },
      { label: "Rapports", href: "/transparence/rapports" },
      { label: "Documents officiels", href: "/transparence/documents" },
    ],
  },
  {
    title: "Informations pratiques",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Recherche", href: "/recherche" },
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
      { label: "Politique de cookies", href: "/politique-cookies" },
      { label: "Accessibilité", href: "/accessibilite" },
      { label: "Espace administration", href: "/admin" },
    ],
  },
];

export default function PlanDuSitePage() {
  return (
    <>
      <PageHero title="Plan du site" subtitle="Toutes les rubriques du portail de la commune de Malika." crumbs={[{ label: "Plan du site" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 50}>
              <nav aria-label={g.title}>
                <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-primary-600">
                  {g.title}
                </h2>
                <ul className="space-y-2">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-primary-600"
                      >
                        <IconArrowRight className="h-3 w-3 text-slate-300 transition-transform group-hover:translate-x-0.5" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}