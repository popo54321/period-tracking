import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../js/core/store.js';
import { MemoryStorage } from './fixtures.js';

const LOG = 'shared';
const note = { key: 'note', clean: (value) => (typeof value === 'string' && value ? value : undefined) };

function phone({ log, own } = {}) {
  const storage = new MemoryStorage();
  if (log) storage.setItem(LOG, JSON.stringify(log));
  if (own) storage.setItem('hers', JSON.stringify(own));
  const store = createStore({ key: 'hers', logKey: LOG, appName: 'My Cycle', logFields: [note], speaksForHer: true, storage });
  return { storage, store, savedLog: () => JSON.parse(storage.getItem(LOG)) };
}

test('days logged in WATCHOUT! show here, and there is no need to set up again', () => {
  const { store } = phone({ log: { logs: { '2026-12-01': { flow: 'unknown', moods: ['sad', 'angry'], source: 'guess' } } } });
  const data = store.load();
  assert.equal(data.onboarded, true);
  assert.deepEqual(data.logs['2026-12-01'].moods, ['sad', 'angry']);
});

test('changing how she felt makes the day hers, but adding a note does not', () => {
  const log = { logs: { '2026-12-01': { moods: ['sad'], source: 'guess' }, '2026-12-02': { moods: ['sad'], source: 'guess' } } };
  const { store, savedLog } = phone({ log });
  const data = store.load();
  store.writeDay(data, '2026-12-01', { ...data.logs['2026-12-01'], moods: ['happy', 'tired'] });
  store.writeDay(data, '2026-12-02', { ...data.logs['2026-12-02'], note: 'hello' });
  assert.equal(savedLog().logs['2026-12-01'].source, undefined);
  assert.deepEqual(savedLog().logs['2026-12-01'].moods, ['happy', 'tired']);
  assert.equal(savedLog().logs['2026-12-02'].source, 'guess');
});

test('her old separate log wins over guesses when the two become one', () => {
  const log = { logs: { '2026-11-28': { flow: 'unknown', source: 'guess' }, '2026-11-30': { flow: 'unknown', moods: ['angry'], source: 'guess' }, '2026-10-02': { flow: 'unknown', source: 'guess' }, '2026-12-20': { moods: ['irritable'], source: 'guess' } } };
  const own = { onboarded: true, settings: { theme: 'dark' }, logs: { '2026-11-30': { flow: 'heavy', note: 'mine' } } };
  const { store, storage, savedLog } = phone({ log, own });
  const data = store.load();
  assert.deepEqual(Object.keys(data.logs).sort(), ['2026-10-02', '2026-11-30', '2026-12-20']);
  assert.equal(data.logs['2026-11-30'].flow, 'heavy');
  assert.equal(data.logs['2026-11-30'].note, 'mine');
  assert.equal(savedLog().logs['2026-11-30'].source, undefined);
  assert.equal(data.settings.theme, 'dark');
  assert.deepEqual(JSON.parse(storage.getItem('shared.before.hers')), own);
  assert.equal(JSON.parse(storage.getItem('hers')).logs, undefined);
  assert.deepEqual(store.load(), data);
});

test('erasing takes the shared log and its safety copies too', () => {
  const { store, storage } = phone({ own: { onboarded: true, logs: { '2026-12-01': { flow: 'heavy' } } } });
  store.load();
  store.wipe();
  assert.equal(storage.length, 0);
  assert.equal(store.load().onboarded, false);
});
