import { useEffect } from 'react';
import { Circle, MapContainer, Marker, TileLayer, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const pinIcon = L.divIcon({
  className: 'map-pin-icon',
  html: '<div class="map-pin-icon__dot"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const markerIcon = L.divIcon({
  className: 'map-marker-icon',
  html: '<div class="map-marker-icon__dot"></div>',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

function ClickToPick({ onPick }) {
  useMapEvents({
    click(e) {
      onPick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

// Recenters the map when the pin changes from outside a map click (e.g. the
// manual lat/lng inputs), without fighting the user's own pan/zoom otherwise.
function FlyToPin({ pin }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([pin.lat, pin.lng], map.getZoom(), { duration: 0.5 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin.lat, pin.lng]);
  return null;
}

/**
 * Free OpenStreetMap tiles via Leaflet — no API key, no Google Maps billing.
 * `markers` is a generic list of points of interest (carparks, stations, ...):
 * [{ id, lat, lng, tooltip, onClick? }]
 */
export default function MapPinPicker({ pin, onPick, radiusKm, markers = [] }) {
  return (
    <div className="map-pin-picker">
      <MapContainer center={[pin.lat, pin.lng]} zoom={14} scrollWheelZoom className="map-pin-picker__map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickToPick onPick={onPick} />
        <FlyToPin pin={pin} />

        {radiusKm && (
          <Circle
            center={[pin.lat, pin.lng]}
            radius={radiusKm * 1000}
            pathOptions={{ color: '#aa3bff', weight: 1, fillOpacity: 0.08 }}
          />
        )}

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={[marker.lat, marker.lng]}
            icon={markerIcon}
            eventHandlers={marker.onClick ? { click: marker.onClick } : undefined}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              {marker.tooltip}
            </Tooltip>
          </Marker>
        ))}

        <Marker position={[pin.lat, pin.lng]} icon={pinIcon} />
      </MapContainer>
      <p className="map-pin-picker__hint">Click anywhere on the map to drop the pin.</p>
    </div>
  );
}
