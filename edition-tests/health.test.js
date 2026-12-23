import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyse } from '../js/core/analysis.js';
import { addDays } from '../js/core/dates.js';
import { healthChecks } from '../js/edition/health/checks.js';
import { summarise } from '../js/edition/health/summary.js';
import { splitGaps } from '../js/edition/health/pill-gaps.js';
import { periodLogs } from '../tests/fixtures.js';

const STARTS = ['2026-09-14', '2026-10-12', '2026-11-09', '2026-12-07'];
const TODAY = '2026-12-21';

function kinds(change, { data = {}, today = TODAY, options = {}, starts = STARTS, perimenopause } = {}) {
  const logs = periodLogs(starts, { days: 4 });
  const add = (date, entry) => { logs[date] = { ...logs[date], ...entry }; };
  change(add);
  return healthChecks({ logs, analysis: analyse({ logs, ...data }, today, options), perimenopause }).map((check) => check.kind);
}

test('an ordinary log raises nothing', () => {
  assert.deepEqual(kinds(() => {}), []);
});

test('heavy bleeding needs signs in two of the last three periods', () => {
  assert.deepEqual(kinds((add) => add('2026-12-08', { signs: ['clots'] })), []);
  assert.deepEqual(kinds((add) => { add('2026-12-08', { signs: ['clots'] }); add('2026-11-10', { signs: ['soaked'] }); }), ['heavyBleeding']);
  assert.deepEqual(kinds((add) => { add('2026-12-08', { signs: ['clots'] }); add('2026-09-15', { signs: ['soaked'] }); }), []);
});

test('period pain counts when severe or limiting, including the two days before', () => {
  assert.deepEqual(kinds((add) => { add('2026-12-05', { pain: 'severe' }); add('2026-11-09', { pain: 'mild', limited: true }); }), ['periodPain']);
  assert.deepEqual(kinds((add) => { add('2026-12-07', { pain: 'moderate' }); add('2026-11-09', { pain: 'moderate' }); }), []);
});

test('pain between periods, painful signs and bleeding after sex are raised', () => {
  assert.deepEqual(kinds((add) => { for (const date of ['2026-11-20', '2026-11-21', '2026-12-16']) add(date, { pain: 'severe' }); }), ['painBetween']);
  assert.deepEqual(kinds((add) => { add('2026-11-20', { signs: ['sexPain'] }); add('2026-12-01', { signs: ['pooPain'] }); }), ['painSigns']);
  assert.deepEqual(kinds((add) => add('2026-12-01', { signs: ['sexBleed'] })), ['bleedingAfterSex']);
  assert.deepEqual(kinds((add) => add('2026-06-01', { signs: ['sexBleed'] })), []);
});

test('spotting is raised when it repeats, but not on hormonal contraception', () => {
  const spot = (add) => { add('2026-10-26', { flow: 'spotting' }); add('2026-11-23', { flow: 'spotting' }); };
  assert.deepEqual(kinds(spot), ['spotting']);
  assert.deepEqual(kinds(spot, { options: { phasesApply: false } }), []);
});

test('ninety days without a period is raised unless hormones or pregnancy explain it', () => {
  const today = '2027-03-10';
  assert.deepEqual(kinds(() => {}, { today }), ['noPeriod']);
  assert.deepEqual(kinds(() => {}, { today, options: { phasesApply: false } }), []);
  assert.deepEqual(kinds(() => {}, { today, data: { pregnancies: [{ start: '2027-01-10', end: null }] } }), []);
});

test('bleeding after a year without periods is raised in perimenopause', () => {
  const setup = { starts: ['2025-10-01', '2026-12-07'] };
  assert.deepEqual(kinds(() => {}, { ...setup, perimenopause: true }), ['bleedingAfterYear']);
  assert.deepEqual(kinds(() => {}, setup), []);
});

