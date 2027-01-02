import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { periodLogs } from '../tests/fixtures.js';

const ROOT = new URL('..', import.meta.url).pathname;
const KEY = 'mycycle.v1';
const TODAY = '2026-12-21';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const STARTS = ['2026-09-14', '2026-10-12', '2026-11-09', '2026-12-07'];
const SHOTS = process.env.SCREENSHOTS;

let playwright = null;
try { playwright = createRequire(import.meta.url)('playwright'); } catch { /* browser tests are skipped */ }
const skip = !playwright && 'Playwright is not installed';
let server;
let browser;

before(async () => {
  if (!playwright) return;
  server = createServer(async (request, response) => {
    const path = normalize(new URL(request.url, 'http://app').pathname).replace(/^\/+/, '') || 'index.html';
    try {
      const body = await readFile(join(ROOT, path));
      response.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  browser = await playwright.chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.close();
});

async function open(t, data) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', deviceScaleFactor: SHOTS ? 2 : 1 });
  t.after(() => context.close());
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  // Taps within a moment of a sheet opening are ignored on purpose, so tap at a human pace.
  const click = page.click.bind(page);
  page.click = async (...target) => {
    await page.clock.runFor(400);
    return click(...target);
  };
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  await page.clock.install({ time: new Date(`${TODAY}T10:00:00`) });
  if (data) {
    await page.addInitScript(({ key, value }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, value);
    }, { key: KEY, value: JSON.stringify({ onboarded: true, settings: {}, logs: periodLogs(STARTS, { days: 4 }), ...data }) });
  }
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  const saved = () => page.evaluate((key) => ({ ...JSON.parse(localStorage.getItem(key)), ...JSON.parse(localStorage.getItem('cyclelog.v1') ?? '{}') }), KEY);
  const body = () => page.innerText('#app');
  const shot = (name, fullPage = false) => SHOTS && page.waitForTimeout(400).then(() => page.screenshot({ path: join(SHOTS, `${name}.png`), fullPage }));
  const visitEveryTab = async () => {
    for (const tab of ['today', 'guide', 'calendar', 'insights', 'settings']) {
      await page.click(`[data-tab=${tab}]`);
      await page.waitForSelector(`[data-tab=${tab}][aria-selected=true]`);
    }
  };
  return { page, errors, saved, body, shot, visitEveryTab };
}

test('pain, heavy signs and what helped can be logged, and a repeat raises a check', { skip }, async (t) => {
  const logs = periodLogs(STARTS, { days: 4 });
  logs['2026-11-10'] = { flow: 'heavy', signs: ['clots'], pain: 'severe' };
  const { page, errors, saved, body, shot } = await open(t, { logs });
  await page.click('.today-cta [data-act=open-log]');
  await page.click('[data-log=flow][data-value=unknown]');
  await page.click('[data-value=soaked]');
  await page.click('[data-log=pain][data-value=severe]');
  await page.click('[data-log=limited]');
  await page.click('[data-log=helped][data-value=heat]');
  await shot('log');
  await page.click('[data-save]');
  await page.waitForFunction(({ date }) => JSON.parse(localStorage.getItem('cyclelog.v1'))?.logs[date], { key: KEY, date: TODAY });
  const entry = (await saved()).logs[TODAY];
  assert.deepEqual([entry.pain, entry.limited, entry.signs, entry.helped], ['severe', true, ['soaked'], ['heat']]);
  await page.click('[data-tab=insights]');
  await page.click('[data-act=answer-bleed][data-answer=period]');
  assert.match(await body(), /Signs of heavy or long bleeding in 2 of your last 3 periods/);
  await shot('insights-check');
  assert.deepEqual(errors, []);
});

test('the doctor summary leaves notes out unless asked, and prints on one page', { skip }, async (t) => {
  const logs = periodLogs(STARTS, { days: 4 });
  logs['2026-12-08'] = { flow: 'heavy', signs: ['clots', 'leaked'], pain: 'severe', limited: true, symptoms: ['cramps', 'migraine'], helped: ['heat'], note: '<b>secret</b> note' };
  const { page, errors, shot } = await open(t, { logs });
  await page.evaluate(() => { window.print = () => {}; });
  await page.click('[data-tab=insights]');
  await page.click('.group [data-act=open-doctor-summary]');
  assert.doesNotMatch(await page.innerText('.summary-page'), /secret/);
  assert.match(await page.innerText('.summary-page'), /average 28 days, from 28 to 28 \(3 logged\)/);
  await shot('summary');
  await page.click('[data-notes] button');
  assert.match(await page.innerText('.summary-page'), /<b>secret<\/b> note/);
  await page.click('[data-print]');
  const pdf = (await page.pdf({ format: 'A4', path: SHOTS ? join(SHOTS, 'summary.pdf') : undefined })).toString('latin1');
  assert.equal(pdf.match(/\/Type\s*\/Page\b(?!s)/g).length, 1);
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('[data-save-summary]')]);
  assert.equal(download.suggestedFilename(), `cycle-summary-${TODAY}.html`);
  assert.deepEqual(errors, []);
});

