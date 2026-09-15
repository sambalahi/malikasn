import Link from "next/link";
import { DocumentCard } from "@/components/widgets/document-card";
import { Reveal } from "@/components/widgets/reveal";
import { documents as fallbackDocuments, type DocumentItem } from "@/lib/data/documents";
import { getCollection } from "@/lib/data/site-store";
import { IconArrowRight } from "@/components/icons";

export async function DocumentsSection() {
  const allDocs = await getCollection("documents", fallbackDocuments);
  const featured = [...(allDocs as DocumentItem[])]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-white py-20">
      <div className="pointer-events-none absolute -right-24 top-0 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />
      <div className="container-site relative">
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-label">Documentation officielle</p>
              <h2 className="section-title">Documents et publications</h2>
            </div>
            <Link href="/transparence/documents" className="btn-outline shrink-0">
              Tous les documents
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((doc, i) => (
            <Reveal key={doc.id} delay={i * 80}>
              <DocumentCard doc={doc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}