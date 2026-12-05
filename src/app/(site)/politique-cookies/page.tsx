import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import Link from "next/link";
import { IconCheckCircle, IconSettings } from "@/components/icons";

export const metadata: Metadata = {
  title: "Politique de cookies",
  description:
    "La politique de cookies du portail officiel de la Commune de Malika : uniquement les éléments strictement nécessaires, aucun tracker, aucun cookie publicitaire.",
};

const inventory = [
  {
    title: "Strictement nécessaires",
    alwaysOn: true,
    details:
      "Session d'administration, réservée aux agents de la commune, protégée par un cookie httpOnly. Toujours actif, il ne nécessite aucun accord préalable.",
  },
  {
    title: "Fonctionnels",
    alwaysOn: true,
    details:
      "Carte interactive OpenStreetMap (pages contact, géographie et signalement). Aucun cookie n'est déposé ; une requête d'affichage des tuiles est simplement envoyée au service de cartographie. Le portail n'affiche pas de bannière de consentement : il ne dépose aucun cookie facultatif.",
  },
  {
    title: "Statistiques de fréquentation",
    alwaysOn: false,
    details:
      "Aucun outil de mesure d'audience (Matomo, Google Analytics ou équivalent) n'est utilisé sur ce portail. Aucune donnée de navigation n'est collectée.",
  },
  {
    title: "Publicité et partage",
    alwaysOn: false,
    details:
      "Aucun outil publicitaire ni bouton de partage sur les réseaux sociaux n'est intégré au portail.",
  },
];

export default function PolitiqueCookiesPage() {
  return (
    <>
      <PageHero
        title="Politique de cookies"
        subtitle="Un portail sobre : uniquement ce qui est strictement nécessaire, aucun tracker."
        crumbs={[{ label: "Politique de cookies" }]}
      >
        <span className="badge bg-white/15 text-white">Aucun tracker tiers</span>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site max-w-3xl space-y-6">
          <Reveal>
            <p className="leading-relaxed text-slate-600">
              Conformément à la Loi n° 2008-12 du 25 janvier 2008 sur la protection des données
              personnelles, ce portail ne dépose que des éléments strictement nécessaires à son
              fonctionnement. Aucune bannière de consentement ne s&apos;affiche car aucun cookie
              facultatif n&apos;est utilisé.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-extrabold text-slate-900">Inventaire des éléments</h2>
            <div className="mt-4 space-y-4">
              {inventory.map((item) => (
                <div key={item.title} className="card p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                      <IconSettings className="h-5 w-5 text-primary-600" />
                      {item.title}
                    </h3>
                    {item.alwaysOn ? (
                      <span className="badge bg-emerald-50 text-emerald-700">Toujours actif</span>
                    ) : (
                      <span className="badge bg-slate-100 text-slate-600">Non utilisé</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.details}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
              <p className="flex items-start gap-2">
                <IconCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Aucune donnée de navigation n&apos;est transmise à des prestataires publicitaires ou
                  d&apos;analyse. Le fournisseur de cartographie (OpenStreetMap) ne reçoit que la demande
                  d&apos;affichage des tuiles. Voir également la{" "}
                  <Link href="/politique-de-confidentialite" className="font-semibold text-primary-600 underline">
                    politique de confidentialité
                  </Link>
                  .
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}