test('hormonal contraception hides phases, ovulation and pregnancy chance', { skip }, async (t) => {
  const { page, errors, body, saved, shot, visitEveryTab } = await open(t, { settings: { ttc: true } });
  assert.match(await body(), /good days to try/i);
  await page.click('[data-tab=settings]');
  await shot('settings');
  await page.click('[data-act=toggle-hormones]');
  assert.equal((await saved()).settings.ttc, false);
  await page.click('[data-tab=today]');
  assert.doesNotMatch(await body(), /Chance of getting pregnant|Post-ovulation|good days/i);
  await shot('today-hormones');
  await page.click('[data-tab=insights]');
  assert.doesNotMatch(await body(), /Fertile|Chance of pregnancy|Phase timing/i);
  await page.click('[data-tab=calendar]');
  assert.equal(await page.locator('.ov-mark, .pbar').count(), 0);
  await visitEveryTab();
  await page.click('[data-act=toggle-trying]');
  await page.click('[data-stopped]');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).settings.hormonesOffOn, KEY);
  assert.equal((await saved()).settings.contraception, 'none');
  assert.equal((await saved()).settings.ttc, true);
  assert.deepEqual(errors, []);
});

test('the pill tracker counts as hormonal until she says otherwise, on a long gap too', { skip }, async (t) => {
  const { page, errors, body, visitEveryTab } = await open(t, { settings: { pill: true }, logs: periodLogs(['2026-07-01', '2026-07-29'], { days: 4 }) });
  assert.match(await body(), /No bleed when I expected one/);
  await visitEveryTab();
  await page.click('[data-act=toggle-hormones]');
  await page.click('[data-never]');
  await page.click('[data-tab=today]');
  assert.match(await body(), /test/);
  assert.deepEqual(errors, []);
});

test('irregular cycles get a range, and perimenopause adds symptoms', { skip }, async (t) => {
  const { page, errors, body, shot, visitEveryTab } = await open(t, {
    settings: { irregular: true, perimenopause: true },
    logs: periodLogs(['2026-06-01', '2026-07-11', '2026-08-06', '2026-10-05', '2026-11-02'], { days: 4 }),
  });
  assert.match(await body(), /Period likely between/);
  assert.doesNotMatch(await body(), /Chance of getting pregnant from sex today/);
  await shot('today-irregular');
  await visitEveryTab();
  await page.click('[data-tab=insights]');
  await shot('insights-irregular');
  await page.click('[data-tab=today]');
  await page.click('.today-cta [data-act=open-log]');
  await page.click('[data-value=hot_flushes]');
  assert.deepEqual(errors, []);
});

test('ending pregnancy mode asks gently and remembers the answer', { skip }, async (t) => {
  const { page, errors, body, saved, shot } = await open(t, { pregnancies: [{ start: '2026-12-15', end: null }] });
  await page.click('.today-cta [data-act=open-log]');
  await page.click('[data-log=flow][data-value=spotting]');
  assert.match(await page.innerText('.check-now'), /Call your midwife/);
  await page.click('[data-save]');
  await page.waitForSelector('.warn-card');
  await page.click('[data-tab=settings]');
  await page.click('[data-act=toggle-pregnancy]');
  await shot('ending');
  await page.fill('[data-date-field]', '2026-12-18');
  await page.click('[data-outcome=ended]');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem('cyclelog.v1'))?.pregnancies[0].end, KEY);
  assert.deepEqual((await saved()).pregnancies[0], { start: '2026-12-15', end: '2026-12-18', outcome: 'ended' });
  await page.click('[data-tab=today]');
  assert.match(await body(), /Take the time you need/);
  await shot('after-ended');
  await page.click('[data-act=hide-pregnancy-card]');
  assert.doesNotMatch(await body(), /Take the time you need/);
  assert.deepEqual(errors, []);
});

