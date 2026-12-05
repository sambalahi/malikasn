import Link from "next/link";
import type { Article } from "@/lib/data/articles";
import { NewsCard } from "@/components/widgets/news-card";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight } from "@/components/icons";

export function NewsSection({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  const recent = [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="section-label">Le média municipal</p>
              <h2 className="section-title">La vie de la commune</h2>
              <p className="section-subtitle">
                Suivez les actions de la municipalité, les projets de quartier et
                les temps forts de la vie locale.
              </p>
            </div>
            <Link href="/actualites" className="btn-outline shrink-0">
              Toutes les actualités
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {recent.map((article, i) => (
            <Reveal key={article.slug} delay={i * 70}>
              <NewsCard article={article} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
