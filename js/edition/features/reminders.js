import { html } from '../../ui/html.js';
import { shortDate } from '../../ui/format.js';
import { vibrate } from '../../ui/device.js';
import { showToast } from '../../ui/toast.js';
import { confirmAction } from '../../ui/dialog.js';
import { askToRemind, isAndroidApp, mayRemind, openReminderSettings, setReminders } from '../../ui/android.js';
import { persist, refresh, state } from '../../app/state.js';
import { render } from '../../app/shell.js';
import { switchRow } from '../../app/settings-rows.js';
import { planReminders } from '../health/reminder-plan.js';
import { breakLength, tookPillOn } from './pill-tracker.js';
import { copy } from '../copy.js';

const IS_TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const USUAL_PILL_TIME = '20:00';

const settings = () => state.data.settings;
// Turned off in the phone's own settings, a reminder never shows, so its switch says off here too.
const isOn = (name) => settings()[name] && mayRemind();
const remindsOfPill = () => settings().pill && isOn('pillReminder');

function localNow() {
  const now = new Date();
  const two = (number) => String(number).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}T${two(now.getHours())}:${two(now.getMinutes())}`;
}

// The phone keeps the list, so it has to be new whenever she leaves the app.
function plan() {
  refresh();
  setReminders(planReminders({
    now: localNow(),
    analysis: state.analysis,
    period: state.data.onboarded && settings().periodReminder,
    pill: state.data.onboarded && settings().pill && settings().pillReminder && { at: settings().pillReminderAt, breakLength: breakLength(), tookPill: tookPillOn },
    text: { ...copy.reminders.says, coming: (date) => copy.reminders.says.coming(shortDate(date)), couldStart: (date) => copy.reminders.says.couldStart(shortDate(date)) },
  }));
}

const offerPhoneSettings = () => confirmAction({
  title: copy.reminders.blockedTitle,
  message: copy.reminders.blockedMessage,
  confirmLabel: copy.reminders.openSettings,
  tone: 'primary',
  onConfirm: openReminderSettings,
});

async function toggle(name, turnedOn) {
  const turnsOn = !isOn(name);
  if (turnsOn && !(await askToRemind())) {
    offerPhoneSettings();
    return;
  }
  settings()[name] = turnsOn;
  persist();
  plan();
  vibrate('select');
  render({ keepScroll: true });
  showToast(turnsOn ? turnedOn : copy.reminders.turnedOff);
}

const timeRow = () => html`<label class="row reminder-time"><span class="lbl">${copy.reminders.pillTime}</span><input type="time" value="${settings().pillReminderAt}" data-pill-time required></label>`;

function section() {
  if (!isAndroidApp()) return [];
  const { pill } = settings();
  return {
    title: copy.reminders.title,
    rows: [
      switchRow({ act: 'toggle-period-reminder', emoji: '🔔', label: copy.reminders.period, isOn: isOn('periodReminder') }),
      pill && switchRow({ act: 'toggle-pill-reminder', emoji: '💊', label: copy.reminders.pill, isOn: isOn('pillReminder') }),
      remindsOfPill() && timeRow(),
    ].filter(Boolean),
    note: pill ? copy.reminders.note : `${copy.reminders.note} ${copy.reminders.pillNeedsTracker}`,
  };
}

export const reminders = {
  settings: { periodReminder: false, pillReminder: false, pillReminderAt: USUAL_PILL_TIME },
  settingCleaners: { pillReminderAt: (time) => (IS_TIME.test(time) ? time : USUAL_PILL_TIME) },
  settingsSections: section,
  beforeErase: () => { if (isAndroidApp()) setReminders([]); },
  install() {
    if (!isAndroidApp()) return;
    plan();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) plan();
      // She may be back from the phone's settings.
      else if (state.view.tab === 'settings' && state.data.onboarded) render({ keepScroll: true });
    });
    document.addEventListener('change', ({ target }) => {
      if (!target.matches?.('[data-pill-time]') || !IS_TIME.test(target.value)) return;
      settings().pillReminderAt = target.value;
      persist();
      plan();
      showToast(copy.reminders.pillTimeSet(target.value));
    });
  },
  actions: {
    'toggle-period-reminder': () => toggle('periodReminder', copy.reminders.periodOn),
    'toggle-pill-reminder': () => toggle('pillReminder', copy.reminders.pillOn),
  },
};