test('bleeding or severe pain in pregnancy is urgent, and stops when pregnancy mode ends', () => {
  const pregnancies = [{ start: '2026-12-10', end: null }];
  for (const entry of [{ flow: 'spotting' }, { pain: 'severe' }, { signs: ['sexBleed'] }]) {
    assert.deepEqual(kinds((add) => add('2026-12-20', entry), { data: { pregnancies } }), ['pregnancy']);
  }
  assert.deepEqual(kinds((add) => add('2026-12-20', { pain: 'mild' }), { data: { pregnancies } }), []);
  assert.deepEqual(kinds((add) => add('2026-12-20', { flow: 'spotting' }), { data: { pregnancies: [{ start: '2026-12-10', end: TODAY }] } }), []);
});

test('the summary reports what was logged and leaves pregnancies out', () => {
  const logs = periodLogs(STARTS, { days: 4 });
  logs['2026-12-08'] = { flow: 'heavy', pain: 'severe', limited: true, signs: ['clots'], symptoms: ['cramps'], note: 'private' };
  logs['2026-11-20'] = { pain: 'mild', signs: ['sexPain'], symptoms: ['cramps'], helped: ['heat'] };
  logs['2026-08-01'] = { pain: 'severe', symptoms: ['nausea'] };
  const summary = summarise({ logs, analysis: analyse({ logs }, TODAY), from: '2026-09-01' });
  assert.deepEqual(summary.cycleLength, { average: 28, shortest: 28, longest: 28, count: 3 });
  assert.equal(summary.periods[0].start, '2026-12-07');
  assert.equal(summary.periods[0].isLatest, true);
  assert.equal(summary.periods[0].heavyDays, 1);
  assert.equal(summary.periods[0].worstPain, 'severe');
  assert.equal(summary.limitedDays, 1);
  assert.equal(summary.painOutsidePeriods, 1);
  assert.deepEqual(summary.signs, [{ id: 'sexPain', days: 1 }]);
  assert.deepEqual(summary.symptoms, [{ id: 'cramps', days: 2 }]);
  assert.deepEqual(summary.helped, [{ id: 'heat', days: 1 }]);

  const pregnancies = [{ start: '2026-11-15', end: '2026-12-01' }];
  const withPregnancy = summarise({ logs, analysis: analyse({ logs, pregnancies }, TODAY), from: '2026-09-01' });
  assert.equal(withPregnancy.painOutsidePeriods, 0);
  assert.equal(withPregnancy.periods.find((row) => row.start === '2026-11-09').cycleDays, null);
});

test('a pill break is told apart from missed pills', () => {
  const dates = Array.from({ length: 28 }, (_, index) => addDays('2026-12-01', index));
  const without = (...missing) => (date) => !missing.includes(dates.indexOf(date));
  assert.equal(splitGaps(dates, without(3, 21, 22, 23, 24, 25, 26, 27), 7).breakDays.length, 7);
  assert.deepEqual(splitGaps(dates, without(3, 21, 22, 23, 24, 25, 26, 27), 7).missed, [dates[3]]);
  assert.deepEqual(splitGaps(dates, without(21, 22, 23, 24, 25, 26, 27), 4).missed, [dates[25], dates[26], dates[27]]);
  assert.equal(splitGaps(dates, without(10, 11, 12, 13), 7).missed.length, 4, 'pills missed mid-pack are not a break');
  assert.equal(splitGaps(dates, without(21, 22, 23, 24), 0).missed.length, 4);
});

test('strong pain while a period is late is urgent, and stops once the period is logged', () => {
  const today = '2027-01-08';
  const hurt = (add) => add(today, { pain: 'severe' });
  assert.deepEqual(kinds(hurt, { today }), ['latePain']);
  assert.deepEqual(kinds((add) => add('2026-12-20', { pain: 'severe' })), []);
  assert.deepEqual(kinds((add) => add(today, { pain: 'severe', flow: 'medium' }), { today }), []);
  assert.deepEqual(kinds(hurt, { today, options: { phasesApply: false } }), ['latePainOnHormones']);
  assert.deepEqual(kinds((add) => add(TODAY, { pain: 'severe' }), { options: { phasesApply: false } }), [], 'not while no bleed is due');
});

