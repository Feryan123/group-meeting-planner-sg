import { crowdLabel } from '../utils/crowd';

const LEVEL_CLASS = { l: 'crowd-chip--low', m: 'crowd-chip--moderate', h: 'crowd-chip--high' };

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * One station's crowd forecast across the selected time window, with the
 * best (lowest-crowd) slot highlighted.
 */
export default function StationCrowdCard({ station, intervals, best, isMeetingStation, onSelectStation }) {
  return (
    <article className={`station-card ${isMeetingStation ? 'station-card--selected' : ''}`}>
      <header className="station-card__header">
        <div>
          <h3>
            {station.name}
            {station.interchange && <span className="interchange-badge">Interchange</span>}
          </h3>
          <span className="station-card__code">{station.code}</span>
        </div>
        <button type="button" onClick={() => onSelectStation(station.code)}>
          {isMeetingStation ? 'Meeting here' : 'Gather here'}
        </button>
      </header>

      <div className="station-card__slots">
        {intervals.map((interval) => {
          const isBest = best && interval.Start === best.Start;
          return (
            <div
              key={interval.Start}
              className={`crowd-chip ${LEVEL_CLASS[interval.CrowdLevel] ?? ''} ${isBest ? 'crowd-chip--best' : ''}`}
              title={`${crowdLabel(interval.CrowdLevel)} crowd`}
            >
              <span className="crowd-chip__time">{formatTime(interval.Start)}</span>
              <span className="crowd-chip__level">{crowdLabel(interval.CrowdLevel)}</span>
              {isBest && <span className="crowd-chip__best-badge">Best</span>}
            </div>
          );
        })}
      </div>
    </article>
  );
}
