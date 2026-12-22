import { addDays, daysBetween } from './dates.js';
import { derivePeriods, periodContaining } from './periods.js';
import { classifyCycles, LONGEST_TYPICAL_CYCLE, LONGEST_VARYING_CYCLE, SHORTEST_REAL_CYCLE } from './cycles.js';
import { phaseLayout, phaseOnDay } from './phases.js';
import { learnMoodPattern, personaliseTiming } from './mood-pattern.js';
import { pregnancyChance, UNKNOWN_CHANCE } from './fertility.js';
import { pregnancyStretches, pregnancyStatus, isDuringPregnancy } from './pregnancy.js';
import { rateConfidence, collectWarnings } from './assessment.js';
import { recencyWeightedStats } from './statistics.js';

export const STANDARD_CYCLE_LENGTH = 28;
export const STANDARD_PERIOD_LENGTH = 5;

const CYCLES_REMEMBERED = 12;
const PERIODS_REMEMBERED = 8;
const LONGEST_PERIOD_TO_LEARN_FROM = 10;
const RECENCY_DECAY = 0.85;
const STANDARD_WEIGHT_IN_CYCLES = 2;
const STANDARD_VARIATION = 3.5;
const PREDICTIONS_AHEAD = 3;
const MARGIN_FOR_80_PERCENT = 1.28;
const LONGEST_CYCLE_TO_COLOUR = 60;
const SMALLEST_VARYING_MARGIN = 5;
const LARGEST_VARYING_MARGIN = 15;
const NARROWEST_VARYING_WINDOW = 5;

function estimateCycleLength(counted) {
  const lengths = counted.map((cycle) => cycle.length);
  const { mean, deviation } = recencyWeightedStats(lengths, RECENCY_DECAY);
  const count = lengths.length;
  const cycleLength = count
    ? (mean * count + STANDARD_CYCLE_LENGTH * STANDARD_WEIGHT_IN_CYCLES) / (count + STANDARD_WEIGHT_IN_CYCLES)
    : STANDARD_CYCLE_LENGTH;
  const variation = count >= 2 ? deviation : null;
  const spread = variation === null ? STANDARD_VARIATION : Math.max(1, (variation * count + STANDARD_VARIATION) / (count + 1));
  return { cycleLength, variation, spread, lengths };
}

function estimatePeriodLength(periods) {
  const lengths = periods
    .filter((period) => (period.ended || period.loggedDays >= 2) && period.length <= LONGEST_PERIOD_TO_LEARN_FROM)
    .map((period) => period.length)
    .slice(-PERIODS_REMEMBERED);
  if (!lengths.length) return STANDARD_PERIOD_LENGTH;
  return Math.round((lengths.reduce((sum, length) => sum + length, 0) + STANDARD_PERIOD_LENGTH) / (lengths.length + 1));
}

const marginFor = (spread, ahead) => Math.max(1, Math.round(MARGIN_FOR_80_PERCENT * spread * Math.sqrt(ahead)));

function varyingRange(lengths, cycleLength, spread) {
  const margin = Math.min(LARGEST_VARYING_MARGIN, Math.max(marginFor(spread, 1), SMALLEST_VARYING_MARGIN));
  if (lengths.length < 2) return { shortest: cycleLength - margin, longest: cycleLength + margin };
  return {
    shortest: Math.min(...lengths, cycleLength - SMALLEST_VARYING_MARGIN),
    longest: Math.max(...lengths, cycleLength + SMALLEST_VARYING_MARGIN),
  };
}

function currentCycle(lastPeriod, layout, variation, today, { phasesApply, range }) {
  const day = daysBetween(lastPeriod.start, today) + 1;
  const length = layout.cycleLength;
  const daysLate = phasesApply ? Math.max(0, day - (range?.longest ?? length)) : 0;
  return {
    start: lastPeriod.start,
    day,
    length,
    phase: phasesApply ? phaseOnDay(day, layout) : null,
    daysLate,
    daysToNextPeriod: length - day + 1,
    pregnancyChance: !phasesApply || day > length ? UNKNOWN_CHANCE : pregnancyChance(day, layout, variation),
  };
}

function predictPeriods(lastPeriod, cycleLength, spread, today, { phasesApply, range }) {
  const predictions = [];
  const expected = addDays(lastPeriod.start, cycleLength);
  if (!phasesApply && today > addDays(expected, marginFor(spread, 1))) return [];
  let start = expected;
  if (start <= today) start = addDays(today, 1);
  for (let ahead = 1; ahead <= PREDICTIONS_AHEAD; ahead++) {
    if (ahead > 1) start = addDays(predictions.at(-1).start, cycleLength);
    const margin = marginFor(spread, ahead);
    const earliest = addDays(start, -margin);
    predictions.push({ start, margin, earliest: earliest > today ? earliest : addDays(today, 1), latest: addDays(start, margin) });
  }
  if (range) {
    const earliest = addDays(lastPeriod.start, range.shortest);
    const latest = addDays(lastPeriod.start, range.longest);
    const soonestLatest = addDays(today, NARROWEST_VARYING_WINDOW);
    predictions[0].earliest = earliest > today ? earliest : addDays(today, 1);
    predictions[0].latest = latest > soonestLatest ? latest : soonestLatest;
  }
  return predictions;
}

