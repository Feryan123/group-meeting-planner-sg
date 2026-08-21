// Representative station set per line (not exhaustive) with approximate
// coordinates, enough to demo crowd-forecast comparisons across a line.
// Swap in the full LTA station list here once you have it.
export const MRT_LINES = {
  NSL: {
    code: 'NSL',
    name: 'North South Line',
    color: '#d42e12',
    stations: [
      { code: 'NS1', name: 'Jurong East', lat: 1.3329, lng: 103.7436, interchange: true },
      { code: 'NS4', name: 'Choa Chu Kang', lat: 1.3854, lng: 103.7443, interchange: false },
      { code: 'NS8', name: 'Yishun', lat: 1.4295, lng: 103.835, interchange: false },
      { code: 'NS16', name: 'Ang Mo Kio', lat: 1.37, lng: 103.8495, interchange: false },
      { code: 'NS17', name: 'Bishan', lat: 1.3512, lng: 103.8486, interchange: true },
      { code: 'NS21', name: 'Newton', lat: 1.3127, lng: 103.8383, interchange: true },
      { code: 'NS22', name: 'Orchard', lat: 1.3041, lng: 103.8318, interchange: false },
      { code: 'NS24', name: 'Dhoby Ghaut', lat: 1.2989, lng: 103.8455, interchange: true },
      { code: 'NS25', name: 'City Hall', lat: 1.2931, lng: 103.852, interchange: true },
      { code: 'NS26', name: 'Raffles Place', lat: 1.2836, lng: 103.8515, interchange: true },
    ],
  },
  EWL: {
    code: 'EWL',
    name: 'East West Line',
    color: '#009645',
    stations: [
      { code: 'EW1', name: 'Pasir Ris', lat: 1.373, lng: 103.9493, interchange: false },
      { code: 'EW4', name: 'Tampines', lat: 1.3535, lng: 103.9451, interchange: true },
      { code: 'EW8', name: 'Paya Lebar', lat: 1.318, lng: 103.8925, interchange: true },
      { code: 'EW14', name: 'Bugis', lat: 1.3006, lng: 103.8559, interchange: true },
      { code: 'EW16', name: 'Raffles Place', lat: 1.2836, lng: 103.8515, interchange: true },
      { code: 'EW21', name: 'Outram Park', lat: 1.2802, lng: 103.8394, interchange: true },
      { code: 'EW24', name: 'Jurong East', lat: 1.3329, lng: 103.7436, interchange: true },
      { code: 'EW27', name: 'Clementi', lat: 1.3151, lng: 103.7649, interchange: false },
    ],
  },
  NEL: {
    code: 'NEL',
    name: 'North East Line',
    color: '#9900aa',
    stations: [
      { code: 'NE1', name: 'HarbourFront', lat: 1.2653, lng: 103.8218, interchange: true },
      { code: 'NE3', name: 'Outram Park', lat: 1.2802, lng: 103.8394, interchange: true },
      { code: 'NE4', name: 'Chinatown', lat: 1.2846, lng: 103.844, interchange: true },
      { code: 'NE6', name: 'Clarke Quay', lat: 1.2884, lng: 103.8465, interchange: false },
      { code: 'NE7', name: 'Dhoby Ghaut', lat: 1.2989, lng: 103.8455, interchange: true },
      { code: 'NE12', name: 'Serangoon', lat: 1.3495, lng: 103.8735, interchange: true },
      { code: 'NE14', name: 'Hougang', lat: 1.3712, lng: 103.8926, interchange: false },
      { code: 'NE17', name: 'Punggol', lat: 1.4054, lng: 103.9022, interchange: false },
    ],
  },
  CCL: {
    code: 'CCL',
    name: 'Circle Line',
    color: '#fa9e0d',
    stations: [
      { code: 'CC1', name: 'Dhoby Ghaut', lat: 1.2989, lng: 103.8455, interchange: true },
      { code: 'CC3', name: 'Botanic Gardens', lat: 1.322, lng: 103.8156, interchange: true },
      { code: 'CC9', name: 'Buona Vista', lat: 1.307, lng: 103.7904, interchange: true },
      { code: 'CC13', name: 'one-north', lat: 1.2998, lng: 103.7873, interchange: false },
      { code: 'CC17', name: 'Paya Lebar', lat: 1.318, lng: 103.8925, interchange: true },
      { code: 'CC19', name: 'Bishan', lat: 1.3512, lng: 103.8486, interchange: true },
      { code: 'CC21', name: 'Serangoon', lat: 1.3495, lng: 103.8735, interchange: true },
      { code: 'CC29', name: 'HarbourFront', lat: 1.2653, lng: 103.8218, interchange: true },
    ],
  },
  DTL: {
    code: 'DTL',
    name: 'Downtown Line',
    color: '#005ec4',
    stations: [
      { code: 'DT1', name: 'Bukit Panjang', lat: 1.3786, lng: 103.762, interchange: false },
      { code: 'DT9', name: 'Newton', lat: 1.3127, lng: 103.8383, interchange: true },
      { code: 'DT19', name: 'Bugis', lat: 1.3006, lng: 103.8559, interchange: true },
      { code: 'DT19B', name: 'Chinatown', lat: 1.2846, lng: 103.844, interchange: true },
      { code: 'DT27', name: 'Downtown', lat: 1.2792, lng: 103.8526, interchange: false },
      { code: 'DT35', name: 'Expo', lat: 1.3352, lng: 103.9612, interchange: true },
    ],
  },
  TEL: {
    code: 'TEL',
    name: 'Thomson-East Coast Line',
    color: '#9d5b25',
    stations: [
      { code: 'TE1', name: 'Woodlands North', lat: 1.4484, lng: 103.7857, interchange: false },
      { code: 'TE5', name: 'Caldecott', lat: 1.3378, lng: 103.8398, interchange: true },
      { code: 'TE9', name: 'Stevens', lat: 1.3199, lng: 103.8258, interchange: true },
      { code: 'TE17', name: 'Outram Park', lat: 1.2802, lng: 103.8394, interchange: true },
      { code: 'TE20', name: 'Gardens by the Bay', lat: 1.2816, lng: 103.8636, interchange: false },
      { code: 'TE22', name: 'Marina Bay', lat: 1.2764, lng: 103.8546, interchange: true },
    ],
  },
};

export const LINE_CODES = Object.keys(MRT_LINES);

// Flattened for direct station search / nearest-station lookup across lines.
// Interchanges appear once per line (each with that line's own station code),
// matching how LTA actually codes them (e.g. Dhoby Ghaut = NS24 / NE7 / CC1).
export const ALL_STATIONS = LINE_CODES.flatMap((lineCode) =>
  MRT_LINES[lineCode].stations.map((station) => ({ ...station, line: lineCode })),
);
