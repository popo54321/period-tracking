import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { Box } from '../relay/worker.js';

const DAY_MS = 86_400_000;

function relay() {
  const boxes = new Map();
  const boxFor = (name) => {
    if (!boxes.has(name)) {
      const items = new Map();
      const storage = {
        items,
        alarmAt: null,
        get: async (key) => items.get(key),
        put: async (key, value) => { for (const [name_, item] of typeof key === 'string' ? [[key, value]] : Object.entries(key)) items.set(name_, item); },
        delete: async (key) => items.delete(key),
        deleteAll: async () => items.clear(),
        setAlarm: async (time) => { storage.alarmAt = time; },
      };
      boxes.set(name, { box: new Box({ storage }), storage });
    }
    return boxes.get(name);
  };
  const env = { BOXES: { idFromName: (name) => name, get: (name) => boxFor(name).box } };
  const ask = (path, { method = 'GET', token, headers = {}, body, origin = 'https://popo54321.github.io' } = {}) =>
    worker.fetch(new Request(`https://relay${path}`, { method, body, headers: { origin, ...headers, ...(token ? { authorization: `Bearer ${token}` } : {}) } }), env);
  return { ask, boxFor };
}

const ID = 'a'.repeat(22);
const hash = async (text) => Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))).toString('base64url');
const send = async ({ ask }, sent, body = `log ${sent}`, token = 'hers') =>
  ask(`/box/${ID}`, { method: 'PUT', token, body, headers: { 'x-sent': String(sent), 'x-receiver': await hash('his') } });

test('a parcel waits, the newest replaces the last, and it goes once collected', async () => {
  const r = relay();
  assert.equal((await send(r, 1)).status, 204);
  assert.equal((await send(r, 2)).status, 204);
  const parcel = await r.ask(`/box/${ID}`, { token: 'his' });
  assert.equal(await parcel.text(), 'log 2');
  assert.equal(parcel.headers.get('x-sent'), '2');
  await r.ask(`/box/${ID}?got=2`, { method: 'DELETE', token: 'his' });
  assert.equal(r.boxFor(`box:${ID}`).storage.items.has('parcel'), false);
  assert.equal((await r.ask(`/box/${ID}`, { token: 'his' })).status, 204);
  assert.deepEqual(await (await r.ask(`/box/${ID}/status`, { token: 'hers' })).json(), { sent: 2, collected: 2, isWaiting: false, endedBy: null });
});

test('a newer parcel that came while the last was being collected stays', async () => {
  const r = relay();
  await send(r, 1);
  await send(r, 2);
  await r.ask(`/box/${ID}?got=1`, { method: 'DELETE', token: 'his' });
  assert.equal(await (await r.ask(`/box/${ID}`, { token: 'his' })).text(), 'log 2');
});

test('WATCHOUT! can only receive, and strangers can do nothing', async () => {
  const r = relay();
  await send(r, 1);
  assert.equal((await send(r, 2, 'fake', 'his')).status, 403);
  assert.equal((await send(r, 2, 'fake', 'stranger')).status, 403);
  assert.equal((await r.ask(`/box/${ID}`, { token: 'stranger' })).status, 403);
  assert.equal((await r.ask(`/box/${ID}`, { method: 'DELETE', token: 'stranger' })).status, 403);
  assert.equal((await r.ask(`/box/${ID}`, { token: 'his', origin: 'https://example.com' })).status, 403);
});

test('an old parcel can\'t replace a newer one, and a huge one is refused', async () => {
  const r = relay();
  await send(r, 5);
  assert.equal((await send(r, 4)).status, 409);
  assert.equal((await send(r, 6, 'x'.repeat(1_500_001))).status, 413);
});

test('either side can end the link, and the parcel goes at once', async () => {
  for (const [token, endedBy] of [['hers', 'sender'], ['his', 'receiver']]) {
    const r = relay();
    await send(r, 1);
    await r.ask(`/box/${ID}`, { method: 'DELETE', token });
    assert.equal(r.boxFor(`box:${ID}`).storage.items.has('parcel'), false);
    assert.equal((await r.ask(`/box/${ID}`, { token: 'his' })).status, 410);
    assert.equal((await send(r, 2)).status, 410);
    assert.equal((await (await r.ask(`/box/${ID}/status`, { token: 'hers' })).json()).endedBy, endedBy);
  }
});

test('a parcel nobody collects is deleted after 30 days, and the empty box later', async () => {
  const r = relay();
  await send(r, 1);
  const { box, storage } = r.boxFor(`box:${ID}`);
  assert.ok(Math.abs(storage.alarmAt - Date.now() - 30 * DAY_MS) < 5000);
  await box.alarm();
  assert.equal(storage.items.has('parcel'), false);
  await box.alarm();
  assert.equal(storage.items.size, 0);
});

test('a code works once, and not after an hour', async (t) => {
  const r = relay();
  const put = () => r.ask(`/code/${ID}`, { method: 'PUT', body: 'invitation' });
  const take = () => r.ask(`/code/${ID}`, { method: 'POST' });
  await put();
  assert.equal(await (await take()).text(), 'invitation');
  assert.equal((await take()).status, 404);
  await put();
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() + 61 * 60 * 1000 });
  assert.equal((await take()).status, 404);
});