export function analyse(data, today, { phasesApply = true, cyclesVary = false } = {}) {
  const logs = data.logs ?? {};
  const periods = derivePeriods(logs).filter((period) => period.start <= today);
  const pregnancies = pregnancyStretches(data.pregnancies ?? [], today);
  const isPregnantOn = (date) => isDuringPregnancy(date, pregnancies);
  const cycles = classifyCycles(periods, data.cycleNotes ?? {}, pregnancies, cyclesVary ? LONGEST_VARYING_CYCLE : LONGEST_TYPICAL_CYCLE);
  const counted = cycles.filter((cycle) => cycle.kind === 'counted').slice(-CYCLES_REMEMBERED);
  const { cycleLength, variation, spread, lengths } = estimateCycleLength(counted);
  const periodLength = estimatePeriodLength(periods);
  const roundedLength = Math.round(cycleLength);

  const standardLayout = phaseLayout(roundedLength, periodLength);
  const timing = personaliseTiming(learnMoodPattern({ logs, periods, layout: standardLayout, today, timing: {}, isPregnantOn }));
  const layout = phaseLayout(roundedLength, periodLength, timing);
  const pattern = learnMoodPattern({ logs, periods, layout, today, timing, isPregnantOn });

  const lastPeriod = periods.at(-1) ?? null;
  const pregnancy = pregnancyStatus(pregnancies, periods, today);
  const tracking = lastPeriod && !pregnancy;
  const situation = { phasesApply, range: cyclesVary ? varyingRange(lengths, roundedLength, spread) : null };
  const current = tracking ? currentCycle(lastPeriod, layout, variation, today, situation) : null;
  const predictions = tracking ? predictPeriods(lastPeriod, roundedLength, spread, today, situation) : [];

  return {
    today,
    phasesApply,
    cyclesVary,
    hasData: periods.length > 0,
    periods,
    cycles,
    stats: {
      cycleLength: Math.round(cycleLength * 10) / 10,
      roundedCycleLength: roundedLength,
      variation: variation === null ? null : Math.round(variation * 10) / 10,
      periodLength,
      countedCycles: lengths.length,
    },
    layout,
    timing,
    pattern,
    pregnancy,
    pregnancies,
    current,
    predictions,
    varyingRange: situation.range,
    confidence: rateConfidence({ countedCycles: lengths.length, variation, periodsLogged: periods.length }),
    warnings: collectWarnings({ cycles, counted, cycleLength, variation, current, predictions, periods, phasesApply, cyclesVary }),
  };
}

function predictedDay(date, analysis) {
  const prediction = analysis.predictions.findLast((candidate) => date >= candidate.start);
  if (!prediction) return null;
  const cycleDay = daysBetween(prediction.start, date) + 1;
  const { roundedCycleLength, periodLength } = analysis.stats;
  if (cycleDay > roundedCycleLength + 10) return { cycleDay: null, phase: null };
  const layout = phaseLayout(roundedCycleLength, periodLength, analysis.timing);
  return { cycleDay, phase: phaseOnDay(cycleDay, layout), isOvulation: cycleDay === layout.ovulationDay, isPredicted: true };
}

export function describeDay(date, analysis) {
  const day = describeNaturalDay(date, analysis);
  return analysis.phasesApply === false ? { ...day, phase: null, isOvulation: false } : day;
}

function describeNaturalDay(date, analysis) {
  const blank = { date, phase: null, cycleDay: null, isOvulation: false, isPredicted: false, isPregnant: false };
  if (isDuringPregnancy(date, analysis.pregnancies)) return { ...blank, isPregnant: true };
  if (!analysis.hasData) return blank;
  const { periods } = analysis;
  const period = periodContaining(date, periods);
  if (!period) return blank;
  const nextPeriod = periods[periods.indexOf(period) + 1];
  const isLoggedPeriodDay = date <= period.end;
  const isOpenCycle = !nextPeriod;
  if (isOpenCycle && analysis.pregnancy) return blank;
  if (isOpenCycle) {
    const predicted = predictedDay(date, analysis);
    if (predicted) return { ...blank, ...predicted };
  }
  const cycleLength = nextPeriod
    ? daysBetween(period.start, nextPeriod.start)
    : analysis.predictions.length ? daysBetween(period.start, analysis.predictions[0].start) : analysis.stats.roundedCycleLength;
  const cycleDay = daysBetween(period.start, date) + 1;
  const isPredicted = isOpenCycle && date > analysis.today;
  if (cycleLength < SHORTEST_REAL_CYCLE || cycleLength > LONGEST_CYCLE_TO_COLOUR) return { ...blank, cycleDay, isPredicted };
  const layout = phaseLayout(cycleLength, analysis.stats.periodLength, analysis.timing);
  return {
    ...blank,
    cycleDay,
    phase: isLoggedPeriodDay ? 'menstrual' : phaseOnDay(cycleDay, layout),
    isOvulation: cycleDay === layout.ovulationDay,
    isPredicted,
  };
}
