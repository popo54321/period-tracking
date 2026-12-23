import { addDays, daysBetween } from '../../core/dates.js';
import { isLongPeriod } from '../../core/assessment.js';
import { periodContaining, SPOTTING } from '../../core/periods.js';
import { isDuringPregnancy } from '../../core/pregnancy.js';
import { BLEEDING_AFTER_SEX, HEAVY_SIGNS, PAIN_SIGNS, hasAnySign, hurtsToWee, isBadPain, needsCheckAfterPregnancy, needsCheckInPregnancy } from './signs.js';

const PERIODS_COMPARED = 3;
const PERIODS_TO_MAKE_A_PATTERN = 2;
const RECENT_DAYS = 90;
const RECENT_PERIOD_DAYS = 200;
export const PAIN_CAN_START_DAYS_BEFORE = 2;
const SPOTTING_NEAR_A_PERIOD_DAYS = 2;
const PAINFUL_DAYS_TO_MENTION = 2;
const BAD_DAYS_BETWEEN_PERIODS_TO_MENTION = 3;
const DAYS_WITHOUT_A_PERIOD_TO_MENTION = 90;
const A_YEAR = 365;
const PREGNANCY_CHECK_DAYS = 7;
const URGENT_FOR_DAYS = 2;
const HEAVY_BLEEDING_IS_URGENT_DAYS_AFTER_PREGNANCY = 84;
const DAYS_UNTIL_A_VARYING_CYCLE_IS_LONG = 35;

const isNearPeriod = (date, periods, before, after) =>
  periods.some((period) => date >= addDays(period.start, -before) && date <= addDays(period.end, after));

function pregnancyCheck(days, pregnancy, today) {
  if (!pregnancy?.isActive) return [];
  const recent = days.filter(([date]) => date > addDays(today, -PREGNANCY_CHECK_DAYS)).map(([, entry]) => entry);
  if (recent.some(needsCheckInPregnancy)) return [{ kind: 'pregnancy', isUrgent: true }];
  return recent.some(hurtsToWee) ? [{ kind: 'pregnancyWee', isUrgent: true }] : [];
}

function afterPregnancyCheck(days, pregnancies, today) {
  const latest = pregnancies.at(-1);
  if (!latest || latest.isActive || daysBetween(latest.lastDay, today) > HEAVY_BLEEDING_IS_URGENT_DAYS_AFTER_PREGNANCY) return [];
  const needsCheck = days.some(([date, entry]) => date > addDays(today, -URGENT_FOR_DAYS) && date >= latest.lastDay && needsCheckAfterPregnancy(entry));
  return needsCheck ? [{ kind: 'afterPregnancy', isUrgent: true }] : [];
}

const isLate = ({ phasesApply, cyclesVary, current }) => {
  if (!current) return !phasesApply;
  return current.daysLate > 0 || (cyclesVary ? current.day > DAYS_UNTIL_A_VARYING_CYCLE_IS_LONG : current.daysPast >= 1);
};

export const latePainKind = ({ phasesApply, waitingAfterHormones }) => (phasesApply || waitingAfterHormones ? 'latePain' : 'latePainOnHormones');

export const isStrongPainWhileLate = (entry, date, analysis) =>
  entry?.pain === 'severe'
  && (!entry.flow || entry.flow === SPOTTING)
  && date > addDays(analysis.today, -URGENT_FOR_DAYS)
  && !analysis.pregnancy && isLate(analysis);

function spottingBetweenPeriods(days, periods, recentPeriods, isSetAside) {
  const starts = days
    .filter(([date, entry]) => entry.flow === SPOTTING && !isSetAside(date) && !isNearPeriod(date, periods, SPOTTING_NEAR_A_PERIOD_DAYS, SPOTTING_NEAR_A_PERIOD_DAYS))
    .map(([date]) => periodContaining(date, recentPeriods)?.start)
    .filter(Boolean);
  return new Set(starts).size;
}

function bledAfterAYear(days, { periods, cycles, pregnancies, today }, perimenopause) {
  const isRecent = (date) => daysBetween(date, today) < RECENT_DAYS;
  const wasPregnantBetween = (from, to) => pregnancies.some((stretch) => stretch.start <= to && stretch.lastDay >= from);
  const longCycle = cycles.some((cycle) => cycle.length >= A_YEAR && cycle.kind !== 'pregnancy' && !cycle.markedForgotten
    && isRecent(cycle.end) && (perimenopause || cycle.confirmedReal));
  if (longCycle) return true;
  return perimenopause && days.some(([date, entry]) => {
    if (!isRecent(date) || !(entry.flow || hasAnySign(entry, [BLEEDING_AFTER_SEX]))) return false;
    const before = periods.findLast((period) => period.start < date);
    return before && daysBetween(before.end, date) >= A_YEAR && !wasPregnantBetween(before.start, date);
  });
}

