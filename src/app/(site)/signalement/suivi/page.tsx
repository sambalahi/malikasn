import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { SignalementSuivi } from "@/components/citizen/signalement-suivi";

export const metadata: Metadata = {
  title: "Suivre un signalement",
  description:
    "Suivez le traitement de votre signalement auprès de la commune de Malika grâce à votre numéro de signalement.",
};

export default function SignalementSuiviPage() {
  return (
    <>
      <PageHero
        title="Suivi de mon signalement"
        subtitle="Consultez l'avancement du traitement de votre signalement."
        crumbs={[{ label: "Signaler un problème", href: "/signalement" }, { label: "Suivi" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <SignalementSuivi />
          </Reveal>
        </div>
      </section>
    </>
  );
}