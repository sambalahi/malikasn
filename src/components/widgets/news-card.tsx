import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/data/articles";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconClock } from "@/components/icons";

export function NewsCard({ article, priority }: { article: Article; priority?: boolean }) {
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      {article.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3">
          <Badge tone="primary">{article.category}</Badge>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <IconClock className="h-3 w-3" />
            {formatDate(article.date)}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-primary-600">
          <Link href={`/actualites/${article.slug}`} className="after:absolute after:inset-0 hover:text-primary-600">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <Link
          href={`/actualites/${article.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-all duration-200 hover:gap-2.5 hover:text-primary-700"
        >
          Lire la suite
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}