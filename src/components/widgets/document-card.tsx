import type { DocumentItem } from "@/lib/data/documents";
import { Badge } from "@/components/ui/badge";
import { IconDocument, IconDownload } from "@/components/icons";

function isDownloadable(url: string): boolean {
  return Boolean(url) && url !== "#" && !/^\s*$/.test(url);
}

export function DocumentCard({ doc }: { doc: DocumentItem }) {
  const tone =
    doc.category === "Budget"
      ? "primary"
      : doc.category === "Délibérations"
        ? "sunset"
        : doc.category === "Arrêtés"
          ? "accent"
          : "gray";

  return (
    <div className="card card-hover group flex h-full flex-col p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <Badge tone={tone}>{doc.category}</Badge>
        <span className="text-xs font-medium text-slate-400">{doc.year}</span>
      </div>
      <div className="flex flex-1 items-start gap-3">
        <span className="mt-0.5 shrink-0 rounded-lg bg-gradient-to-br from-primary-50 to-primary-100 p-2.5 text-primary-600 transition-all duration-300 group-hover:from-primary group-hover:to-primary-600 group-hover:text-white">
          <IconDocument className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-sm font-bold leading-snug text-slate-900">{doc.title}</h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
            {doc.description}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <div className="flex items-center gap-3 text-[11px] text-slate-400">
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold">{doc.format}</span>
          <span>{doc.fileSize}</span>
        </div>
        {isDownloadable(doc.downloadUrl) ? (
          <a
            href={doc.downloadUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 transition-all hover:text-primary-700"
            aria-label={`Télécharger ${doc.title}`}
          >
            <IconDownload className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5" />
            Télécharger
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <IconDocument className="h-3.5 w-3.5" />
            Document officiel
          </span>
        )}
      </div>
    </div>
  );
}