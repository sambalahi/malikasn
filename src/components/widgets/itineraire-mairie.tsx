"use client";

import { coordonnees } from "@/lib/data/commune";
import { IconCar, IconExternalLink, IconMapPin } from "@/components/icons";

const [lat, lon] = coordonnees.positionHotelDeVille;

type ItineraireLink = {
  label: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
};

const links: ItineraireLink[] = [
  {
    label: "Google Maps",
    url: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`,
    icon: IconCar,
  },
  {
    label: "Apple Plans",
    url: `https://maps.apple.com/?daddr=${lat},${lon}`,
    icon: IconCar,
  },
  {
    label: "Waze",
    url: `https://www.waze.com/ul?ll=${lat},${lon}&navigate=yes`,
    icon: IconCar,
  },
  {
    label: "OpenStreetMap",
    url: `https://www.openstreetmap.org/directions?to=${lat},${lon}`,
    icon: IconMapPin,
  },
];

export function ItineraireMairie() {
  return (
    <section className="mt-10 lg:mt-0 space-y-4">
      <div className="card p-5">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <IconCar className="h-5 w-5 text-primary-600" /> Itinéraire vers la Mairie
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Calculez votre itinéraire vers l&apos;Hôtel de Ville de Malika sans avoir à demander votre chemin.
        </p>
        <p className="mt-2 text-xs font-medium text-slate-500">
          Destination : {coordonnees.adresse}, {coordonnees.adresse2}
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface px-3 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:border-primary transition-colors"
            >
              <link.icon className="h-4 w-4" />
              <span>{link.label}</span>
              <IconExternalLink className="h-3.5 w-3.5 ml-auto opacity-50" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
