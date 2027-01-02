import { addDays, daysBetween } from '../../core/dates.js';
import { splitGaps } from './pill-gaps.js';

const DAYS_BEFORE_PERIOD = 2;
const PERIOD_REMINDER_AT = '09:00';
const PILL_DAYS_PLANNED = 60;
const PILL_DAYS_READ = 84;
const DAYS_IN_A_PACK = 28;

function periodReminders({ current, predictions, range, cyclesVary, phasesApply }, text) {
  const coming = predictions.map(({ start, earliest }) => {
    const day = cyclesVary ? earliest : start;
    return { at: `${addDays(day, -DAYS_BEFORE_PERIOD)}T${PERIOD_REMINDER_AT}`, kind: 'period', text: cyclesVary ? text.couldStart(day) : text.coming(day) };
  });
  // The same day the app itself starts to call it late.
  const isLateFrom = phasesApply && !current.mayBeMenopause && addDays(current.start, range.longest + 1);
  return isLateFrom ? [...coming, { at: `${isLateFrom}T${PERIOD_REMINDER_AT}`, kind: 'late', text: text.late }] : coming;
}

// Where she is in her pack is only known after a break that shows in her ticks. Until then every day gets a
// reminder, because one too many is better than a missed pill.
function packStart(tookPill, breakLength, today) {
  if (!breakLength) return null;
  const days = Array.from({ length: PILL_DAYS_READ }, (_, index) => addDays(today, index - PILL_DAYS_READ + 1));
  const first = days.findIndex(tookPill);
  const lastBreakDay = first < 0 ? null : splitGaps(days.slice(first), tookPill, breakLength).breakDays.at(-1);
  return (lastBreakDay && days.find((date) => date > lastBreakDay && tookPill(date))) ?? null;
}

function pillReminders({ at, breakLength, tookPill }, today, text) {
  const start = packStart(tookPill, breakLength, today);
  const isBreakDay = (date) => {
    const dayOfPack = start && daysBetween(start, date);
    return start !== null && dayOfPack < DAYS_IN_A_PACK && dayOfPack >= DAYS_IN_A_PACK - breakLength;
  };
  return Array.from({ length: PILL_DAYS_PLANNED }, (_, index) => addDays(today, index))
    .filter((date) => !tookPill(date) && !isBreakDay(date))
    .map((date) => ({ at: `${date}T${at}`, kind: 'pill', text: breakLength && !start ? text.pillUnlessBreak : text.pill }));
}

// `now` is the local time, such as 2027-01-09T08:15. Only what is still to come is planned.
export function planReminders({ now, analysis, period, pill, text }) {
  const { pregnancy, current, today } = analysis;
  const isPregnant = Boolean(pregnancy?.isActive);
  return [
    ...(period && current && !isPregnant ? periodReminders(analysis, text) : []),
    ...(pill && !isPregnant ? pillReminders(pill, today, text) : []),
  ].filter(({ at }) => at > now).sort((a, b) => a.at.localeCompare(b.at));
}
