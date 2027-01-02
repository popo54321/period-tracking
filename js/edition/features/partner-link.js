import { html } from '../../ui/html.js';
import { confirmAction } from '../../ui/dialog.js';
import { openSheet } from '../../ui/sheet.js';
import { hasOpenLayers } from '../../ui/layers.js';
import { showToast } from '../../ui/toast.js';
import { shortDate } from '../../ui/format.js';
import { isPhone, vibrate } from '../../ui/device.js';
import { isAndroidApp, shareTextOnAndroid } from '../../ui/android.js';
import { linkRow, valueRow } from '../../app/settings-rows.js';
import { state, today } from '../../app/state.js';
import { render } from '../../app/shell.js';
import { checkArrival, codeStillWorks, currentLink, finishStopping, isLinked, sendAgain, sendIfChanged, startSharing, stopSharing } from '../../link/sender.js';
import { copy } from '../copy.js';

const LOOK_FOR_CHANGES_MS = 2000;
const REST_AFTER_FAILURE_MS = 20_000;
const CHECK_ARRIVAL_MS = 30_000;

let lastTried = null;
let restUntil = 0;
let hasUnsentChanges = false;

// What opens the lock on this phone stays on it.
function contents() {
  const { pin, bio, ...shared } = state.data;
  return { ...shared, app: 'My Cycle' };
}

function timeOf(moment) {
  const time = new Date(moment);
  const two = (number) => String(number).padStart(2, '0');
  const day = `${time.getFullYear()}-${two(time.getMonth() + 1)}-${two(time.getDate())}`;
  return `${day === today() ? copy.partner.today : shortDate(day)}, ${two(time.getHours())}:${two(time.getMinutes())}`;
}

function showChange() {
  if (state.view.tab === 'settings' && !hasOpenLayers()) render({ keepScroll: true });
}

function sayPartnerEnded() {
  if (!state.view.covered) showToast(copy.partner.partnerEnded, { isUrgent: true });
  showChange();
}

async function sendNews({ isLastMinute = false } = {}) {
  if (!currentLink()) return;
  const now = JSON.stringify(contents());
  const link = currentLink();
  if (now === lastTried && link.contentsHash && !hasUnsentChanges) return;
  if (!isLastMinute && Date.now() < restUntil) return;
  try {
    const outcome = await sendIfChanged(contents(), { isLastMinute });
    if (outcome === 'busy') return;
    if (outcome === 'failed') throw new Error('Not sent');
    lastTried = now;
    hasUnsentChanges = false;
    if (outcome === 'ended') sayPartnerEnded();
    else if (outcome === 'sent') showChange();
  } catch {
    restUntil = Date.now() + REST_AFTER_FAILURE_MS;
    if (!hasUnsentChanges) {
      hasUnsentChanges = true;
      showChange();
    }
  }
}

async function lookForPartner() {
  if (!currentLink() || document.hidden) return;
  try {
    const outcome = await checkArrival();
    if (outcome === 'ended') sayPartnerEnded();
    else if (outcome === 'linked') {
      if (!state.view.covered) showToast(copy.partner.partnerLinked);
      showChange();
    }
  } catch { /* Offline. It looks again soon. */ }
}

async function passOn(code) {
  const text = copy.partner.codeMessage(code);
  try {
    if (isAndroidApp()) shareTextOnAndroid(text);
    else if (isPhone() && navigator.share) await navigator.share({ text });
    else {
      await navigator.clipboard.writeText(text);
      showToast(copy.partner.copied);
    }
  } catch { /* She closed the share menu. The code is still on the screen. */ }
}

const whatIsShared = () => html`<div class="share-box"><b>${copy.partner.showsTitle}</b><br>${copy.partner.olderToo}</div>
  <ul class="share-list">${copy.partner.everything.map((item) => html`<li>${item}</li>`)}</ul>
  <p class="eyebrow share-part">${copy.partner.safeTitle}</p><p class="m-0">${copy.partner.safe}</p>`;

