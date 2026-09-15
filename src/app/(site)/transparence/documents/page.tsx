import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { documents as fallbackDocuments } from "@/lib/data/documents";
import { getCollection } from "@/lib/data/site-store";
import { DocumentCard } from "@/components/widgets/document-card";
import { Alert } from "@/components/ui/alert";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Documents officiels",
  description:
    "Le fonds documentaire de la commune de Malika : budget, délibérations, arrêtés, rapports et documents officiels.",
};

export default async function DocumentsPage() {
  const documents = await getCollection("documents", fallbackDocuments);

  return (
    <>
      <PageHero
        title="Documents officiels"
        subtitle="Le fonds documentaire administratif de la commune de Malika."
        crumbs={[{ label: "Transparence", href: "/transparence" }, { label: "Documents" }]}
      />
      <section className="py-14">
        <div className="container-site">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {documents.map((d) => (
              <DocumentCard key={d.id || d.title} doc={d} />
            ))}
          </div>
          <Alert variant="info" className="mt-10">
            Le fonds documentaire est enrichi au fur et à mesure de la publication des actes
            officiels (budgets, délibérations, arrêtés, rapports).
          </Alert>
        </div>
      </section>
    </>
  );
}