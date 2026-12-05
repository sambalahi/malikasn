"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function MapReady() {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
    const timer = setTimeout(() => map.invalidateSize(), 300);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
}

export interface MapMarker {
  position: [number, number];
  title: string;
  description?: string;
}

const defaultIcon = L.icon({
  iconUrl:
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36"><path fill="#004D80" stroke="#ffffff" stroke-width="1.5" d="M12 1a7.5 7.5 0 0 0-7.5 7.5C4.5 14.5 12 23 12 23s7.5-8.5 7.5-14.5A7.5 7.5 0 0 0 12 1Z"/><circle cx="12" cy="8.5" r="3" fill="#ffffff"/></svg>`
    ),
  iconSize: [36, 36],
  iconAnchor: [18, 34],
  popupAnchor: [0, -32],
});

export function LeafletMap({
  center,
  markers = [],
  height = 380,
  zoom = 12,
  className = "",
}: {
  center: [number, number];
  markers?: MapMarker[];
  height?: number;
  zoom?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-200 ${className}`} style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full"
        scrollWheelZoom={false}
        style={{ height: "100%" }}
      >
        <MapReady />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((m, i) => (
          <Marker key={i} position={m.position} icon={defaultIcon}>
            <Popup>
              <div className="text-sm">
                <p className="font-bold text-slate-900">{m.title}</p>
                {m.description && <p className="text-slate-500">{m.description}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}