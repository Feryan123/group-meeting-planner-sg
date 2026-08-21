const RADIUS_OPTIONS_KM = [0.5, 1, 2, 5];

export default function CarparkFilterControls({ radiusKm, onRadiusChange, sortBy, onSortByChange, onRefresh, loading }) {
  return (
    <div className="carpark-filters">
      <div className="carpark-filters__group">
        <label htmlFor="radius-select" className="field-label">
          Radius
        </label>
        <select
          id="radius-select"
          value={radiusKm}
          onChange={(e) => onRadiusChange(Number(e.target.value))}
        >
          {RADIUS_OPTIONS_KM.map((km) => (
            <option key={km} value={km}>
              {km} km
            </option>
          ))}
        </select>
      </div>

      <div className="carpark-filters__group">
        <span className="field-label">Sort by</span>
        <div className="segmented-control">
          <button
            type="button"
            className={sortBy === 'lots' ? 'active' : ''}
            onClick={() => onSortByChange('lots')}
          >
            Available lots
          </button>
          <button
            type="button"
            className={sortBy === 'distance' ? 'active' : ''}
            onClick={() => onSortByChange('distance')}
          >
            Distance
          </button>
        </div>
      </div>

      <button type="button" className="refresh-button" onClick={onRefresh} disabled={loading}>
        {loading ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  );
}
