"use client";

import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import type { Bar } from "./BarCard";
import { useEffect } from "react";
import L from "leaflet";

const beerMarkerIcon = L.icon({
  iconUrl: "/markers/beer-marker.png",
  iconSize: [36, 36],      // adjust if needed
  iconAnchor: [18, 36],    // bottom-center anchors to the lat/lng point
  popupAnchor: [0, -36],   // if you later use popups
});



export default function BodegaMap({
  bars,
  onSelectBar,
}: {
  bars: Bar[];
  onSelectBar: (id: string) => void;
}) {
  return (
    <div className="h-[60vh] w-full overflow-hidden rounded-2xl shadow touch-none">
      <MapContainer
        center={[55.6761, 12.5683]} // Copenhagen
        zoom={13}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {bars.map((bar) => (
          <Marker
            key={bar.id}
            position={[bar.lat, bar.lng]}
            icon={beerMarkerIcon}
            eventHandlers={{
              click: () => onSelectBar(bar.id),
            }}
          />
        ))}

        <FitBounds bars={bars} />
      </MapContainer>
    </div>
  );
}

// Automatically fit map to visible bars
function FitBounds({ bars }: { bars: Bar[] }) {
  const map = useMap();

  useEffect(() => {
    if (!bars.length) return;

    const bounds = L.latLngBounds(
      bars.map((b) => [b.lat, b.lng] as [number, number])
    );

    map.fitBounds(bounds, { padding: [40, 40] });
  }, [bars, map]);

  return null;
}
