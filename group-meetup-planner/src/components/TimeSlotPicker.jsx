// LTA's PCDForecast has no date parameter — it's a rolling same-day forecast,
// so picking a future date would silently compare against data that doesn't
// cover it. Clamp to today so that failure mode can't happen.
function getTodayBounds() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 30, 0, 0);
  return { start, end };
}

/**
 * Controlled datetime input for the target meetup time, with quick
 * +/- 30 minute nudge buttons.
 */
export default function TimeSlotPicker({ value, onChange, label = 'Target meetup time' }) {
  const { start, end } = getTodayBounds();

  function clamp(date) {
    if (date < start) return start;
    if (date > end) return end;
    return date;
  }

  function nudge(minutes) {
    const next = new Date(value);
    next.setMinutes(next.getMinutes() + minutes);
    onChange(clamp(next));
  }

  function handleInputChange(e) {
    if (!e.target.value) return;
    onChange(clamp(new Date(e.target.value)));
  }

  return (
    <div className="time-slot-picker">
      <label htmlFor="target-time" className="field-label">
        {label}
      </label>
      <div className="time-slot-picker__row">
        <button type="button" onClick={() => nudge(-30)} aria-label="30 minutes earlier">
          −30m
        </button>
        <input
          id="target-time"
          type="datetime-local"
          min={toLocalInputValue(start)}
          max={toLocalInputValue(end)}
          value={toLocalInputValue(value)}
          onChange={handleInputChange}
        />
        <button type="button" onClick={() => nudge(30)} aria-label="30 minutes later">
          +30m
        </button>
      </div>
      <p className="time-slot-picker__hint">
        Forecast covers today only — LTA doesn't publish crowd forecasts for future dates.
      </p>
    </div>
  );
}

function toLocalInputValue(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
