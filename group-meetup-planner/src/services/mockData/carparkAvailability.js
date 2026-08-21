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

// A spread of real Singapore carpark developments with approximate
// coordinates, so radius search has plausible results wherever the user
// pins a meetup location.
const CARPARK_SEEDS = [
  { id: 'HE12', area: 'Marina', development: 'Suntec City', lat: 1.2936, lng: 103.8578, totalLots: 1620, agency: 'LTA' },
  { id: 'RHM', area: 'Marina', development: 'Raffles City', lat: 1.2934, lng: 103.8532, totalLots: 890, agency: 'LTA' },
  { id: 'BE1', area: 'Bugis', development: 'Bugis Junction', lat: 1.2996, lng: 103.8555, totalLots: 460, agency: 'LTA' },
  { id: 'ORC1', area: 'Orchard', development: 'ION Orchard', lat: 1.3039, lng: 103.8318, totalLots: 900, agency: 'URA' },
  { id: 'ORC2', area: 'Orchard', development: 'Wisma Atria', lat: 1.3044, lng: 103.8327, totalLots: 350, agency: 'URA' },
  { id: 'DTN1', area: 'Downtown Core', development: 'Marina Bay Sands', lat: 1.2836, lng: 103.8607, totalLots: 2500, agency: 'LTA' },
  { id: 'CTN1', area: 'Chinatown', development: 'People\'s Park Complex', lat: 1.2847, lng: 103.8434, totalLots: 520, agency: 'HDB' },
  { id: 'OTP1', area: 'Outram', development: 'Outram Park', lat: 1.2802, lng: 103.8394, totalLots: 300, agency: 'HDB' },
  { id: 'HBF1', area: 'HarbourFront', development: 'VivoCity', lat: 1.2643, lng: 103.8227, totalLots: 2400, agency: 'LTA' },
  { id: 'PYL1', area: 'Paya Lebar', development: 'PLQ Mall', lat: 1.3177, lng: 103.8929, totalLots: 1100, agency: 'URA' },
  { id: 'TPN1', area: 'Tampines', development: 'Tampines Mall', lat: 1.3529, lng: 103.9455, totalLots: 800, agency: 'HDB' },
  { id: 'JRE1', area: 'Jurong East', development: 'JEM', lat: 1.3331, lng: 103.7436, totalLots: 1000, agency: 'LTA' },
  { id: 'JRE2', area: 'Jurong East', development: 'Westgate', lat: 1.3345, lng: 103.7422, totalLots: 750, agency: 'URA' },
  { id: 'AMK1', area: 'Ang Mo Kio', development: 'AMK Hub', lat: 1.3697, lng: 103.8489, totalLots: 700, agency: 'HDB' },
  { id: 'BSH1', area: 'Bishan', development: 'Junction 8', lat: 1.3508, lng: 103.848, totalLots: 550, agency: 'HDB' },
  { id: 'SRG1', area: 'Serangoon', development: 'NEX', lat: 1.3506, lng: 103.8721, totalLots: 900, agency: 'URA' },
  { id: 'PGL1', area: 'Punggol', development: 'Waterway Point', lat: 1.4133, lng: 103.9023, totalLots: 850, agency: 'HDB' },
  { id: 'CLM1', area: 'Clementi', development: 'Clementi Mall', lat: 1.3151, lng: 103.7649, totalLots: 480, agency: 'HDB' },
  { id: 'NTN1', area: 'Newton', development: 'United Square', lat: 1.3131, lng: 103.8389, totalLots: 400, agency: 'URA' },
  { id: 'DBG1', area: 'Dhoby Ghaut', development: 'Plaza Singapura', lat: 1.301, lng: 103.8455, totalLots: 950, agency: 'URA' },
];

/**
 * Builds a response shaped like LTA DataMall's CarParkAvailabilityv2 endpoint:
 * { "odata.metadata": ..., "value": [{ CarParkID, Area, Development, Location, AvailableLots, LotType, Agency }] }
 * Location is "lat lng" as a single space-separated string, matching the real API.
 */
export function mockCarparkAvailability(now = new Date()) {
  // Bucket by 5-minute window so numbers hold steady between polls, then
  // shift, giving the "stale after 5 min" UI something real to demonstrate.
  const bucket = Math.floor(now.getTime() / (5 * 60 * 1000));

  const value = CARPARK_SEEDS.map((cp) => {
    const rand = mulberry32(hashString(`${cp.id}-${bucket}`));
    const occupancyRatio = 0.2 + rand() * 0.75;
    const availableLots = Math.max(0, Math.round(cp.totalLots * (1 - occupancyRatio)));

    return {
      CarParkID: cp.id,
      Area: cp.area,
      Development: cp.development,
      Location: `${cp.lat.toFixed(4)} ${cp.lng.toFixed(4)}`,
      AvailableLots: availableLots,
      LotType: 'C',
      Agency: cp.agency,
    };
  });

  return {
    'odata.metadata': 'https://datamall2.mytransport.sg/ltaodataservice/$metadata#CarParkAvailabilityv2',
    value,
    timestamp: now.toISOString(),
  };
}
