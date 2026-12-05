import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { NewsCard } from "@/components/widgets/news-card";
import { articles as fallbackArticles, newsCategories } from "@/lib/data/articles";
import { getCollection } from "@/lib/data/site-store";
import { Reveal } from "@/components/widgets/reveal";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { IconMegaphone } from "@/components/icons";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Toute l'actualité de la commune de Malika : travaux, jeunesse, sport, culture, environnement, éducation, santé et économie.",
};

export default async function ActualitesPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const activeCat = cat;
  const articles = await getCollection("articles", fallbackArticles);
  const filtered = activeCat
    ? articles.filter((a) => a.category === activeCat)
    : articles;

  return (
    <>
      <PageHero
        title="Actualités de Malika"
        subtitle="L'information municipale : communes, institution, travaux, jeunesse, femmes, sport, culture et environnement."
        crumbs={[{ label: "Actualités" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap gap-2">
            <Link
              href="/actualites"
              className={`badge ${!activeCat ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              Tout
            </Link>
            {newsCategories.map((c) => (
              <Link
                key={c}
                href={`/actualites?cat=${encodeURIComponent(c)}`}
                className={`badge ${activeCat === c ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
              >
                {c}
              </Link>
            ))}
          </div>

          {activeCat && (
            <p className="mb-8 text-sm text-slate-500">
              Catégorie : <Badge tone="primary" className="ml-1">{activeCat}</Badge> —{" "}
              <Link href="/actualites" className="hover:text-primary-700">Voir tout</Link>
            </p>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => (
              <Reveal key={a.slug} delay={Math.min(i * 60, 300)}>
                <NewsCard article={a} priority={i === 0 && !activeCat} />
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <EmptyState
              icon={<IconMegaphone className="h-6 w-6" />}
              title="Aucune publication dans cette catégorie"
              description="Consultez les autres rubriques du portail ou revenez découvrir les dernières actualités de la commune."
              action={
                <Link href="/actualites" className="btn-outline mt-2">
                  Toutes les actualités
                </Link>
              }
            />
          )}
        </div>
      </section>
    </>
  );
}