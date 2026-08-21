# Group Meetup Planner

Two features, both backed by free Singapore open-data sources (data.gov.sg / LTA DataMall):

1. **MRT Gathering Coordinator** — pick a train line and a target meetup time; see each
   station's predicted crowd level (Low/Moderate/High) across a ±1hr window, with the
   best (lowest-crowd) time slot highlighted.
2. **Nearest Carpark Finder** — click a location on the map (Leaflet + OpenStreetMap tiles,
   no API key, no Google Maps billing) or type lat/lng directly, and see nearby carparks
   (HDB/LTA/URA) sorted by available lots or distance, with a staleness indicator on the
   data timestamp.

## Structure

```
group-meetup-planner/   # Vite + React frontend
server/                 # Express proxy that holds the LTA DataMall AccountKey
```

LTA DataMall's API is not CORS-enabled for browser calls and requires an `AccountKey`
header, so the frontend never calls it directly — it goes through the `server/` proxy.
By default the frontend runs entirely on **mock data** shaped to match LTA's real JSON
responses (`src/services/mockData/`), so you can develop and demo without an API key.

## Getting started (mock mode — no API key needed)

```bash
cd group-meetup-planner
npm install
npm run dev
```

Open the printed local URL. `VITE_USE_MOCK` defaults to `true`, so no backend is required.

## Switching to live LTA data

1. Register for an AccountKey: https://datamall.lta.gov.sg/content/datamall/en/request-for-api.html
   (approval isn't instant, so do this early).
2. In `server/`, copy `.env.example` to `.env` and fill in `LTA_ACCOUNT_KEY`.
3. Start the proxy:
   ```bash
   cd server
   npm install
   npm run dev
   ```
4. In `group-meetup-planner/`, copy `.env.example` to `.env` and set `VITE_USE_MOCK=false`.
5. Run the frontend (`npm run dev`) — Vite's dev server proxies `/api/*` to
   `http://localhost:4000`, so no other config is needed.

Swapping mock → live is exactly that one env var; every mock function in
`src/services/*Service.js` returns the same shape as its live counterpart.

## Notes

- LTA's `CarParkAvailabilityv2` endpoint returns *all* carparks nationwide with no
  location filter, so radius filtering happens client-side (`src/utils/distance.js`).
- LTA's real API exposes `AvailableLots` but not a total-capacity figure, so the carpark
  list shows available lots + lot type rather than an "available/total" ratio that the
  live API couldn't back up.
- The MRT line/station data in `src/data/mrtLines.js` is a representative subset per
  line, not the full station list — swap in the complete set once you have it.