function openShareSheet({ asksForNewCode = false } = {}) {
  let isBusy = false;
  let problem = null;
  let wantsNewCode = asksForNewCode;
  const code = () => (!wantsNewCode && codeStillWorks() ? currentLink().code : null);
  const makeCode = async () => {
    if (isBusy) return;
    isBusy = true;
    problem = null;
    sheet.render();
    try {
      await startSharing(contents());
      wantsNewCode = false;
      vibrate('confirm');
    } catch {
      problem = copy.partner.failed;
    }
    isBusy = false;
    sheet.render();
  };
  const sheet = openSheet({
    title: copy.partner.sheetTitle,
    body: () => (code()
      ? html`<p class="eyebrow">${copy.partner.codeTitle}</p><p class="share-code">${code().slice(0, 9)}<br>${code().slice(10)}</p><p class="helper">${copy.partner.codeHint}</p>`
      : html`${whatIsShared()}${problem && html`<p class="helper" role="alert"><b>${problem}</b></p>`}`),
    footer: () => (code()
      ? html`<button class="btn btn-primary" type="button" data-send-code>${copy.partner.sendCode}</button>`
      : html`<button class="btn btn-primary" type="button" data-make-code${isBusy ? html` disabled` : ''}>${isBusy ? copy.partner.making : copy.partner.makeCode}</button>`),
    onRender(element) {
      const send = element.querySelector('[data-send-code]');
      if (send) send.onclick = () => passOn(code());
      const make = element.querySelector('[data-make-code]');
      if (make) make.onclick = makeCode;
    },
    onClose: () => render({ keepScroll: true }),
  });
}

function settingsSection() {
  const { title } = copy.partner;
  const link = currentLink();
  if (!link) return { title, rows: [linkRow({ act: 'share-with-partner', emoji: '🔗', label: copy.partner.share })], note: copy.partner.offNote };
  const stop = linkRow({ act: 'stop-sharing', label: copy.partner.stop });
  if (!isLinked(link)) {
    const codeRow = codeStillWorks(link) ? linkRow({ act: 'share-with-partner', label: copy.partner.showCode }) : linkRow({ act: 'new-code', label: copy.partner.newCode });
    return { title, rows: [valueRow({ label: copy.partner.waitingForPartner, value: '' }), codeRow, stop], note: copy.partner.waitingNote };
  }
  const sent = hasUnsentChanges ? { label: copy.partner.notSent, value: copy.partner.notSentValue } : { label: copy.partner.lastSent, value: timeOf(link.lastSentAt) };
  return {
    title,
    rows: [valueRow({ label: copy.partner.on, value: copy.partner.onValue }), valueRow(sent), linkRow({ act: 'what-partner-sees', label: copy.partner.whatTheySee }), stop],
    note: copy.partner.onNote,
  };
}

export const partnerLink = {
  settingsSections: settingsSection,
  beforeErase: () => { stopSharing(); },
  install() {
    finishStopping();
    // His app may have been updated since the last send, and the relay no longer has a copy to read again.
    sendAgain();
    lookForPartner();
    sendNews();
    setInterval(sendNews, LOOK_FOR_CHANGES_MS);
    setInterval(lookForPartner, CHECK_ARRIVAL_MS);
    addEventListener('online', () => {
      restUntil = 0;
      sendNews();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) sendNews({ isLastMinute: true });
      else lookForPartner();
    });
  },
  actions: {
    'share-with-partner': () => openShareSheet(),
    'new-code': () => openShareSheet({ asksForNewCode: true }),
    'what-partner-sees': () => openSheet({ title: copy.partner.whatTheySee, body: whatIsShared }),
    'stop-sharing': () => confirmAction({
      title: copy.partner.stopTitle,
      message: copy.partner.stopMessage,
      confirmLabel: copy.partner.stop,
      onConfirm: () => {
        stopSharing();
        hasUnsentChanges = false;
        render({ keepScroll: true });
        showToast(copy.partner.stopped);
      },
    }),
  },
};
