import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { SuiviForm } from "@/components/citizen/suivi-form";

export const metadata: Metadata = {
  title: "Suivre ma demande",
  description:
    "Suivez l'état d'avancement de votre demande auprès de la mairie de Malika grâce à votre numéro de dossier.",
};

export default function SuiviPage() {
  return (
    <>
      <PageHero
        title="Suivi de ma demande"
        subtitle="Suivez le traitement de votre dossier en temps réel grâce à votre numéro de dossier."
        crumbs={[{ label: "Mes démarches", href: "/demarches" }, { label: "Suivi d'une demande" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <SuiviForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}