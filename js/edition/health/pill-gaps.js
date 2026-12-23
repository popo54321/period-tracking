import { daysBetween } from '../../core/dates.js';

const SHORTEST_BREAK = 4;
const DAYS_BETWEEN_BREAKS = 21;

// A break starts at the earliest 21 days after the last one, or after 21 days of ticks we can see. Gaps before that are missed pills.
export function splitGaps(dates, tookPill, breakLength) {
  const missed = [];
  const breakDays = [];
  let packStartedOn = dates[0];
  let gap = [];
  const closeGap = (nextTick = null) => {
    if (!gap.length) return;
    const dueFrom = gap.findIndex((date) => daysBetween(packStartedOn, date) >= DAYS_BETWEEN_BREAKS);
    const rest = dueFrom < 0 ? [] : gap.slice(dueFrom);
    const isBreak = breakLength > 0 && rest.length > 0 && (!nextTick || rest.length >= SHORTEST_BREAK);
    const offDays = isBreak ? rest.slice(0, breakLength) : [];
    breakDays.push(...offDays);
    missed.push(...gap.filter((date) => !offDays.includes(date)));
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
