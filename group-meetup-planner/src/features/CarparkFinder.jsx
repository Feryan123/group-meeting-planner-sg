import { useEffect, useMemo, useState } from 'react';
import { fetchCarparkAvailability, parseLocation } from '../services/carparkService';
import { haversineDistanceKm } from '../utils/distance';
import CarparkFilterControls from '../components/CarparkFilterControls';
import CarparkListItem from '../components/CarparkListItem';
import MapPinPicker from '../components/MapPinPicker';

const DEFAULT_LOCATION = { lat: 1.3521, lng: 103.8198 }; // central Singapore

export default function CarparkFinder() {
  const [pin, setPin] = useState(DEFAULT_LOCATION);
  const [latInput, setLatInput] = useState(String(DEFAULT_LOCATION.lat));
  const [lngInput, setLngInput] = useState(String(DEFAULT_LOCATION.lng));
  const [radiusKm, setRadiusKm] = useState(1);
  const [sortBy, setSortBy] = useState('lots');
  const [carparks, setCarparks] = useState([]);
  const [timestamp, setTimestamp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function load() {
    setLoading(true);
    setError(null);
    fetchCarparkAvailability()
      .then((data) => {
        setCarparks(data.value);
        setTimestamp(data.timestamp ?? new Date().toISOString());
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    // load() sets loading/error state up front so the UI shows a spinner
    // immediately, before the fetch resolves — the standard fetch-on-mount pattern.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  function handleSetPin(e) {
    e.preventDefault();
    const lat = Number(latInput);
    const lng = Number(lngInput);
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      setPin({ lat, lng });
    }
  }

  function handleMapPick(nextPin) {
    setPin(nextPin);
    setLatInput(nextPin.lat.toFixed(5));
    setLngInput(nextPin.lng.toFixed(5));
  }

  const results = useMemo(() => {
    return carparks
      .map((cp) => {
        const location = parseLocation(cp.Location);
        return { ...cp, ...location, distanceKm: haversineDistanceKm(pin, location) };
      })
      .filter((cp) => cp.distanceKm <= radiusKm)
      .sort((a, b) => (sortBy === 'lots' ? b.AvailableLots - a.AvailableLots : a.distanceKm - b.distanceKm));
  }, [carparks, pin, radiusKm, sortBy]);

  return (
    <div className="feature">
      <MapPinPicker
        pin={pin}
        onPick={handleMapPick}
        radiusKm={radiusKm}
        markers={results.map((cp) => ({
          id: cp.CarParkID,
          lat: cp.lat,
          lng: cp.lng,
          tooltip: `${cp.Development} · ${cp.AvailableLots} lots`,
        }))}
      />

      <form className="pin-form" onSubmit={handleSetPin}>
        <div className="field-group">
          <label htmlFor="lat-input" className="field-label">
            Latitude
          </label>
          <input id="lat-input" type="number" step="0.0001" value={latInput} onChange={(e) => setLatInput(e.target.value)} />
        </div>
        <div className="field-group">
          <label htmlFor="lng-input" className="field-label">
            Longitude
          </label>
          <input id="lng-input" type="number" step="0.0001" value={lngInput} onChange={(e) => setLngInput(e.target.value)} />
        </div>
        <button type="submit">Set pin</button>
      </form>

      <CarparkFilterControls
        radiusKm={radiusKm}
        onRadiusChange={setRadiusKm}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onRefresh={load}
        loading={loading}
      />

      {error && <p className="error-text">{error}</p>}
      {!error && !loading && results.length === 0 && (
        <p className="loading-text">No carparks within {radiusKm} km of this pin. Try a wider radius.</p>
      )}

      <ul className="carpark-list">
        {results.map((cp) => (
          <CarparkListItem key={cp.CarParkID} carpark={cp} timestamp={timestamp} />
        ))}
      </ul>
    </div>
  );
}
