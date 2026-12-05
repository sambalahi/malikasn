import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import Link from "next/link";
import { coordonnees } from "@/lib/data/commune";
import {
  IconCheckCircle,
  IconDocument,
  IconEye,
  IconFile,
  IconInfo,
  IconLock,
  IconUser,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "La politique de confidentialité du portail officiel de la Commune de Malika : données collectées, finalités, durées de conservation et vos droits (Loi n° 2008-12 du 25 janvier 2008).",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <PageHero
        title="Politique de confidentialité"
        subtitle="Comment la Commune de Malika collecte, utilise et protège vos données personnelles sur ce portail."
        crumbs={[{ label: "Politique de confidentialité" }]}
      >
        <span className="badge bg-white/15 text-white">Loi n° 2008-12 du 25 janvier 2008</span>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site max-w-3xl space-y-6">
          <Reveal>
            <div className="rounded-2xl bg-slate-50 p-5 text-sm leading-relaxed text-slate-600">
              <p>
                <strong className="text-slate-800">Dernière mise à jour :</strong>{" "}
                {new Date().getFullYear()}.
              </p>
              <p className="mt-2">
                Le présent document décrit, en toute transparence, les informations collectées sur
                ce portail, leur usage, leur durée de conservation et vos droits. Il est mis à jour
                par les services municipaux à chaque évolution du portail ; la date de mise à jour
                figure ci-dessus.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="card flex items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <IconInfo className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Responsable du traitement</h2>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  Le responsable du traitement des données personnelles collectées sur ce portail
                  est la Commune de Malika, Mairie de Malika — [Adresse officielle à compléter par
                  la commune], représentée par le Maire.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Données collectées</h2>
              <p className="mt-2 text-slate-600">
                Ce portail collecte uniquement les données strictement nécessaires au service qu&apos;il
                rend, conformément à la Loi n° 2008-12 du 25 janvier 2008 sur la protection des
                données personnelles. Aucune donnée n&apos;est collectée « au cas où ».
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: IconUser,
                    title: "Formulaire de contact",
                    body: "Nom et prénom, adresse email, objet et contenu du message, pour y répondre.",
                  },
                  {
                    icon: IconFile,
                    title: "Démarches et signalements",
                    body: "Nom, téléphone, email facultatif, description et localisation, uniquement pour instruire votre dossier : ",
                  },
                  {
                    icon: IconEye,
                    title: "Carte interactive (OpenStreetMap)",
                    body: "Aucune donnée nominative. L'adresse IP est transmise au service de cartographie lors de l'affichage de la carte. Aucun cookie n'est déposé.",
                  },
                  {
                    icon: IconDocument,
                    title: "Stockage local",
                    body: "Vos numéros de dossier de démarches et signalements sont conservés localement sur votre appareil (localStorage) pour vous permettre de les suivre, et peuvent être effacés à tout moment.",
                  },
                ].map((b) => (
                  <div key={b.title} className="card flex items-start gap-3 p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                      <b.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{b.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{b.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Finalités</h2>
              <p className="mt-2 text-slate-600">
                Les données collectées sont utilisées pour :
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Répondre à vos demandes d'information et traiter vos démarches administratives ;",
                  "Instruire les signalements de problèmes dans l'espace public ;",
                  "Vous permettre de suivre l'avancement de vos dossiers ;",
                  "Améliorer le fonctionnement du portail et son accessibilité.",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3 text-slate-600">
                    <IconCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span className="leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">
                Les messages reçus par le formulaire de contact sont consultables uniquement par les
                services municipaux habilités. Les données ne sont jamais revendues ni transmises à
                des tiers à des fins publicitaires.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Cookies et services</h2>
              <p className="mt-2 text-slate-600">
                Ce portail ne dépose ni cookies publicitaires, ni outil de mesure d&apos;audience. Seul un
                cookie de session, strictement nécessaire à l&apos;espace d&apos;administration, est utilisé.
                La carte interactive (OpenStreetMap) est affichée directement, sans dépôt de cookie.
                Vous trouverez le détail dans notre{" "}
                <Link href="/politique-cookies" className="font-semibold text-primary-600 underline">
                  politique de cookies
                </Link>
                .
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Durée de conservation</h2>
              <p className="mt-2 text-slate-600">
                Les données sont conservées pendant la durée nécessaire au traitement de votre
                dossier, puis selon les durées légales applicables aux documents administratifs au
                Sénégal.
              </p>
              <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 text-sm text-slate-700">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      <strong className="text-slate-800">Demandes et signalements en ligne</strong> :
                      les données sont conservées pendant la durée du traitement du dossier, puis
                      archivées selon les obligations de l&apos;administration communale.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      <strong className="text-slate-800">Messages et contacts</strong> : conservés
                      le temps nécessaire au traitement de la demande et à la réponse de la
                      commune.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      <strong className="text-slate-800">À l&apos;issue du délai</strong> : les
                      données sont supprimées ou anonymisées, sauf obligation légale de conservation
                      des documents administratifs.
                    </span>
                  </li>
                </ul>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">Vos droits</h2>
              <p className="mt-2 text-slate-600">
                Conformément à la Loi n° 2008-12 du 25 janvier 2008 sur la protection des données
                personnelles, vous disposez notamment des droits suivants :
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Droit d'accès aux données vous concernant ;",
                  "Droit de rectification des données inexactes ou incomplètes ;",
                  "Droit d'opposition et d'effacement dans les conditions prévues par la loi ;",
                  "Droit de saisir la Commission de protection des données personnelles (CDP).",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3 text-slate-600">
                    <IconLock className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                    <span className="leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-600">
                Pour exercer vos droits, adressez-vous aux services de la Commune via la page{" "}
                <Link href="/contact" className="font-semibold text-primary-600 underline">
                  Contact
                </Link>{" "}
                ou par courrier à la mairie, {coordonnees.adresse}, {coordonnees.adresse2}. Vous
                pouvez également appeler le {coordonnees.telephone[0]} pendant les horaires
                d&apos;ouverture ({coordonnees.horaires}).
              </p>
            </section>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
              <p>
                <strong className="text-slate-800">
                  Autorité de contrôle de la protection des données :
                </strong>{" "}
                le traitement des données à caractère personnel est contrôlé par l&apos;autorité
                compétente en matière de protection des données, que vous pouvez saisir en cas de
                réponse insatisfaisante.
              </p>
              <p className="mt-2">
                La Commune de Malika applique la Loi n° 2008-12 du 25 janvier 2008 portant sur la
                protection des données à caractère personnel.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}