import { useEffect, useMemo, useState } from 'react';
import { ALL_STATIONS } from '../data/mrtLines';
import { haversineDistanceKm } from '../utils/distance';
import MapPinPicker from './MapPinPicker';

const RADIUS_OPTIONS_KM = [1, 2, 3, 5];
const DEFAULT_LOCATION = { lat: 1.2989, lng: 103.8455 }; // Dhoby Ghaut interchange

/**
 * Click a location, pick a search radius, and the closest MRT station within
 * that radius is detected automatically — an alternative to browsing a whole
 * line when you already know roughly where you want to meet.
 */
export default function NearestStationPicker({ onSelectStation }) {
  const [pin, setPin] = useState(DEFAULT_LOCATION);
  const [radiusKm, setRadiusKm] = useState(2);

  const nearby = useMemo(() => {
    return ALL_STATIONS.map((station) => ({ ...station, distanceKm: haversineDistanceKm(pin, station) }))
      .filter((station) => station.distanceKm <= radiusKm)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [pin, radiusKm]);

  useEffect(() => {
    if (nearby.length > 0) onSelectStation(nearby[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nearby]);

  return (
    <div className="nearest-station-picker">
      <MapPinPicker
        pin={pin}
        onPick={setPin}
        radiusKm={radiusKm}
        markers={nearby.map((s) => ({
          id: `${s.line}-${s.code}`,
          lat: s.lat,
          lng: s.lng,
          tooltip: `${s.name} (${s.code})`,
          onClick: () => onSelectStation(s),
        }))}
      />

      <div className="field-group">
        <label htmlFor="nearest-radius" className="field-label">
          Search radius
        </label>
        <select id="nearest-radius" value={radiusKm} onChange={(e) => setRadiusKm(Number(e.target.value))}>
          {RADIUS_OPTIONS_KM.map((km) => (
            <option key={km} value={km}>
              {km} km
            </option>
          ))}
        </select>
      </div>

      {nearby.length === 0 ? (
        <p className="loading-text">No stations within {radiusKm} km of this pin. Try a wider radius.</p>
      ) : (
        <ul className="nearby-station-list">
          {nearby.map((s, i) => (
            <li key={`${s.line}-${s.code}`}>
              <button type="button" onClick={() => onSelectStation(s)}>
                {i === 0 && <span className="nearest-badge">Nearest</span>}
                {s.name} <span className="station-card__code">{s.code}</span>
                <span className="nearby-station-list__distance">{s.distanceKm.toFixed(2)} km</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