test('a short bleed soon after a period is asked about', { skip }, async (t) => {
  const logs = { ...periodLogs(STARTS, { days: 4 }), ...periodLogs(['2026-12-19'], { days: 1 }) };
  const { page, errors, body, saved } = await open(t, { logs });
  assert.match(await body(), /day\s+15\b/i);
  await page.click('[data-act=answer-bleed][data-answer=period]');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem('cyclelog.v1'))?.bleedNotes?.['2026-12-19'], KEY);
  assert.equal((await saved()).bleedNotes['2026-12-19'], 'period');
  assert.match(await body(), /day\s+3\b/i);
  assert.deepEqual(errors, []);
});

test('setup asks about her situation', { skip }, async (t) => {
  const { page, errors, saved, shot } = await open(t);
  await page.click('[data-act=onboarding-next]');
  await page.click('.btn-text[data-act=onboarding-next]');
  await page.click('[data-act=toggle-irregular]');
  await shot('setup');
  await page.click('[data-act=finish-onboarding]');
  const data = await saved();
  assert.equal(data.onboarded, true);
  assert.equal(data.settings.irregular, true);
  assert.deepEqual(errors, []);
});

test('the log asks about low energy and anxiety once, and older ticks stay', { skip }, async (t) => {
  const logs = { ...periodLogs(STARTS, { days: 4 }), '2026-12-20': { symptoms: ['energy', 'anxious'] } };
  const { page, errors, saved } = await open(t, { logs });
  const asked = (id) => page.locator(`[data-log=symptom][data-value=${id}]`).count();
  await page.click('.today-cta [data-act=open-log]');
  assert.deepEqual([await asked('energy'), await asked('anxious')], [0, 0]);
  await page.click('[data-log=energy][data-value=low]');
  assert.equal(await asked('energy'), 0);
  await page.click('[data-save]');
  await page.waitForFunction((date) => JSON.parse(localStorage.getItem('cyclelog.v1'))?.logs[date], TODAY);
  const entry = (await saved()).logs[TODAY];
  assert.deepEqual([entry.energy, entry.symptoms], ['low', ['energy']], 'it still counts for the pattern and the doctor');
  await page.click('.today-cta [data-act=open-log]');
  await page.click('[data-log=energy][data-value=ok]');
  await page.click('[data-save]');
  await page.waitForFunction((date) => JSON.parse(localStorage.getItem('cyclelog.v1')).logs[date].energy === 'ok', TODAY);
  assert.deepEqual((await saved()).logs[TODAY].symptoms, []);
  await page.click('[data-tab=calendar]');
  await page.click('[data-act=open-day][data-date="2026-12-20"]');
  assert.deepEqual([await asked('energy'), await asked('anxious')], [1, 1]);
  assert.deepEqual(errors, []);
});

const typePin = async (page, pin, inside) => {
  for (const digit of pin) await page.click(`${inside} [data-key="${digit}"]`);
  await page.clock.runFor(400);
};

test('a PIN locks the app, stays out of backups and of what her partner gets, and opens it again', { skip }, async (t) => {
  const { page, errors, saved, body, shot } = await open(t, {});
  await page.click('[data-tab=settings]');
  await page.click('[data-act=toggle-pin]');
  await typePin(page, '135790', '.keypad-wrap');
  await typePin(page, '135790', '.keypad-wrap');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).pin, KEY);
  await shot('pin-settings', true);
  assert.equal(await page.evaluate(async () => {
    const { state, store } = await import('./js/app/state.js');
    return 'pin' in JSON.parse(store.exportBackup(state.data));
  }), false);

  await page.reload();
  await page.waitForSelector('.lock');
  await shot('locked');
  assert.equal(await body(), '', 'nothing of hers is behind the lock');
  const size = page.viewportSize();
  await page.setViewportSize({ width: 320, height: 568 });
  const lastKey = await page.locator('.lock [data-key="0"]').boundingBox();
  assert.ok(lastKey.y + lastKey.height <= 568, 'the whole keypad fits on a small phone');
  await page.setViewportSize(size);
  await typePin(page, '111111', '.lock');
  assert.match(await page.innerText('.pin-msg'), /Not that one/);
  await typePin(page, '135790', '.lock');
  await page.waitForSelector('.lock', { state: 'detached' });
  await page.click('[data-tab=today]');
  await page.click('[data-act=lock-now]');
  await page.waitForSelector('.lock');
  await typePin(page, '135790', '.lock');
  await page.waitForSelector('.ring');
  assert.equal(Object.keys((await saved()).logs).length > 0, true);
  assert.deepEqual(errors, []);
});

