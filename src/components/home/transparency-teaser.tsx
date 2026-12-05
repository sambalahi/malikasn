import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconMapPin } from "@/components/icons";
import { documents as fallbackDocuments, type DocumentItem } from "@/lib/data/documents";
import { getCollection } from "@/lib/data/site-store";
import { Reveal } from "@/components/widgets/reveal";

export async function TransparencyTeaser() {
  const allDocs = await getCollection("documents", fallbackDocuments);
  const recent = [...allDocs as DocumentItem[]]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section
      className="relative overflow-hidden bg-surface/50 py-24 sm:py-32 lg:py-40"
      aria-label="Transparence"
    >
      <div className="container-site">
        <Reveal>
          <div className="mb-10 flex flex-col sm:flex-row items-start justify-between gap-4">
            <div>
              <p className="section-label">Transparence</p>
              <h2 className="section-title">Documents et publications</h2>
            </div>
            <Link
              href="/transparence/documents"
              className="btn-outline"
            >
              Tous les documents
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {recent.map((doc, i) => (
            <Reveal key={doc.id} delay={i * 80}>
              <div
                className="card card-hover flex h-full flex-col p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-slate-200/60"
              >
                <Badge tone="gray" className="mb-3">
                  {doc.category}
                </Badge>
                <h3 className="font-medium text-slate-900 line-clamp-2">
                  {doc.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 line-clamp-1">
                  {doc.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}