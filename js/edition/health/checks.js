import { addDays, daysBetween } from '../../core/dates.js';
import { periodContaining, SPOTTING } from '../../core/periods.js';
import { isDuringPregnancy } from '../../core/pregnancy.js';
import { BLEEDING_AFTER_SEX, HEAVY_SIGNS, PAIN_SIGNS, hasAnySign, isBadPain, needsCheckInPregnancy } from './signs.js';

const PERIODS_COMPARED = 3;
const PERIODS_TO_MAKE_A_PATTERN = 2;
const RECENT_DAYS = 90;
const RECENT_PERIOD_DAYS = 200;
const PAIN_CAN_START_DAYS_BEFORE = 2;
const SPOTTING_NEAR_A_PERIOD_DAYS = 2;
const PAINFUL_DAYS_TO_MENTION = 2;
const BAD_DAYS_BETWEEN_PERIODS_TO_MENTION = 3;
const DAYS_WITHOUT_A_PERIOD_TO_MENTION = 90;
const A_YEAR = 365;
const PREGNANCY_CHECK_DAYS = 7;

const isNearPeriod = (date, periods, before, after) =>
  periods.some((period) => date >= addDays(period.start, -before) && date <= addDays(period.end, after));

function pregnancyCheck(days, pregnancy, today) {
  if (!pregnancy?.isActive) return [];
  const from = addDays(today, -PREGNANCY_CHECK_DAYS + 1);
  return days.some(([date, entry]) => date >= from && date >= pregnancy.start && needsCheckInPregnancy(entry)) ? [{ kind: 'pregnancy', isUrgent: true }] : [];
}

function spottingBetweenPeriods(days, periods, recentPeriods) {
  const starts = days
    .filter(([date, entry]) => entry.flow === SPOTTING && !isNearPeriod(date, periods, SPOTTING_NEAR_A_PERIOD_DAYS, SPOTTING_NEAR_A_PERIOD_DAYS))
    .map(([date]) => periodContaining(date, recentPeriods)?.start)
    .filter(Boolean);
  return new Set(starts).size;
}

export function healthChecks({ logs, analysis, perimenopause = false }) {
  const { today, periods, cycles, pregnancy, pregnancies, phasesApply } = analysis;
  const everyDay = Object.entries(logs).filter(([date]) => date <= today);
  const days = everyDay.filter(([date]) => !isDuringPregnancy(date, pregnancies));
  const recentDays = days.filter(([date]) => daysBetween(date, today) < RECENT_DAYS);
  const recentPeriods = periods
    .filter((period) => daysBetween(period.start, today) <= RECENT_PERIOD_DAYS && !isDuringPregnancy(period.start, pregnancies))
    .slice(-PERIODS_COMPARED);
  const checks = pregnancyCheck(everyDay, pregnancy, today);
  const periodsWith = (matches, daysBefore = 0) => recentPeriods.filter((period) =>
    days.some(([date, entry]) => date >= addDays(period.start, -daysBefore) && date <= period.end && matches(entry))).length;
  const addPattern = (kind, periodsAffected) => {
    if (periodsAffected >= PERIODS_TO_MAKE_A_PATTERN) checks.push({ kind, periodsAffected, periodsCompared: recentPeriods.length });
  };

  addPattern('heavyBleeding', periodsWith((entry) => hasAnySign(entry, HEAVY_SIGNS)));
  addPattern('periodPain', periodsWith(isBadPain, PAIN_CAN_START_DAYS_BEFORE));

  const badDaysBetween = recentDays.filter(([date, entry]) => isBadPain(entry) && !isNearPeriod(date, periods, PAIN_CAN_START_DAYS_BEFORE, 0)).length;
  if (badDaysBetween >= BAD_DAYS_BETWEEN_PERIODS_TO_MENTION) checks.push({ kind: 'painBetween', days: badDaysBetween });
  const painfulDays = recentDays.filter(([, entry]) => hasAnySign(entry, PAIN_SIGNS)).length;
  if (painfulDays >= PAINFUL_DAYS_TO_MENTION) checks.push({ kind: 'painSigns', days: painfulDays });
  if (recentDays.some(([, entry]) => hasAnySign(entry, [BLEEDING_AFTER_SEX]))) checks.push({ kind: 'bleedingAfterSex' });
  if (phasesApply) addPattern('spotting', spottingBetweenPeriods(days, periods, recentPeriods));

  const lastPeriod = periods.at(-1);
  const daysWithout = lastPeriod ? daysBetween(lastPeriod.start, today) : 0;
  if (phasesApply && !pregnancy && daysWithout >= DAYS_WITHOUT_A_PERIOD_TO_MENTION) checks.push({ kind: 'noPeriod', days: daysWithout });
  const lastCycle = cycles.at(-1);
  if (perimenopause && lastCycle?.length >= A_YEAR && lastCycle.kind !== 'pregnancy' && !lastCycle.markedForgotten && daysBetween(lastCycle.end, today) < RECENT_DAYS) {
    checks.push({ kind: 'bleedingAfterYear' });
  }
  return checks;
}
