import { USE_MOCK, API_BASE } from '../config';
import { mockStationCrowdForecast } from './mockData/stationCrowdDensity';

/**
 * Fetches the Station Crowd Density forecast (PCDForecast) for a train line.
 * Returns LTA's native shape: { value: [{ Station, Line, Interval: [...] }] }
 */
export async function fetchStationCrowdForecast(trainLine) {
  if (USE_MOCK) {
    return mockStationCrowdForecast(trainLine);
  }

  const res = await fetch(`${API_BASE}/mrt/crowd-density?trainLine=${trainLine}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to fetch crowd density (${res.status})`);
  }
  return res.json();
}
