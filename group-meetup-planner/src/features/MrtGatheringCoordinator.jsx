import { useEffect, useMemo, useState } from 'react';
import { MRT_LINES, LINE_CODES, ALL_STATIONS } from '../data/mrtLines';
import { fetchStationCrowdForecast } from '../services/mrtService';
import { intervalsInWindow, bestSlot, crowdRank } from '../utils/crowd';
import TimeSlotPicker from '../components/TimeSlotPicker';
import StationCrowdCard from '../components/StationCrowdCard';
import NearestStationPicker from '../components/NearestStationPicker';

const WINDOW_MINUTES = 60;

export default function MrtGatheringCoordinator() {
  const [pickerMode, setPickerMode] = useState('line');
  const [lineCode, setLineCode] = useState('NSL');
  const [targetTime, setTargetTime] = useState(() => roundToNext30(new Date()));
  const [meetingStation, setMeetingStation] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const line = MRT_LINES[lineCode];

  function handleLineChange(nextLineCode) {
    setLineCode(nextLineCode);
    setMeetingStation(null);
  }

  function handleStationSelect(entry) {
    setLineCode(entry.line);
    setMeetingStation(entry.code);
  }

  useEffect(() => {
    let cancelled = false;
    // Reset up front so the UI shows a spinner immediately when the line
    // changes, before the fetch resolves — the standard fetch-on-change pattern.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError(null);

    fetchStationCrowdForecast(lineCode)
      .then((data) => {
        if (!cancelled) setForecast(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lineCode]);

  const stationWindows = useMemo(() => {
    if (!forecast) return [];

    // LTA's PCDForecast nests every station for the queried line under a
    // single value[0].Stations array (one Date, no per-station Line/Direction).
    const stationRecords = forecast.value[0]?.Stations ?? [];

    return line.stations.map((station) => {
      const record = stationRecords.find((s) => s.Station === station.code);
      const windowed = record ? intervalsInWindow(record.Interval, targetTime, WINDOW_MINUTES) : [];
      return { station, intervals: windowed, best: bestSlot(windowed, targetTime) };
    });
  }, [forecast, line, targetTime]);

  const recommendedStation = useMemo(() => {
    if (stationWindows.length === 0) return null;

    // Once a specific station is chosen, recommend its own best slot rather
    // than whichever station on the line happens to be least crowded.
    if (meetingStation) {
      return stationWindows.find((sw) => sw.station.code === meetingStation) ?? null;
    }

    return stationWindows.reduce((best, current) => {
      if (!current.best) return best;
      if (!best || !best.best) return current;
      return crowdRank(current.best.CrowdLevel) < crowdRank(best.best.CrowdLevel) ? current : best;
    }, null);
  }, [stationWindows, meetingStation]);

  return (
    <div className="feature">
      <TimeSlotPicker value={targetTime} onChange={setTargetTime} />

      <div className="segmented-control">
        <button type="button" className={pickerMode === 'line' ? 'active' : ''} onClick={() => setPickerMode('line')}>
          Browse by line
        </button>
        <button
          type="button"
          className={pickerMode === 'nearest' ? 'active' : ''}
          onClick={() => setPickerMode('nearest')}
        >
          Find nearest to a location
        </button>
      </div>

      {pickerMode === 'line' ? (
        <div className="feature__controls">
          <div className="field-group">
            <label htmlFor="line-select" className="field-label">
              Train line
            </label>
            <select id="line-select" value={lineCode} onChange={(e) => handleLineChange(e.target.value)}>
              {LINE_CODES.map((code) => (
                <option key={code} value={code}>
                  {MRT_LINES[code].name} ({code})
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="station-jump" className="field-label">
              Jump to a specific station
            </label>
            <select
              id="station-jump"
              value={meetingStation ?? ''}
              onChange={(e) => {
                const entry = ALL_STATIONS.find((s) => s.code === e.target.value);
                if (entry) handleStationSelect(entry);
              }}
            >
              <option value="" disabled>
                Choose a station…
              </option>
              {LINE_CODES.map((code) => (
                <optgroup key={code} label={`${MRT_LINES[code].name} (${code})`}>
                  {MRT_LINES[code].stations.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.name} ({s.code})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>
      ) : (
        <NearestStationPicker onSelectStation={handleStationSelect} />
      )}

      {recommendedStation?.best && (
        <div className="recommendation-banner">
          Best time to gather at <strong>{recommendedStation.station.name}</strong> is{' '}
          <strong>
            {new Date(recommendedStation.best.Start).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </strong>{' '}
          — predicted {recommendedStation.best.CrowdLevel === 'l' ? 'low' : recommendedStation.best.CrowdLevel === 'm' ? 'moderate' : 'high'} crowd.
        </div>
      )}

      {error && <p className="error-text">{error}</p>}
      {loading && <p className="loading-text">Loading crowd forecast…</p>}

      <div className="station-list">
        {stationWindows.map(({ station, intervals, best }) => (
          <StationCrowdCard
            key={station.code}
            station={station}
            intervals={intervals}
            best={best}
            isMeetingStation={meetingStation === station.code}
            onSelectStation={setMeetingStation}
          />
        ))}
      </div>
    </div>
  );
}

function roundToNext30(date) {
  const rounded = new Date(date);
  rounded.setSeconds(0, 0);
  const remainder = rounded.getMinutes() % 30;
  if (remainder !== 0) rounded.setMinutes(rounded.getMinutes() + (30 - remainder));
  return rounded;
}
