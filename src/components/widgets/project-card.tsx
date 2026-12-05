import Image from "next/image";
import Link from "next/link";
import type { Projet } from "@/lib/data/projets";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconMapPin } from "@/components/icons";

const statusTone = { PLANIFIÉ: "primary", "EN COURS": "amber", ACHEVÉ: "green" } as const;

export function ProjectCard({ projet }: { projet: Projet }) {
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      {projet.image && (
        <div className="relative aspect-[16/8] w-full overflow-hidden">
          <Image
            src={projet.image}
            alt={projet.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between">
          <Badge tone={statusTone[projet.status]}>{projet.status}</Badge>
          <span className="text-xs text-slate-400">{projet.category}</span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 transition-colors duration-200 group-hover:text-primary-600">
          <Link href={`/projets/${projet.slug}`} className="hover:text-primary-600">
            {projet.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">{projet.description}</p>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-500">Avancement</span>
            <span className="font-bold text-primary-600">{projet.progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-primary via-primary-500 to-primary-400 transition-all"
              style={{ width: `${projet.progress}%` }}
            >
              <span className="absolute inset-0 translate-x-[-100%] animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] bg-[length:200%_100%]" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <IconMapPin className="h-3.5 w-3.5" />
            {projet.location}
          </span>
          <Link
            href={`/projets/${projet.slug}`}
            className="group/link flex items-center gap-1 font-semibold text-primary-600 transition-all hover:text-primary-700"
          >
            Détails
            <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}