import { cn } from "@/lib/utils";
import type { Official } from "@/lib/data/institution";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { IconCamera, IconPhone, IconMail, IconMapPin } from "@/components/icons";
import Image from "next/image";

function shortSeed(role: string) {
  const cleaned = role.replace(/^[\d]+\w+\s{1,2}/, "").replace(/\(.*?\)/g, "").trim();
  return cleaned.split(/\s+/)[0] || role;
}

export function OfficialCard({
  official,
  className,
  size = "md",
}: {
  official: Official;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const avatarSize = size === "lg" ? "xl" : size === "sm" ? "md" : "lg";
  const hasPhoto = Boolean(official.photo);

  return (
    <article
      className={cn(
        "card card-hover flex h-full flex-col items-center p-6 text-center",
        className
      )}
    >
      <div className="relative">
        <Avatar
          name={official.name || official.title}
          seed={shortSeed(official.role)}
          photo={official.photo}
          size={avatarSize}
        />
        {!hasPhoto && (
          <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-400 shadow-sm">
            <IconCamera className="h-3 w-3" />
            Photo à publier
          </span>
        )}
      </div>

      <Badge tone="primary" className="mt-6">
        {official.role}
      </Badge>
      <h3 className="mt-3 text-lg font-extrabold text-slate-900">{official.title || official.name}</h3>
      {official.name && <p className="mt-1 text-sm text-slate-500">{official.name}</p>}
      {official.quartier && (
        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
          <IconMapPin className="h-3.5 w-3.5" />
          {official.quartier}
        </p>
      )}
      {official.delegation && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{official.delegation}</p>
      )}
      {Array.isArray(official.attributions) && official.attributions.length > 0 && (
        <ul className="mt-3 w-full space-y-1 text-left">
          {official.attributions.slice(0, 4).map((a, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
              {a}
            </li>
          ))}
        </ul>
      )}
      {official.department && (
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-primary">
          {official.department}
        </p>
      )}
      {official.party && (
        <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-400">
          {official.party}
        </p>
      )}
      {(official.phone || official.email) && (
        <div className="mt-4 flex w-full flex-col items-center gap-1.5 border-t border-slate-100 pt-3">
          {official.phone && (
            <a
              href={`tel:${official.phone}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-primary"
            >
              <IconPhone className="h-3.5 w-3.5" />
              {official.phone}
            </a>
          )}
          {official.email && (
            <a
              href={`mailto:${official.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-primary"
            >
              <IconMail className="h-3.5 w-3.5" />
              {official.email}
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export function PortraitBlock({
  official,
  badge,
}: {
  official: Official;
  badge?: string;
}) {
  const hasPhoto = Boolean(official.photo);

  return (
    <div className="card overflow-hidden">
      <div
        className={cn(
          "relative flex items-center justify-center",
          hasPhoto
            ? "bg-gradient-to-br from-slate-100 via-white to-slate-50"
            : "bg-gradient-to-br from-slate-100 via-primary-50 to-white p-8"
        )}
      >
        {hasPhoto ? (
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={official.photo}
              alt={`Photo de ${official.title}`}
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-contain"
            />
          </div>
        ) : (
          <div className="relative">
            <Avatar
              name={official.name || official.title}
              seed={shortSeed(official.role)}
              photo={official.photo}
              size="xl"
            />
            <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-400 shadow-sm">
              <IconCamera className="h-3 w-3" />
              Photo à publier
            </span>
          </div>
        )}
      </div>
      <div className="p-6 text-center">
        <Badge tone="primary">{badge ?? official.role}</Badge>
        <h3 className="mt-3 text-xl font-extrabold text-slate-900">{official.title}</h3>
        {official.name && <p className="mt-1 text-sm text-slate-500">{official.name}</p>}
        {official.since && (
          <p className="mt-2 text-xs uppercase tracking-wider text-slate-400">
            En fonction depuis {official.since}
          </p>
        )}
      </div>
    </div>
  );
}