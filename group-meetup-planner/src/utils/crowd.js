// LTA's PCDForecast reports crowd level as a single-letter code.
export const CROWD_LEVELS = {
  l: { label: 'Low', rank: 0 },
  m: { label: 'Moderate', rank: 1 },
  h: { label: 'High', rank: 2 },
};

export function crowdLabel(code) {
  return CROWD_LEVELS[code]?.label ?? 'Unknown';
}

export function crowdRank(code) {
  return CROWD_LEVELS[code]?.rank ?? 99;
}

/**
 * Given intervals for one station, keep only those whose start time falls
 * within [target - windowMinutes, target + windowMinutes].
 */
export function intervalsInWindow(intervals, targetDate, windowMinutes) {
  const targetMs = targetDate.getTime();
  const windowMs = windowMinutes * 60 * 1000;

  return intervals.filter((interval) => {
    const startMs = new Date(interval.Start).getTime();
    return Math.abs(startMs - targetMs) <= windowMs;
  });
}

/**
 * Across a station's intervals, find the one closest to target time among
 * those with the lowest crowd rank — i.e. "best (lowest-crowd) time slot".
 */
export function bestSlot(intervals, targetDate) {
  if (intervals.length === 0) return null;

  const targetMs = targetDate.getTime();

  return intervals.reduce((best, current) => {
    if (!best) return current;
    const bestRank = crowdRank(best.CrowdLevel);
    const currentRank = crowdRank(current.CrowdLevel);
    if (currentRank !== bestRank) return currentRank < bestRank ? current : best;

    const bestDelta = Math.abs(new Date(best.Start).getTime() - targetMs);
    const currentDelta = Math.abs(new Date(current.Start).getTime() - targetMs);
    return currentDelta < bestDelta ? current : best;
  }, null);
}
