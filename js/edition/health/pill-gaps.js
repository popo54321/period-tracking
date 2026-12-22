import { daysBetween } from '../../core/dates.js';

const SHORTEST_BREAK = 4;
const DAYS_BETWEEN_BREAKS = 21;

// A gap only counts as a break when it comes at least 21 days after the last one, or after 21 days of ticks we can see.
export function splitGaps(dates, tookPill, breakLength) {
  const missed = [];
  const breakDays = [];
  let packStartedOn = dates[0];
  let gap = [];
  const closeGap = (nextTick = null) => {
    if (!gap.length) return;
    const isInTime = daysBetween(packStartedOn, gap[0]) >= DAYS_BETWEEN_BREAKS;
    const isBreak = breakLength > 0 && isInTime && (!nextTick || gap.length >= SHORTEST_BREAK);
    breakDays.push(...(isBreak ? gap.slice(0, breakLength) : []));
    missed.push(...(isBreak ? gap.slice(breakLength) : gap));
    if (isBreak && nextTick) packStartedOn = nextTick;
    gap = [];
  };
  for (const date of dates) {
    if (tookPill(date)) closeGap(date);
    else gap.push(date);
  }
  closeGap();
  return { missed, breakDays };
}
