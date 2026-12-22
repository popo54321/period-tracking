import { html } from '../../ui/html.js';
import { count, dayAndMonth } from '../../ui/format.js';
import { showToast } from '../../ui/toast.js';
import { vibrate } from '../../ui/device.js';
import { addDays } from '../../core/dates.js';
import { persist, state, today } from '../../app/state.js';
import { editDay } from '../../app/day-edits.js';
import { render } from '../../app/shell.js';
import { switchRow } from '../../app/settings-rows.js';
import { hiddenEmoji } from '../../app/phase-view.js';
import { splitGaps } from '../health/pill-gaps.js';
import { copy } from '../copy.js';

const DAYS_LOOKED_BACK = 28;
const MISSED_DAYS_LISTED = 3;

const isTracking = () => state.data.settings.pill;
const tookPillOn = (date) => state.data.logs[date]?.pill === true;

function pillToday() {
  const taken = tookPillOn(today());
  return html`<div class="preg-row pill-today"><span>${hiddenEmoji('💊')} ${copy.pillTracker.today}</span>
    <button class="btn ${taken ? 'btn-secondary' : 'btn-primary'} btn-sm" type="button" data-act="log-pill-today" aria-pressed="${taken}">${taken ? copy.pillTracker.taken : copy.pillTracker.tookIt}</button></div>`;
}

function missedList(missed) {
  if (!missed.length) return copy.pillTracker.noneMissed;
  const listed = missed.slice(-MISSED_DAYS_LISTED).map(dayAndMonth).join(', ');
  return missed.length > MISSED_DAYS_LISTED ? listed + copy.pillTracker.andMore(missed.length - MISSED_DAYS_LISTED) : listed;
}

function pillCard() {
  const days = Array.from({ length: DAYS_LOOKED_BACK }, (_, index) => addDays(today(), index - DAYS_LOOKED_BACK + 1));
  const firstTaken = days.findIndex(tookPillOn);
  if (firstTaken === -1) return html`<div class="card"><p class="eyebrow">${copy.pillTracker.title}</p><p class="m-0">${copy.pillTracker.nothingYet}</p></div>`;
  const tracked = days.slice(firstTaken);
  const taken = tracked.filter(tookPillOn).length;
  const hasBreaks = state.data.settings.pillBreaks;
  const { missed, breakDays } = splitGaps(tracked.filter((date) => date < today() || tookPillOn(date)), tookPillOn, hasBreaks);
  return html`<div class="card"><p class="eyebrow">${copy.pillTracker.lastFourWeeks}</p>
    <div class="list-row"><span>${copy.pillTracker.takenRow}</span><span class="r">${copy.pillTracker.takenOf(taken, tracked.length)}</span></div>
    ${hasBreaks && html`<div class="list-row"><span>${copy.pillTracker.breakRow}</span><span class="r">${count(breakDays.length, 'day')}</span></div>`}
    <div class="list-row"><span>${copy.pillTracker.missedRow}</span><span class="r">${missedList(missed)}</span></div>
    <p class="foot mt-8">${hasBreaks ? copy.pillTracker.noteWithBreaks : copy.pillTracker.note}</p></div>`;
}

function tickToday() {
  const taking = !tookPillOn(today());
  editDay(today(), (entry) => { entry.pill = taking; }, {
    message: taking ? copy.pillTracker.ticked : null,
    vibration: taking ? 'confirm' : 'select',
    keepScroll: true,
  });
}

export const pillSection = {
  fields: [{ key: 'pill', clean: (value) => (value === true ? true : undefined) }],
  render: (draft, { data }) => data.settings.pill && html`<div class="section">
    <button type="button" class="row pill-switch" role="switch" aria-checked="${draft.pill === true}" data-log="pill" data-value="toggle">${hiddenEmoji('💊')}<span class="lbl">${copy.log.pill}</span><span class="switch" aria-checked="${draft.pill === true}"></span></button>
  </div>`,
  choose: {
    pill(draft) {
      draft.pill = draft.pill !== true;
    },
  },
  calendar: {
    describe: (entry) => (entry.pill ? copy.calendar.pillTaken : ''),
    mark: (entry, data) => data.settings.pill && entry.pill && html`<span class="pill-mark" aria-hidden="true"></span>`,
    legend: (data) => data.settings.pill && html`<span><i class="lg-pill"></i>${copy.calendar.pillKey}</span>`,
  },
};

export const pillTracker = {
  settings: { pill: false, pillBreaks: false },
  todayRows: () => (isTracking() ? pillToday() : []),
  insightsCards: () => (isTracking() ? pillCard() : ''),
  settingsSections: () => ({
    title: copy.tracking,
    rows: [
      switchRow({ act: 'toggle-pill-tracking', emoji: '💊', label: copy.pillTracker.settingsSwitch, isOn: isTracking() }),
      ...(isTracking() ? [switchRow({ act: 'toggle-pill-breaks', label: copy.pillTracker.breaksSwitch, isOn: state.data.settings.pillBreaks })] : []),
    ],
    note: copy.pillTracker.settingsNote,
  }),
  actions: {
    'log-pill-today': tickToday,
    'toggle-pill-breaks': () => {
      state.data.settings.pillBreaks = !state.data.settings.pillBreaks;
      persist();
      vibrate('select');
      render({ keepScroll: true });
    },
    'toggle-pill-tracking': () => {
      state.data.settings.pill = !isTracking();
      persist();
      vibrate('select');
      render({ keepScroll: true });
      showToast(isTracking() ? copy.pillTracker.turnedOn : copy.pillTracker.turnedOff);
    },
  },
};