test('bleeding logged just before pregnancy mode went on still counts, and so does pain when weeing', () => {
  const data = { pregnancies: [{ start: TODAY, end: null }] };
  assert.deepEqual(kinds((add) => add('2026-12-19', { flow: 'spotting' }), { data }), ['pregnancy']);
  assert.deepEqual(kinds((add) => add('2026-12-20', { signs: ['weePain'] }), { data }), ['pregnancyWee']);
});

test('heavy bleeding after a pregnancy is urgent for 12 weeks', () => {
  const data = { pregnancies: [{ start: '2026-06-01', end: '2026-12-15', outcome: 'birth' }] };
  const setup = { data, starts: ['2026-04-01', '2026-04-29'] };
  assert.deepEqual(kinds((add) => add('2026-12-20', { flow: 'heavy', signs: ['soaked'] }), setup), ['afterPregnancy']);
  assert.deepEqual(kinds((add) => add('2026-12-20', { flow: 'medium' }), setup), []);
});

test('bleeding after a year is raised for a few spots and stays after the next bleed', () => {
  const spots = (add) => add('2026-12-10', { flow: 'spotting' });
  assert.deepEqual(kinds(spots, { starts: ['2025-10-01'], perimenopause: true }), ['bleedingAfterYear']);
  assert.deepEqual(kinds(() => {}, { starts: ['2025-09-01', '2026-11-01', '2026-12-01'], perimenopause: true }), ['bleedingAfterYear']);
  const data = { pregnancies: [{ start: '2025-11-01', end: '2026-08-01', outcome: 'birth' }] };
  assert.deepEqual(kinds(spots, { starts: ['2025-10-01'], perimenopause: true, data }), []);
});

test('long gaps in perimenopause get their own words', () => {
  assert.deepEqual(kinds(() => {}, { today: '2027-03-20', perimenopause: true }), ['noPeriodInPerimenopause']);
  assert.deepEqual(kinds(() => {}, { today: '2027-12-20', perimenopause: true }), ['noPeriodForAYear']);
});

test('periods over a week count towards heavy or long bleeding', () => {
  const logs = periodLogs(STARTS, { days: 9 });
  assert.deepEqual(healthChecks({ logs, analysis: analyse({ logs }, TODAY) }).map((check) => check.kind), ['heavyBleeding']);
});

test('migraine is mentioned only with hormonal contraception', () => {
  const logs = { ...periodLogs(STARTS, { days: 4 }), '2026-12-15': { symptoms: ['migraine'] } };
  const analysis = analyse({ logs }, TODAY, { phasesApply: false });
  assert.deepEqual(healthChecks({ logs, analysis, usesHormones: true }).map((check) => check.kind), ['migraine']);
  assert.deepEqual(healthChecks({ logs, analysis }), []);
});

test('no missing-period warning on hormonal contraception, even with an old pregnancy on record', () => {
  const data = { pregnancies: [{ start: '2026-05-01', end: '2026-07-01', outcome: 'ended' }] };
  const starts = ['2026-03-01', '2026-03-29'];
  assert.ok(kinds(() => {}, { starts, data }).includes('noPeriod'));
  assert.equal(kinds(() => {}, { starts, data, options: { phasesApply: false } }).includes('noPeriod'), false);
});

test('pain in a period that began just before the summary counts as period pain', () => {
  const logs = periodLogs(STARTS, { days: 4 });
  logs['2026-12-09'] = { ...logs['2026-12-09'], pain: 'severe' };
  assert.equal(summarise({ logs, analysis: analyse({ logs }, TODAY), from: '2026-12-08' }).painOutsidePeriods, 0);
});

test('missing the last pill of a pack is one missed pill, and the break after it still counts', () => {
  const dates = Array.from({ length: 40 }, (_, day) => addDays('2026-11-01', day));
  const gaps = splitGaps(dates, (date) => { const day = dates.indexOf(date); return day < 20 || day > 27; }, 7);
  assert.deepEqual(gaps.missed, [dates[20]]);
  assert.deepEqual(gaps.breakDays, dates.slice(21, 28));
});
