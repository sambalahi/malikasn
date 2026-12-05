import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Badge } from "@/components/ui/badge";
import { quartiers as fallbackQuartiers } from "@/lib/data/commune";
import { getCollection } from "@/lib/data/site-store";
import { IconPhone, IconMail, IconBuilding, IconUsers, IconLand } from "@/components/icons";
import type { Quartier } from "@/lib/data/commune";
import Image from "next/image";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Quartiers de Malika",
  description:
    "Les quartiers de la commune de Malika : présentation et vie de proximité.",
};

export default async function QuartiersPage() {
  const quartiers = (await getCollection("quartiers", fallbackQuartiers)) as Quartier[];
  return (
    <>
      <PageHero
        title="Les quartiers de Malika"
        subtitle="Une vie de proximité qui fait la richesse de la commune."
        crumbs={[{ label: "La Commune", href: "/la-commune" }, { label: "Quartiers" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-2">
            {quartiers.map((q, i) => (
              <Reveal key={q.slug || q.name} delay={i * 80}>
                <article className="card card-hover flex h-full flex-col p-0">
                  {q.image && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-2xl bg-slate-100">
                      <Image
                        src={q.image}
                        alt={`Quartier ${q.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-8">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-xl font-extrabold text-slate-900">{q.name}</h2>
                      {(q.population || q.superficie) && (
                        <div className="flex flex-col items-end gap-1">
                          {q.population && (
                            <Badge tone="accent" className="text-[10px]">
                              <IconUsers className="h-3 w-3" /> {q.population}
                            </Badge>
                          )}
                          {q.superficie && (
                            <Badge tone="primary" className="text-[10px]">
                              <IconLand className="h-3 w-3" /> {q.superficie}
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                    <p className="mt-3 leading-relaxed text-slate-600">{q.description}</p>
                    {q.infrastructure && (
                      <p className="mt-3 text-sm text-slate-500">
                        <span className="font-semibold text-slate-700">Équipements : </span>
                        {q.infrastructure}
                      </p>
                    )}
                    {Array.isArray(q.landmarks) && q.landmarks.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                          Lieux emblématiques
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {q.landmarks.map((l, j) => (
                            <span
                              key={j}
                              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                            >
                              <IconBuilding className="h-3 w-3" />
                              {l}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {(q.phone || q.email) && (
                      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                        {q.phone && (
                          <a href={`tel:${q.phone}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-600">
                            <IconPhone className="h-3.5 w-3.5" /> {q.phone}
                          </a>
                        )}
                        {q.email && (
                          <a href={`mailto:${q.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-600">
                            <IconMail className="h-3.5 w-3.5" /> {q.email}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}