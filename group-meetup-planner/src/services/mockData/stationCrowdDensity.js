import { MRT_LINES } from '../../data/mrtLines';

// Deterministic PRNG so mock crowd levels stay stable across re-renders
// instead of jumping around every time a component reads them.
function mulberry32(seed) {
  let t = seed;
  return function random() {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return h >>> 0;
}

function baseCrowdScore(hour, isInterchange) {
  const morningPeak = Math.exp(-((hour - 8) ** 2) / 2);
  const eveningPeak = Math.exp(-((hour - 18.5) ** 2) / 2);
  const score = Math.max(morningPeak, eveningPeak) * 0.8 + 0.1;
  return isInterchange ? Math.min(1, score * 1.25) : score;
}

function scoreToLevel(score, jitter) {
  const adjusted = score + jitter;
  if (adjusted > 0.62) return 'h';
  if (adjusted > 0.32) return 'm';
  return 'l';
}

/**
 * Builds a response shaped like LTA DataMall's real PCDForecast endpoint:
 * { "odata.metadata": ..., "value": [{ Date, Stations: [{ Station, Interval: [{Start, CrowdLevel}] }] }] }
 * (single value entry per query; no Line/Direction/End fields — verified against the live API.)
 */
export function mockStationCrowdForecast(trainLine, forDate = new Date()) {
  const line = MRT_LINES[trainLine];
  if (!line) {
    throw new Error(`Unknown train line: ${trainLine}`);
  }

  const dateStr = forDate.toISOString().slice(0, 10);

  const stations = line.stations.map((station) => {
    const rand = mulberry32(hashString(`${station.code}-${dateStr}`));
    const intervals = [];

    for (let minutes = 0; minutes < 24 * 60; minutes += 30) {
      const start = new Date(`${dateStr}T00:00:00`);
      start.setMinutes(start.getMinutes() + minutes);

      const hour = minutes / 60;
      const score = baseCrowdScore(hour, station.interchange);
      const jitter = (rand() - 0.5) * 0.3;

      intervals.push({
        Start: start.toISOString(),
        CrowdLevel: scoreToLevel(score, jitter),
      });
    }

    return { Station: station.code, Interval: intervals };
  });

  return {
    'odata.metadata': 'https://datamall2.mytransport.sg/ltaodataservice/$metadata#PcdForecast',
    value: [{ Date: `${dateStr}T00:00:00+08:00`, Stations: stations }],
  };
}
