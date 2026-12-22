import { daysBetween } from './dates.js';
import { SHORTEST_REAL_CYCLE } from './cycles.js';

export const BLEED_ANSWER = { period: 'period', notAPeriod: 'not' };

const DAYS_NEVER_A_PERIOD_AFTER = { birth: 35, ended: 21, private: 21 };
const DAYS_TO_ASK_AFTER = { birth: 56, ended: 35, private: 56 };
const DAYS_A_BLEED_FOLLOWS_HORMONES = 7;
const LONGEST_BLEED_BETWEEN_PERIODS = 2;

function afterPregnancy(bleed, pregnancies) {
  const pregnancy = pregnancies.findLast((stretch) => bleed.start > stretch.start);
  if (!pregnancy) return null;
  if (bleed.start <= pregnancy.lastDay) return { reason: 'pregnancy', asks: false };
  const outcome = pregnancy.outcome ?? 'private';
  const daysAfter = daysBetween(pregnancy.lastDay, bleed.start);
  if (daysAfter > DAYS_TO_ASK_AFTER[outcome]) return null;
  return { reason: 'afterPregnancy', asks: daysAfter > DAYS_NEVER_A_PERIOD_AFTER[outcome] };
}

function afterHormones(bleed, hormonesOffOn) {
  if (!hormonesOffOn || bleed.start < hormonesOffOn) return null;
  return daysBetween(hormonesOffOn, bleed.start) <= DAYS_A_BLEED_FOLLOWS_HORMONES ? { reason: 'afterHormones', asks: false } : null;
}

function betweenPeriods(bleed, previous) {
  const isShort = bleed.length <= LONGEST_BLEED_BETWEEN_PERIODS;
  return previous && isShort && daysBetween(previous.start, bleed.start) < SHORTEST_REAL_CYCLE ? { reason: 'between', asks: true } : null;
}

export function sortBleeds(bleeds, { answers = {}, pregnancies = [], hormonesOffOn = '' }) {
  const periods = [];
  const setAside = [];
  for (const bleed of bleeds) {
    const answer = answers[bleed.start];
    const why = answer === BLEED_ANSWER.period ? null
      : afterPregnancy(bleed, pregnancies) ?? afterHormones(bleed, hormonesOffOn) ?? betweenPeriods(bleed, periods.at(-1));
    if (!why && answer !== BLEED_ANSWER.notAPeriod) periods.push(bleed);
    else setAside.push({ ...bleed, reason: why?.reason ?? 'between', asks: Boolean(why?.asks) && answer !== BLEED_ANSWER.notAPeriod });
  }
  return { periods, setAside };
}