function daysWithoutAPeriod({ today, periods, pregnancy, pregnancies, phasesApply, waitingAfterHormones }) {
  if (pregnancy?.isActive) return 0;
  if (!phasesApply && !waitingAfterHormones) return 0;
  if (pregnancy) return pregnancy.outcome === 'birth' ? 0 : daysBetween(pregnancy.end, today);
  if (waitingAfterHormones) return daysBetween(waitingAfterHormones, today);
  const lastPeriod = periods.at(-1);
  return lastPeriod && !isDuringPregnancy(today, pregnancies) ? daysBetween(lastPeriod.start, today) : 0;
}

export function healthChecks({ logs, analysis, perimenopause = false, usesHormones = false }) {
  const { today, periods, setAside, pregnancy, pregnancies, phasesApply } = analysis;
  const everyDay = Object.entries(logs).filter(([date]) => date <= today);
  const days = everyDay.filter(([date]) => !isDuringPregnancy(date, pregnancies));
  const recentDays = days.filter(([date]) => daysBetween(date, today) < RECENT_DAYS);
  const recentPeriods = periods
    .filter((period) => daysBetween(period.start, today) <= RECENT_PERIOD_DAYS && !isDuringPregnancy(period.start, pregnancies))
    .slice(-PERIODS_COMPARED);
  const isAfterPregnancyBleed = (date) => setAside.some((bleed) => bleed.reason === 'afterPregnancy' && date >= bleed.start && date <= bleed.end)
    || pregnancies.some((stretch) => !stretch.isActive && date > stretch.lastDay && daysBetween(stretch.lastDay, date) <= DAYS_UNTIL_A_VARYING_CYCLE_IS_LONG);
  const checks = [
    ...pregnancyCheck(everyDay, pregnancy, today),
    ...afterPregnancyCheck(everyDay, pregnancies, today),
    ...(days.some(([date, entry]) => isStrongPainWhileLate(entry, date, analysis)) ? [{ kind: latePainKind(analysis), isUrgent: true }] : []),
  ];
  const isInPeriod = (period, daysBefore, matches) =>
    days.some(([date, entry]) => date >= addDays(period.start, -daysBefore) && date <= period.end && matches(entry));
  const addPattern = (kind, periodsAffected) => {
    if (periodsAffected >= PERIODS_TO_MAKE_A_PATTERN) checks.push({ kind, periodsAffected, periodsCompared: recentPeriods.length });
  };

  const isAfterAYear = bledAfterAYear(days, analysis, perimenopause);
  if (isAfterAYear) checks.push({ kind: 'bleedingAfterYear' });
  addPattern('heavyBleeding', recentPeriods.filter((period) => isLongPeriod(period) || isInPeriod(period, 0, (entry) => hasAnySign(entry, HEAVY_SIGNS))).length);
  addPattern('periodPain', recentPeriods.filter((period) => isInPeriod(period, PAIN_CAN_START_DAYS_BEFORE, isBadPain)).length);

  const badDaysBetween = recentDays.filter(([date, entry]) => isBadPain(entry) && !isNearPeriod(date, periods, PAIN_CAN_START_DAYS_BEFORE, 0)).length;
  if (badDaysBetween >= BAD_DAYS_BETWEEN_PERIODS_TO_MENTION) checks.push({ kind: 'painBetween', days: badDaysBetween });
  const painfulDays = recentDays.filter(([, entry]) => hasAnySign(entry, PAIN_SIGNS));
  if (painfulDays.length >= PAINFUL_DAYS_TO_MENTION) checks.push({ kind: 'painSigns', days: painfulDays.length, hurtsToWee: painfulDays.some(([, entry]) => hurtsToWee(entry)) });
  if (recentDays.some(([, entry]) => hasAnySign(entry, [BLEEDING_AFTER_SEX]))) checks.push({ kind: 'bleedingAfterSex' });
  if (phasesApply) addPattern('spotting', spottingBetweenPeriods(days, periods, recentPeriods, isAfterPregnancyBleed));
  if (usesHormones && recentDays.some(([, entry]) => entry.symptoms?.includes('migraine'))) checks.push({ kind: 'migraine' });

  const daysWithout = daysWithoutAPeriod(analysis);
  if (daysWithout >= DAYS_WITHOUT_A_PERIOD_TO_MENTION && !isAfterAYear) {
    const kind = !perimenopause ? 'noPeriod' : daysWithout >= A_YEAR ? 'noPeriodForAYear' : 'noPeriodInPerimenopause';
    checks.push({ kind, days: daysWithout });
  }
  return checks;
}
