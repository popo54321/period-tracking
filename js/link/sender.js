import { hashOf, lock, newCode, openedByCode, randomText } from './parcel.js';
import { askRelay } from './relay.js';
import { deviceStorage } from '../ui/android.js';

const LINK_KEY = 'mycycle.link';
const ENDING_KEY = 'mycycle.linkEnding';
const CODE_WORKS_FOR_MS = 60 * 60 * 1000;

const read = (key) => {
  try { return JSON.parse(deviceStorage().getItem(key)); } catch { return null; }
};
const write = (key, value) => (value ? deviceStorage().setItem(key, JSON.stringify(value)) : deviceStorage().removeItem(key));

export const currentLink = () => read(LINK_KEY);
export const isLinked = (link = currentLink()) => Boolean(link?.collected);
export const codeStillWorks = (link = currentLink()) => Boolean(link?.code) && !isLinked(link) && Date.now() < link.codeUntil;

// Another send or a stop may have finished meanwhile, so only this link's own record changes.
function change(id, changes) {
  const link = currentLink();
  if (!link || link.id !== id) return null;
  const updated = { ...link, ...changes };
  write(LINK_KEY, updated);
  return updated;
}

// Makes the next look for changes send the whole log, even if nothing in it changed.
export const sendAgain = () => change(currentLink()?.id, { contentsHash: null });

const boxLabel = (id, sent) => `box:${id}:${sent}`;

async function leaveParcel(link, contents, isLastMinute) {
  const sent = Math.max(Date.now(), (link.sent ?? 0) + 1);
  const body = await lock({ ...contents, sentAt: new Date().toISOString() }, link.key, boxLabel(link.id, sent));
  const headers = { 'x-sent': String(sent), 'x-receiver': await hashOf(link.receiverToken), 'content-type': 'application/octet-stream' };
  const response = await askRelay(`/box/${link.id}`, { method: 'PUT', token: link.senderToken, headers, body, isLastMinute });
  if (response.status === 409) change(link.id, { sent: (await response.json()).sent });
  return { sent, status: response.status };
}

// Makes a new link and the one-time code that opens it. Nothing is kept unless both arrive.
export async function startSharing(contents) {
  const link = { id: randomText(16), key: randomText(32), senderToken: randomText(32), receiverToken: randomText(32), sent: 0, collected: 0 };
  const first = await leaveParcel(link, contents, false);
  if (first.status !== 204) throw new Error(`The relay answered ${first.status}`);
  const code = newCode();
  const place = await openedByCode(code);
  const invitation = await lock({ id: link.id, key: link.key, receiverToken: link.receiverToken }, place.key, `code:${place.id}`);
  const response = await askRelay(`/code/${place.id}`, { method: 'PUT', body: invitation, headers: { 'content-type': 'application/octet-stream' } });
  if (response.status !== 204) throw new Error(`The relay answered ${response.status}`);
  const replaced = currentLink();
  write(LINK_KEY, { ...link, sent: first.sent, lastSentAt: Date.now(), contentsHash: await hashOf(JSON.stringify(contents)), code, codeUntil: Date.now() + CODE_WORKS_FOR_MS });
  if (replaced) endOnRelay(replaced);
}

let isSending = false;

// Sends the whole log when it differs from the last one that arrived.
// Says 'sent', 'same', 'busy', 'failed', or 'ended' when the partner unlinked.
export async function sendIfChanged(contents, { isLastMinute = false } = {}) {
  const link = currentLink();
  if (!link) return 'same';
  if (isSending) return 'busy';
  isSending = true;
  try {
    const contentsHash = await hashOf(JSON.stringify(contents));
    if (contentsHash === link.contentsHash) return 'same';
    const { sent, status } = await leaveParcel(link, contents, isLastMinute);
    if (status === 410) return partnerEnded(link);
    if (status !== 204) return 'failed';
    return change(link.id, { sent, contentsHash, lastSentAt: Date.now() }) ? 'sent' : 'same';
  } finally {
    isSending = false;
  }
}

function partnerEnded(link) {
  if (currentLink()?.id !== link.id) return null;
  write(LINK_KEY, null);
  return 'ended';
}

// A parcel nobody collected for 30 days is gone from the relay, so the log is sent again.
// Says 'linked' the first time the partner's phone has collected one, or 'ended'.
export async function checkArrival() {
  const link = currentLink();
  if (!link) return null;
  const response = await askRelay(`/box/${link.id}/status`, { token: link.senderToken });
  if (response.status === 404) {
    change(link.id, { contentsHash: null });
    return null;
  }
  if (!response.ok) return null;
  const { sent, collected, isWaiting, endedBy } = await response.json();
  if (endedBy) return partnerEnded(link);
  const isLost = !isWaiting && collected < sent;
  if (isLost) change(link.id, { contentsHash: null });
  if (collected === link.collected) return null;
  change(link.id, { collected, code: null });
  return link.collected ? null : 'linked';
}

async function endOnRelay({ id, senderToken }) {
  try {
    const response = await askRelay(`/box/${id}`, { method: 'DELETE', token: senderToken, isLastMinute: true });
    if (response.ok || response.status === 404) return;
  } catch { /* Offline: tried again below. */ }
  write(ENDING_KEY, [...(read(ENDING_KEY) ?? []).filter((other) => other.id !== id), { id, senderToken }]);
}

export function stopSharing() {
  const link = currentLink();
  write(LINK_KEY, null);
  return link ? endOnRelay(link) : Promise.resolve();
}

export async function finishStopping() {
  const waiting = read(ENDING_KEY);
  if (!waiting) return;
  write(ENDING_KEY, null);
  for (const link of waiting) await endOnRelay(link);
}
