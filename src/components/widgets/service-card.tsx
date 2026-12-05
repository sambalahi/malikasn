import Link from "next/link";
import type { ComponentType } from "react";
import type { IconProps } from "@/components/icons";
import {
  IconAlertCircle,
  IconArrowRight,
  IconAuthority,
  IconBuilding,
  IconDocument,
  IconLand,
  IconLayers,
  IconMap,
  IconMegaphone,
  IconMoney,
  IconParking,
  IconScale,
  IconStore,
  IconTarget,
  IconWallet,
  IconWrench,
} from "@/components/icons";
import { cn } from "@/lib/utils";

export const serviceIcons: Record<string, ComponentType<IconProps>> = {
  "etat-civil": IconAuthority,
  urbanisme: IconLand,
  fiscalite: IconMoney,
  paiement: IconWallet,
  autorisations: IconDocument,
  reclamations: IconAlertCircle,
  "location-salles": IconBuilding,
  "equipements-sportifs": IconTarget,
  "marches-occupations": IconStore,
  legalisations: IconScale,
  bornage: IconMap,
  voirie: IconWrench,
  publicite: IconMegaphone,
  stationnement: IconParking,
  autres: IconLayers,
};

export function ServiceCard({
  slug,
  name,
  description,
  className,
}: {
  slug: string;
  name: string;
  description?: string;
  className?: string;
}) {
  const Icon = serviceIcons[slug] ?? IconLayers;

  return (
    <Link
      href={`/services/${slug}`}
      className={cn(
        "card card-hover group relative flex h-full flex-col overflow-hidden p-6",
        className
      )}
    >
      {/* Halo au survol */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary-50 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <span className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-primary-600 group-hover:text-white group-hover:shadow-glow-primary">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="relative text-base font-bold text-slate-900 transition-colors duration-200 group-hover:text-primary-600">
        {name}
      </h3>
      {description && (
        <p className="relative mt-1.5 line-clamp-2 flex-1 text-sm text-slate-500">
          {description}
        </p>
      )}
      <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors duration-200">
        Voir la démarche
        <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}