import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyse } from '../js/core/analysis.js';
import { addDays } from '../js/core/dates.js';
import { periodLogs } from '../tests/fixtures.js';
import { planReminders } from '../js/edition/health/reminder-plan.js';

const TODAY = '2026-12-21';
const STARTS = ['2026-09-14', '2026-10-12', '2026-11-09', '2026-12-07'];
const text = { coming: (date) => `coming ${date}`, couldStart: (date) => `from ${date}`, late: 'late', pill: 'pill', pillUnlessBreak: 'pill or break' };
const plan = ({ starts = STARTS, now = `${TODAY}T10:00`, period = true, pill = null, data = {}, today = TODAY, options = { naturalCycles: true } } = {}) =>
  planReminders({ now, analysis: analyse({ logs: periodLogs(starts, { days: 4 }), ...data }, today, options), period, pill, text });

test('a period reminder comes 2 days before each coming period, and when the app starts to call it late', () => {
  const reminders = plan();
  assert.deepEqual(reminders[0], { at: '2027-01-02T09:00', kind: 'period', text: 'coming 2027-01-04' });
  const late = reminders.filter(({ kind }) => kind === 'late');
  assert.equal(late.length, 1);
  const day = late[0].at.slice(0, 10);
  const isLateOn = (date) => analyse({ logs: periodLogs(STARTS, { days: 4 }) }, date, { naturalCycles: true }).current.daysLate > 0;
  assert.deepEqual([isLateOn(addDays(day, -1)), isLateOn(day)], [false, true]);
  assert.equal(reminders.filter(({ kind }) => kind === 'period').length, analyse({ logs: periodLogs(STARTS, { days: 4 }) }, TODAY, { naturalCycles: true }).predictions.length);
});

test('nothing is planned in the past, in a pregnancy, without a period or when it is off', () => {
  assert.ok(plan({ now: '2027-01-02T09:00', today: '2027-01-02' }).every(({ at }) => at > '2027-01-02T09:00'));
  assert.deepEqual(plan({ data: { pregnancies: [{ start: '2026-12-15', end: null }] }, pill: { at: '20:00', breakLength: 0, tookPill: () => false } }), []);
  assert.deepEqual(plan({ starts: [] }), []);
  assert.deepEqual(plan({ period: false }), []);
});

const pillsOn = (dates) => ({ tookPill: (date) => dates.includes(date) });
const days = (from, amount) => Array.from({ length: amount }, (_, index) => addDays(from, index));

test('the pill reminder comes daily, and not on a day that is already ticked', () => {
  const ticked = plan({ period: false, pill: { at: '20:00', breakLength: 0, ...pillsOn([TODAY]) } });
  assert.equal(ticked[0].at, '2026-12-22T20:00');
  assert.equal(plan({ period: false, pill: { at: '20:00', breakLength: 0, ...pillsOn([]) } })[0].at, '2026-12-21T20:00');
  assert.equal(plan({ period: false, pill: { at: '08:00', breakLength: 0, ...pillsOn([]) } })[0].at, '2026-12-22T08:00');
});

test('the pill reminder rests in the break once her pack is known, and never before', () => {
  const firstPack = days('2026-11-10', 21);
  const secondPack = days('2026-12-08', 13);
  const known = plan({ period: false, pill: { at: '20:00', breakLength: 7, ...pillsOn([...firstPack, ...secondPack]) } }).map(({ at }) => at.slice(0, 10));
  assert.ok(known.includes('2026-12-28'));
  assert.deepEqual(days('2026-12-29', 7).filter((date) => known.includes(date)), []);
  assert.ok(known.includes('2027-01-05'));
  const unknown = plan({ period: false, pill: { at: '20:00', breakLength: 7, ...pillsOn(secondPack) } });
  assert.equal(unknown.length, 60);
  assert.equal(unknown[0].text, 'pill or break');
});
