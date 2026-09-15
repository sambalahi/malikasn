import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Les mentions légales du portail officiel de la Commune de Malika (éditeur, hébergement, responsabilité).",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero
        title="Mentions légales"
        subtitle="Informations légales du portail officiel de la Commune de Malika."
        crumbs={[{ label: "Mentions légales" }]}
      />
      <section className="py-14">
        <div className="container-site max-w-3xl space-y-8">
          <Reveal>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-sm text-amber-800">
              Les coordonnées entre crochets doivent être complétées par la municipalité avant la
              mise en production du portail.
            </div>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Éditeur du site</h2>
              <p className="mt-2 text-slate-600">
                Le présent portail est édité par la Commune de Malika, [Adresse officielle à
                renseigner], représentée par Monsieur le Maire, [Nom du Maire à renseigner].
              </p>
              <p className="mt-2 text-slate-600">
                Directeur de la publication : [Nom et fonction du directeur de la publication à
                renseigner].
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Hébergement</h2>
              <p className="mt-2 text-slate-600">
                Le site est hébergé par : [Hébergeur à renseigner] — [Adresse et coordonnées de
                l&apos;hébergeur].
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Propriété intellectuelle</h2>
              <p className="mt-2 text-slate-600">
                Les contenus, marques, logo et visuels du présent site sont protégés et appartiennent
                à la Commune de Malika ou à leurs auteurs respectifs. Toute reproduction ou
                représentation nécessite une autorisation préalable.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Protection des données personnelles</h2>
              <p className="mt-2 text-slate-600">
                Les données collectées sur ce portail font l&apos;objet d&apos;un traitement conforme à la
                Loi n° 2008-12 du 25 janvier 2008. Consultez notre{" "}
                <Link href="/politique-de-confidentialite" className="font-semibold text-primary underline">
                  politique de confidentialité
                </Link>{" "}
                et notre{" "}
                <Link href="/politique-cookies" className="font-semibold text-primary underline">
                  politique de cookies
                </Link>
                .
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Responsabilité</h2>
              <p className="mt-2 text-slate-600">
                La commune s&apos;efforce d&apos;assurer l&apos;exactitude des informations publiées. En cas
                d&apos;erreur ou d&apos;omission, contactez les services de la commune. Les informations
                communiquées sur ce portail ne se substituent pas aux dispositions légales et
                réglementaires en vigueur.
              </p>
            </section>
          </Reveal>
        </div>
      </section>
    </>
  );
}