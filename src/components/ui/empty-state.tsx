import React from "react";
import { cn } from "@/lib/utils";
import { IconDocument } from "@/components/icons";

/**
 * État vide standardisé du portail : cadre pointillé, icône,
 * titre et message. Utilisé partout où une liste peut être vide
 * (actualités, documents, recherche, catégories d'actes…).
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title?: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-12 text-center",
        className
      )}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-slate-300 shadow-sm">
        {icon ?? <IconDocument className="h-6 w-6" />}
      </span>
      {title && <p className="font-bold text-slate-700">{title}</p>}
      {description && (
        <p className="max-w-lg text-sm leading-relaxed text-slate-500">{description}</p>
      )}
      {action}
    </div>
  );
}
