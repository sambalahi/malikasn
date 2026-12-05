import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { articles as fallbackArticles } from "@/lib/data/articles";
import { NewsCard } from "@/components/widgets/news-card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { getCollection } from "@/lib/data/site-store";
import { IconArrowRight, IconCalendar, IconClock, IconUser } from "@/components/icons";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getCollection("articles", fallbackArticles);
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const articles = await getCollection("articles", fallbackArticles);
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={article.title}
        crumbs={[{ label: "Actualités", href: "/actualites" }, { label: article.category }]}
      />

      <article className="py-14">
        <div className="container-site max-w-4xl">
          <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <Badge tone="primary">{article.category}</Badge>
            <span className="flex items-center gap-1.5">
              <IconCalendar className="h-4 w-4" />
              {formatDate(article.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <IconUser className="h-4 w-4" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <IconClock className="h-4 w-4" />
              Lecture ~3 min
            </span>
          </div>

          {article.image && (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                priority
                className="object-cover"
              />
            </div>
          )}

          <div
            className="prose-malika"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Partage */}
          <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
            <span className="text-sm font-semibold text-slate-500">Partager :</span>
            {["Facebook", "X", "WhatsApp", "Copier le lien"].map((s) => (
              <button
                key={s}
                type="button"
                className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-primary/50 hover:text-primary-600"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </article>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container-site max-w-6xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="section-label">À lire aussi</p>
              <h2 className="text-2xl font-extrabold text-slate-900">Articles similaires</h2>
            </div>
            <Link href="/actualites" className="btn-outline">
              Toutes les actualités
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((a) => (
              <NewsCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}