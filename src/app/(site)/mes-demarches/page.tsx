import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { DemandeForm } from "@/components/citizen/demande-form";

export const metadata: Metadata = {
  title: "Mes démarches — Préparer une demande",
  description:
    "Préparez votre demande administrative en ligne auprès de la mairie de Malika et suivez son traitement.",
};

export default async function MesDemarchesPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; demarche?: string }>;
}) {
  const { service, demarche } = await searchParams;
  return (
    <>
      <PageHero
        title="Préparer une demande"
        subtitle="Un formulaire pour préparer votre démarche auprès des services de la mairie de Malika."
        crumbs={[{ label: "Mes démarches", href: "/demarches" }, { label: "Préparer une demande" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <DemandeForm preSelected={service} preSelectedDemarche={demarche} />
          </Reveal>
        </div>
      </section>
    </>
  );
}