test('locking while a day is open keeps what was ticked', { skip }, async (t) => {
  const { page, errors, saved } = await open(t, {});
  await page.evaluate(async () => {
    const { state, store } = await import('./js/app/state.js');
    state.data.pin = { salt: 'a', hash: 'b' };
    store.save(state.data);
  });
  await page.click('.today-cta [data-act=open-log]');
  await page.click('[data-log=pain][data-value=severe]');
  await page.evaluate(() => {
    const hide = (hidden) => { Object.defineProperty(document, 'hidden', { value: hidden, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); };
    hide(true);
    window.comeBack = () => hide(false);
  });
  await page.clock.runFor(61_000);
  await page.evaluate(() => comeBack());
  await page.waitForSelector('.lock');
  await page.clock.runFor(600);
  assert.equal(await page.locator('.sheet.show').count(), 0);
  assert.equal((await saved()).logs[TODAY].pain, 'severe');
  assert.deepEqual(errors, []);
});

test('in the Android app reminders can be turned on, and the phone gets the list', { skip }, async (t) => {
  const { page, errors, shot } = await open(t, {});
  assert.equal(await page.locator('[data-tab=settings]').count(), 1);
  await page.click('[data-tab=settings]');
  assert.equal(await page.locator('[data-act=toggle-period-reminder]').count(), 0, 'a browser has none');
  await page.addInitScript(() => {
    window.allowed = false;
    window.answer = true;
    const phone = {
      read: (name) => localStorage.getItem(name), write: (name, value) => { localStorage.setItem(name, value); return true; },
      names: () => JSON.stringify(Object.keys(localStorage)), otherKey: () => 'watchout.v1', otherSettings: () => null, takeInOtherLog: () => null,
      hasScreenLock: () => true, hasUpdateReady: () => false, installsQuietly: () => false,
      mayRemind: () => window.allowed, setReminders: (list) => { window.planned = JSON.parse(list); },
      askToRemind: () => { window.allowed = window.answer; dispatchEvent(new CustomEvent('androidapp', { detail: { type: 'reminders', ok: window.allowed } })); },
    };
    window.AndroidApp = new Proxy(phone, { get: (target, name) => target[name] ?? (() => null) });
  });
  await page.evaluate((key) => {
    const own = JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify({ ...own, settings: { ...own.settings, pill: true, contraception: 'hormonal' } }));
  }, KEY);
  await page.reload();
  const isOn = (name) => page.getAttribute(`[data-act=toggle-${name}-reminder]`, 'aria-checked');

  await page.evaluate(() => { window.answer = false; });
  await page.click('[data-act=toggle-period-reminder]');
  assert.match(await page.innerText('.dialog'), /Notifications are off/);
  await page.click('[data-dialog-cancel]');
  await page.clock.runFor(600);
  assert.equal(await isOn('period'), 'false');

  await page.evaluate(() => { window.answer = true; });
  await page.click('[data-act=toggle-period-reminder]');
  assert.equal(await isOn('period'), 'true');
  assert.ok((await page.evaluate(() => planned)).every(({ kind }) => kind === 'period'));
  await page.click('[data-act=toggle-pill-reminder]');
  await page.fill('[data-pill-time]', '21:30');
  await page.dispatchEvent('[data-pill-time]', 'change');
  const pills = (await page.evaluate(() => planned)).filter(({ kind }) => kind === 'pill');
  assert.equal(pills[0].at, `${TODAY}T21:30`);
  await page.locator('[data-pill-time]').scrollIntoViewIfNeeded();
  await shot('reminders');
  await page.click('[data-act=toggle-pill-reminder]');
  assert.equal((await page.evaluate(() => planned)).some(({ kind }) => kind === 'pill'), false);
  assert.deepEqual(errors, []);
});

test('the pattern shows right away as an early guess, and says what it rests on', { skip }, async (t) => {
  const { page, errors, body, shot } = await open(t, {});
  await page.click('[data-tab=insights]');
  assert.match(await body(), /Log your mood and your pattern starts to show here/);
  assert.match(await body(), /start about 6 days before your period/);
  const logs = { ...periodLogs(STARTS, { days: 4 }), '2026-12-16': { moods: ['happy'] }, '2026-12-17': { moods: ['tired'] }, '2026-12-18': { moods: ['happy'] } };
  const early = await open(t, { logs });
  await early.page.click('[data-tab=insights]');
  const text = await early.body();
  assert.match(text, /Happy \d+% · \d logs?/);
  assert.match(text, /An early guess from 3 days in 1 cycle/);
  assert.match(text, /No logs yet/);
  assert.doesNotMatch(text, /unlock/i);
  await early.shot('pattern-early', true);
  assert.deepEqual([...errors, ...early.errors], []);
});
