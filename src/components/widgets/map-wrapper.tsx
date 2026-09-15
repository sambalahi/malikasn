"use client";

import dynamic from "next/dynamic";
import type { MapMarker } from "@/components/widgets/leaflet-map";

const LeafletMap = dynamic(
  () => import("@/components/widgets/leaflet-map").then((m) => m.LeafletMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm text-slate-400">
        Chargement de la carte…
      </div>
    ),
  }
);

export function MapWrapper({
  center,
  markers = [],
  height = 380,
  zoom = 12,
}: {
  center: [number, number];
  markers?: MapMarker[];
  height?: number;
  zoom?: number;
}) {
  return (
    <div className="h-full">
      <LeafletMap center={center} markers={markers} height={height} zoom={zoom} />
    </div>
  );
}