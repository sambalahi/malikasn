import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { getCollection } from "@/lib/data/site-store";
import { documents as fallback } from "@/lib/data/documents";
import { DocumentCard } from "@/components/widgets/document-card";
import { Alert } from "@/components/ui/alert";
import { EmptyState } from "@/components/ui/empty-state";
import { IconDocument } from "@/components/icons";

export async function DocCategoryPage({
  title,
  subtitle,
  category,
}: {
  title: string;
  subtitle: string;
  category: string;
}) {
  const docs = await getCollection<typeof fallback>("documents", fallback);
  const filtered = docs.filter((d) => d.category === category);
  return (
    <>
      <PageHero
        title={title}
        subtitle={subtitle}
        crumbs={[{ label: "Transparence", href: "/transparence" }, { label: title }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          {filtered.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((d) => (
                <DocumentCard key={d.id} doc={d} />
              ))}
            </div>
          ) : (
            <Reveal>
              <EmptyState
                icon={<IconDocument className="h-6 w-6" />}
                title="Aucun acte dans cette catégorie"
                description="Cette catégorie ne comporte pas encore d'acte référencé au fonds documentaire communal."
              />
            </Reveal>
          )}
          <Alert variant="info" className="mt-10">
            Les actes de cette catégorie sont publiés par la municipalité au fil de leur
            validation officielle.
          </Alert>
        </div>
      </section>
    </>
  );
}

export const metadata: Metadata = {
  title: "Transparence — Actes municipaux",
};