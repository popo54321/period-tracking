const SHORTEST_BREAK = 4;
const LONGEST_BREAK = 7;

export function splitGaps(dates, tookPill, hasBreaks) {
  const missed = [];
  const breakDays = [];
  let gap = [];
  const closeGap = () => {
    const isBreak = hasBreaks && gap.length >= SHORTEST_BREAK;
    breakDays.push(...(isBreak ? gap.slice(0, LONGEST_BREAK) : []));
    missed.push(...(isBreak ? gap.slice(LONGEST_BREAK) : gap));
    gap = [];
  };
  for (const date of dates) {
    if (tookPill(date)) closeGap();
    else gap.push(date);
  }
  closeGap();
  return { missed, breakDays };
}
