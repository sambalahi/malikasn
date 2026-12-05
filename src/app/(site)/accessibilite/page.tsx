import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { IconAccessibility } from "@/components/icons";

export const metadata: Metadata = {
  title: "Accessibilité",
  description:
    "L'accessibilité du portail de la Commune de Malika : engagement, déclaration et modalités d'assistance.",
};

export default function AccessibilitePage() {
  return (
    <>
      <PageHero
        title="Accessibilité"
        subtitle="Un portail accessible à toutes et à tous."
        crumbs={[{ label: "Accessibilité" }]}
      >
        <span className="badge bg-white/15 text-white">Objectif WCAG 2.1/2.2 — niveau AA</span>
      </PageHero>
      <section className="py-16 lg:py-20">
        <div className="container-site max-w-3xl space-y-8">
          <Reveal>
            <div className="card flex items-start gap-4 p-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <IconAccessibility className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Notre engagement</h2>
                <p className="mt-2 leading-relaxed text-slate-600">
                  La commune de Malika s&apos;engage à rendre son portail accessible à toutes les
                  personnes, y compris en situation de handicap. La conception du site suit les
                  référentiels d&apos;accessibilité (WCAG 2.1/2.2, niveau AA) : une police lisible, une
                  navigation clavier, des alternatives textuelles et des contrastes soignés.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-extrabold text-slate-900">Déclaration d&apos;accessibilité</h2>
            <div className="mt-4 rounded-2xl bg-primary-50 border border-primary-100 p-5 text-sm text-primary-700">
              <p>
                Le portail de la Commune de Malika est conçu et maintenu conformément aux
                référentiels d&apos;accessibilité WCAG 2.1 et 2.2, niveau AA : navigation complète
                au clavier, structure sémantique, contrastes vérifiés, alternatives textuelles et
                prise en compte de la réduction des animations.
              </p>
              <p className="mt-2 text-primary-700">
                Cette déclaration est mise à jour à chaque évolution du portail, sur la base des
                vérifications d&apos;accessibilité conduites par les services de la commune.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-extrabold text-slate-900">Fonctionnalités mises en place</h2>
            <ul className="mt-4 space-y-3">
              {[
                "Navigation entièrement utilisable au clavier (lien d'évitement, focus visible)",
                "Structure sémantique (titres, listes, landmarks) pour les lecteurs d'écran",
                "Contraste des couleurs travaillé pour respecter les exigences AA",
                "Alternatives textuelles pour les images porteuses d'information",
                "Prise en compte de la réduction des animations",
                "Messages d'erreur annoncés aux lecteurs d'écran (role alert)",
                "Police et taille de texte adaptées à une lecture confortable",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-extrabold text-slate-900">Assistance</h2>
            <p className="mt-2 leading-relaxed text-slate-600">
              Si vous rencontrez un problème d&apos;accessibilité, contactez-nous via la page{" "}
              <a href="/contact" className="font-semibold text-primary-600 underline">
                Contact
              </a>{" "}
              ou par courrier à la mairie. Une réponse vous sera apportée dans les meilleurs délais.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}