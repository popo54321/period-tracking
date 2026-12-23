import { addDays, daysBetween } from '../../core/dates.js';
import { SPOTTING } from '../../core/periods.js';
import { isDuringPregnancy } from '../../core/pregnancy.js';
import { average } from '../../core/statistics.js';
import { PAIN_CAN_START_DAYS_BEFORE } from './checks.js';
import { HEAVY_SIGNS, OTHER_SIGNS, PAIN_LEVELS, PAIN_SIGNS, signsOn } from './signs.js';


function tally(ids) {
  const counts = new Map();
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
  return [...counts].map(([id, days]) => ({ id, days })).sort((a, b) => b.days - a.days);
}

function range(values) {
  return values.length ? { average: Math.round(average(values)), shortest: Math.min(...values), longest: Math.max(...values), count: values.length } : null;
}

const worstPain = (entries) => PAIN_LEVELS.findLast((level) => entries.some((entry) => entry.pain === level)) ?? null;

export function summarise({ logs, analysis, from }) {
  const { today, pregnancies } = analysis;
  const days = Object.entries(logs)
    .filter(([date]) => date >= from && date <= today && !isDuringPregnancy(date, pregnancies))
    .sort(([a], [b]) => (a < b ? -1 : 1));
  const between = (start, end) => days.filter(([date]) => date >= start && date <= end).map(([, entry]) => entry);
  const periods = analysis.periods.filter((period) => period.start >= from && !isDuringPregnancy(period.start, pregnancies));
  const rows = periods.map((period) => {
    const bleeding = between(period.start, period.end);
    const painDays = between(addDays(period.start, -PAIN_CAN_START_DAYS_BEFORE), period.end);
    const cycle = analysis.cycles.find((candidate) => candidate.start === period.start);
    return {
      start: period.start,
      periodDays: period.ended || period.loggedDays > 1 ? period.length : null,
      cycleDays: cycle?.kind === 'counted' ? cycle.length : null,
      gapDays: cycle && !['counted', 'pregnancy'].includes(cycle.kind) && !cycle.markedForgotten ? cycle.length : null,
      gapIsReal: Boolean(cycle?.confirmedReal),
      isLatest: !cycle,
      heavyDays: bleeding.filter((entry) => entry.flow === 'heavy').length,
      heavySigns: tally(bleeding.flatMap(signsOn).filter((sign) => HEAVY_SIGNS.includes(sign))),
      worstPain: worstPain(painDays),
      limitedDays: painDays.filter((entry) => entry.limited).length,
    };
  });
  const entries = days.map(([, entry]) => entry);
  const otherBleeds = analysis.setAside.filter((bleed) => bleed.start >= from && !isDuringPregnancy(bleed.start, pregnancies));
  const isInPeriod = (date) => [...analysis.periods, ...analysis.setAside].some((period) => date >= addDays(period.start, -PAIN_CAN_START_DAYS_BEFORE) && date <= period.end);
  return {
    from,
    to: today,
    daysInRange: daysBetween(from, today) + 1,
    daysLogged: days.length,
    periods: rows.reverse(),
    otherBleeds: otherBleeds.map(({ start, length }) => ({ start, days: length })).reverse(),
    cycleLength: range(rows.map((row) => row.cycleDays).filter(Boolean)),
    periodLength: range(rows.map((row) => row.periodDays).filter(Boolean)),
    painSignsNearPeriod: days.filter(([date, entry]) => isInPeriod(date) && signsOn(entry).some((sign) => PAIN_SIGNS.includes(sign))).length,
    spottingDays: entries.filter((entry) => entry.flow === SPOTTING).length,
    pain: PAIN_LEVELS.map((level) => ({ id: level, days: entries.filter((entry) => entry.pain === level).length })).filter(({ days: amount }) => amount),
    painOutsidePeriods: days.filter(([date, entry]) => entry.pain && !isInPeriod(date)).length,
    limitedDays: entries.filter((entry) => entry.limited).length,
    signs: tally(entries.flatMap(signsOn).filter((sign) => OTHER_SIGNS.includes(sign))),
    symptoms: tally(entries.flatMap((entry) => entry.symptoms ?? [])),
    helped: tally(entries.flatMap((entry) => entry.helped ?? [])),
    notes: days.filter(([, entry]) => entry.note).map(([date, entry]) => ({ date, note: entry.note })),
  };
}
