import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { MapWrapper } from "@/components/widgets/map-wrapper";
import { ItineraireMairie } from "@/components/widgets/itineraire-mairie";
import { coordonnees } from "@/lib/data/commune";
import { IconClock, IconMail, IconMapPin, IconPhone } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter la mairie de Malika : horaires, adresse, téléphone, email et formulaire de contact.",
};

const infos = [
  {
    icon: IconMapPin,
    title: "Adresse",
    lines: [coordonnees.adresse, coordonnees.adresse2],
  },
  {
    icon: IconPhone,
    title: "Téléphone",
    lines: coordonnees.telephone,
  },
  {
    icon: IconMail,
    title: "Email",
    lines: [coordonnees.email, coordonnees.emailProcedures],
  },
  {
    icon: IconClock,
    title: "Horaires",
    lines: ["Lundi – Vendredi : 08:00 – 17:00", "Fermé week-ends et jours fériés"],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Coordonnées de la mairie, services et formulaire de contact."
        crumbs={[{ label: "Contact" }]}
      >
        <span className="badge bg-white/15 text-white">Accueil du public et guichet unique</span>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {infos.map((i) => (
                  <div key={i.title} className="card card-hover p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                      <i.icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-3 font-bold text-slate-900">{i.title}</h2>
                    <ul className="mt-1.5 space-y-0.5 text-sm text-slate-600">
                      {i.lines.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
            <div className="space-y-6">
              <div className="mb-4 card p-5">
                <h3 className="font-bold text-slate-900">Hôtel de Ville — Coordonnées GPS</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {coordonnees.positionHotelDeVille[0].toFixed(4)},{" "}
                  {coordonnees.positionHotelDeVille[1].toFixed(4)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Coordonnées de l&apos;hôtel de ville de Malika.
                </p>
              </div>
              <MapWrapper
                center={coordonnees.positionHotelDeVille}
                zoom={14}
                markers={[
                  {
                    position: coordonnees.positionHotelDeVille,
                    title: "Hôtel de Ville de Malika",
                    description: coordonnees.adresse,
                  },
                  {
                    position: coordonnees.position,
                    title: "Commune de Malika (centre)",
                    description: "Département de Keur Massar — Région de Dakar",
                  },
                ]}
              />
              <ItineraireMairie />
            </div>
          </div>

          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}