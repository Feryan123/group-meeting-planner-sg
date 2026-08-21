const STALE_MS = 5 * 60 * 1000;

function isStale(timestamp) {
  return Date.now() - new Date(timestamp).getTime() > STALE_MS;
}

/**
 * Single carpark row. Note: LTA's real CarParkAvailabilityv2 only exposes
 * AvailableLots (no total capacity), so we show available lots + lot type
 * rather than an "available/total" ratio that the live API can't back up.
 */
export default function CarparkListItem({ carpark, timestamp }) {
  const stale = isStale(timestamp);

  return (
    <li className="carpark-item">
      <div className="carpark-item__main">
        <h4>{carpark.Development}</h4>
        <p className="carpark-item__address">
          {carpark.Area} · {carpark.Agency} carpark
        </p>
      </div>

      <div className="carpark-item__stats">
        <span className="carpark-item__lots">
          {carpark.AvailableLots} lots
          <span className="carpark-item__lot-type"> ({carpark.LotType})</span>
        </span>
        <span className="carpark-item__distance">{carpark.distanceKm.toFixed(2)} km away</span>
      </div>

      <div className={`freshness-indicator ${stale ? 'freshness-indicator--stale' : ''}`}>
        {stale ? 'Data may be stale' : 'Up to date'} · {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </li>
  );
}
