// Passes one locked parcel from My Cycle to WATCHOUT!. It never holds the key, so it can't read a parcel.
// A parcel is deleted when WATCHOUT! says it has it, or after 30 days. See README.md in this folder.

const DAY_MS = 86_400_000;
const PARCEL_WAITS_MS = 30 * DAY_MS;
const FORGET_AN_UNUSED_BOX_AFTER_MS = 180 * DAY_MS;
const CODE_WORKS_FOR_MS = 60 * 60 * 1000;
const LARGEST_PARCEL = 1_500_000;
const LARGEST_INVITATION = 2_000;

const APP_ADDRESS = 'https://popo54321.github.io';
const LOCAL_ADDRESS = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const PATH = /^\/(box|code)\/([A-Za-z0-9_-]{22})(\/status)?$/;
const HASH = /^[A-Za-z0-9_-]{43}$/;

const reply = (status, body = null, headers = {}) => new Response(body, { status, headers });
const json = (value, status = 200) => reply(status, JSON.stringify(value), { 'content-type': 'application/json' });

async function hashOf(text) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

async function bodyWithin(request, limit) {
  if (Number(request.headers.get('content-length') ?? 0) > limit) return null;
  const body = await request.arrayBuffer();
  return body.byteLength > 0 && body.byteLength <= limit ? body : null;
}

export class Box {
  constructor(ctx) {
    this.storage = ctx.storage;
  }

  async fetch(request) {
    const [, kind, , status] = new URL(request.url).pathname.match(PATH);
    if (kind === 'code') return this.code(request);
    const box = await this.storage.get('box');
    const token = (request.headers.get('authorization') ?? '').replace(/^Bearer /, '');
    const caller = await hashOf(token);
    if (request.method === 'PUT') return this.leave(request, box, caller);
    if (!box) return reply(404);
    const role = caller === box.sender ? 'sender' : caller === box.receiver ? 'receiver' : null;
    if (!role) return reply(403);
    if (request.method === 'DELETE') return this.takeAway(request, box, role);
    if (request.method !== 'GET') return reply(405);
    if (status) return json({ sent: box.sent, collected: box.collected, isWaiting: Boolean(await this.storage.get('parcel')), endedBy: box.endedBy });
    return this.collect(box, role);
  }

  async leave(request, box, caller) {
    const sent = Number(request.headers.get('x-sent'));
    const receiver = request.headers.get('x-receiver') ?? '';
    if (!Number.isSafeInteger(sent) || sent <= 0 || !HASH.test(receiver)) return reply(400);
    if (box && box.sender !== caller) return reply(403);
    if (box?.endedBy) return json({ endedBy: box.endedBy }, 410);
    if (box && sent <= box.sent) return json({ sent: box.sent }, 409);
    const parcel = await bodyWithin(request, LARGEST_PARCEL);
    if (!parcel) return reply(413);
    await this.storage.put({ box: { sender: caller, receiver, collected: 0, endedBy: null, ...box, sent }, parcel });
    await this.storage.setAlarm(Date.now() + PARCEL_WAITS_MS);
    return reply(204);
  }

  async collect(box, role) {
    if (role !== 'receiver') return reply(403);
    if (box.endedBy) return json({ endedBy: box.endedBy }, 410);
    const parcel = await this.storage.get('parcel');
    return parcel ? reply(200, parcel, { 'content-type': 'application/octet-stream', 'x-sent': String(box.sent) }) : reply(204);
  }

  // With ?got=, WATCHOUT! has that parcel safe. A newer one that came meanwhile stays. Without it, the link ends.
  async takeAway(request, box, role) {
    const got = new URL(request.url).searchParams.get('got');
    if (got === null) {
      await this.storage.delete('parcel');
      await this.storage.put('box', { ...box, endedBy: box.endedBy ?? role });
    } else {
      if (role !== 'receiver') return reply(403);
      if (Number(got) !== box.sent) return reply(204);
      await this.storage.delete('parcel');
      await this.storage.put('box', { ...box, collected: box.sent });
    }
    await this.storage.setAlarm(Date.now() + FORGET_AN_UNUSED_BOX_AFTER_MS);
    return reply(204);
  }

  // The one-time code opens this. Whoever collects it first empties it.
  async code(request) {
    const invitation = await this.storage.get('invitation');
    const isGood = invitation && invitation.until > Date.now();
    if (request.method === 'PUT') {
      if (isGood) return reply(409);
      const body = await bodyWithin(request, LARGEST_INVITATION);
      if (!body) return reply(413);
      const until = Date.now() + CODE_WORKS_FOR_MS;
      await this.storage.put('invitation', { body, until });
      await this.storage.setAlarm(until);
      return reply(204);
    }
    if (request.method !== 'POST') return reply(405);
    await this.storage.deleteAll();
    return isGood ? reply(200, invitation.body, { 'content-type': 'application/octet-stream' }) : reply(404);
  }

  async alarm() {
    const box = await this.storage.get('box');
    if (box && await this.storage.get('parcel')) {
      await this.storage.delete('parcel');
      await this.storage.setAlarm(Date.now() + FORGET_AN_UNUSED_BOX_AFTER_MS);
      return;
    }
    await this.storage.deleteAll();
  }
}

function withPermission(response, origin) {
  const allowed = new Response(response.body, response);
  allowed.headers.set('access-control-allow-origin', origin);
  allowed.headers.set('access-control-expose-headers', 'x-sent');
  allowed.headers.set('vary', 'origin');
  allowed.headers.set('cache-control', 'no-store');
  return allowed;
}

async function answer(request, env) {
  const match = new URL(request.url).pathname.match(PATH);
  if (!match) return reply(404);
  const visitor = request.headers.get('cf-connecting-ip') ?? 'unknown';
  if (env.LIMIT && !(await env.LIMIT.limit({ key: visitor })).success) return reply(429);
  return env.BOXES.get(env.BOXES.idFromName(`${match[1]}:${match[2]}`)).fetch(request);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('origin') ?? '';
    if (origin !== APP_ADDRESS && !LOCAL_ADDRESS.test(origin)) return reply(403);
    if (request.method === 'OPTIONS') {
      return withPermission(reply(204, null, {
        'access-control-allow-methods': 'GET, PUT, POST, DELETE',
        'access-control-allow-headers': 'authorization, content-type, x-sent, x-receiver',
        'access-control-max-age': '86400',
      }), origin);
    }
    return withPermission(await answer(request, env), origin);
  },
};
