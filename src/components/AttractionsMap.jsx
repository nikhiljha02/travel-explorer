import { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  ScaleControl,
  TileLayer,
  useMap,
  ZoomControl,
} from "react-leaflet";
import L from "leaflet";
import DestinationPhoto from "./trip/DestinationPhoto.jsx";

import "leaflet/dist/leaflet.css";
import "../styles/attraction-map.css";

function MapFocus({ spots, selectedSpot }) {
  const map = useMap();
  const previousSpotId = useRef(selectedSpot?.id);

  useEffect(() => {
    const points = spots
      .filter((spot) => Number.isFinite(spot.latitude) && Number.isFinite(spot.longitude))
      .map((spot) => [spot.latitude, spot.longitude]);

    if (points.length > 1) {
      map.fitBounds(points, { padding: [48, 48], maxZoom: 12 });
    } else if (points.length === 1) {
      map.setView(points[0], 13);
    }
  }, [map, spots]);

  useEffect(() => {
    if (!selectedSpot) return;
    if (previousSpotId.current !== selectedSpot.id) {
      map.flyTo([selectedSpot.latitude, selectedSpot.longitude], Math.max(map.getZoom(), 13), {
        duration: 0.45,
      });
    }
    previousSpotId.current = selectedSpot.id;
  }, [map, selectedSpot]);

  return null;
}

function AttractionsMap({ attractions = [], destination = "" }) {
  const validAttractions = useMemo(
    () =>
      attractions.filter(
        (spot) =>
          Number.isFinite(Number(spot.latitude)) &&
          Number.isFinite(Number(spot.longitude)) &&
          Math.abs(Number(spot.latitude)) <= 90 &&
          Math.abs(Number(spot.longitude)) <= 180,
      ),
    [attractions],
  );
  const [selectedId, setSelectedId] = useState(validAttractions[0]?.id);
  const activeSelectedId = validAttractions.some((spot) => spot.id === selectedId)
    ? selectedId
    : validAttractions[0]?.id;
  const selectedSpot = validAttractions.find((spot) => spot.id === activeSelectedId);

  if (validAttractions.length === 0) {
    return (
      <div className="flex min-h-48 items-center justify-center rounded-2xl bg-[#eef1e9] px-6 text-center text-sm text-[#657269]">
        The guide did not return map locations for this destination. Try generating the plan again.
      </div>
    );
  }

  const center = [validAttractions[0].latitude, validAttractions[0].longitude];

  return (
    <div>
      <div className="h-[360px] overflow-hidden rounded-2xl border border-[#e7e9e2] bg-[#edf0e9] sm:h-[460px]">
        <MapContainer
          center={center}
          zoom={11}
          scrollWheelZoom
          zoomControl={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ZoomControl position="topright" />
          <ScaleControl position="bottomleft" imperial={false} />
          <MapFocus spots={validAttractions} selectedSpot={selectedSpot} />
          {validAttractions.map((spot, index) => {
            const active = spot.id === activeSelectedId;
            const markerIcon = L.divIcon({
              className: "trip-spot-marker-wrap",
              html: `<span class="trip-spot-marker${active ? " is-active" : ""}">${index + 1}</span>`,
              iconSize: [34, 34],
              iconAnchor: [17, 17],
            });

            return (
              <Marker
                key={spot.id}
                position={[spot.latitude, spot.longitude]}
                icon={markerIcon}
                eventHandlers={{ click: () => setSelectedId(spot.id) }}
              >
                <Popup>
                  <div className="min-w-36">
                    <strong>{spot.name}</strong>
                    <p className="mb-2 mt-1 text-xs text-[#69746c]">
                      {spot.city} · {spot.category}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${spot.name}, ${spot.address}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#526849]"
                    >
                      Open directions
                    </a>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {validAttractions.map((spot, index) => (
          <article
            key={spot.id}
            className={`overflow-hidden rounded-xl border transition ${
              spot.id === activeSelectedId
                ? "border-[#829779] bg-[#f3f6ef]"
                : "border-[#e8e9e4] bg-white"
            }`}
          >
            <div className="relative h-40 bg-[#e9eee5]">
              <DestinationPhoto
                query={[spot.name, spot.city, destination].filter(Boolean).join(" ")}
                destination={[spot.city, destination].filter(Boolean).join(" ")}
              />
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(spot.id)}
              aria-pressed={spot.id === activeSelectedId}
              className="w-full p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#657c5b]"
            >
              <span className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#657c5b] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-semibold text-[#30352e]">{spot.name}</span>
                  <span className="mt-1 block text-xs text-[#7a8077]">
                    {spot.city} · {spot.category}
                  </span>
                </span>
              </span>
              <span className="mt-3 block text-sm leading-6 text-[#626a61]">
                {spot.description}
              </span>
              <span className="mt-3 block text-xs leading-5 text-[#788071]">
                {spot.best_time} · {spot.visit_duration}
              </span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

export default AttractionsMap;
