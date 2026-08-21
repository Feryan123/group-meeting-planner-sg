import { USE_MOCK, API_BASE } from '../config';
import { mockCarparkAvailability } from './mockData/carparkAvailability';

/**
 * Fetches carpark availability (CarParkAvailabilityv2 shape). LTA returns
 * every carpark nationwide with no location filter, so radius filtering
 * happens client-side in the feature component.
 * Returns { value: [...], timestamp } where timestamp is when the data was
 * captured (used to compute the "stale after 5 min" indicator).
 */
export async function fetchCarparkAvailability() {
  if (USE_MOCK) {
    return mockCarparkAvailability();
  }

  const res = await fetch(`${API_BASE}/carpark/availability`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to fetch carpark availability (${res.status})`);
  }
  return res.json();
}

/** Parses LTA's "lat lng" Location string into { lat, lng } numbers. */
export function parseLocation(locationStr) {
  const [lat, lng] = locationStr.split(' ').map(Number);
  return { lat, lng };
}
