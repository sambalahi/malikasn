import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { getCollection } from "@/lib/data/site-store";
import { documents as fallback } from "@/lib/data/documents";
import { DocumentCard } from "@/components/widgets/document-card";
import { Alert } from "@/components/ui/alert";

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
      <section className="py-14">
        <div className="container-site">
          {filtered.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((d) => (
                <DocumentCard key={d.id} doc={d} />
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="rounded-2xl border border-dashed border-slate-300 p-16 text-center">
                <p className="text-slate-500">
                  Les documents de cette catégorie seront publiés prochainement par la
                  municipalité.
                </p>
              </div>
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