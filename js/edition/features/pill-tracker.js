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
import { turnHormonesOn } from './situation.js';
import { copy } from '../copy.js';

const DAYS_SHOWN = 28;
const DAYS_READ = 84;
const BREAK_LENGTHS = [0, 4, 7];
const USUAL_BREAK = 7;
const NOT_CHOSEN = -1;
const MISSED_DAYS_LISTED = 3;

const isTracking = () => state.data.settings.pill;

export function breakLength() {
  const { pillBreakDays, pillBreaks } = state.data.settings;
  if (pillBreakDays !== NOT_CHOSEN) return pillBreakDays;
  return pillBreaks ? USUAL_BREAK : 0;
}

const breakPicker = () => html`<div class="row pill-breaks"><span class="lbl">${copy.pillTracker.breakQuestion}</span>
  <div class="seg small" role="radiogroup" aria-label="${copy.pillTracker.breakQuestion}">${BREAK_LENGTHS.map((days) => html`<button type="button" role="radio" aria-checked="${breakLength() === days}" data-act="choose-pill-break" data-days="${days}">${days || copy.pillTracker.noBreak}</button>`)}</div></div>`;

export const tookPillOn = (date) => state.data.logs[date]?.pill === true;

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
  const days = Array.from({ length: DAYS_READ }, (_, index) => addDays(today(), index - DAYS_READ + 1));
  const firstTaken = days.findIndex(tookPillOn);
  if (firstTaken === -1) return html`<div class="card"><p class="eyebrow">${copy.pillTracker.title}</p><p class="m-0">${copy.pillTracker.nothingYet}</p></div>`;
  const known = days.slice(firstTaken).filter((date) => date < today() || tookPillOn(date));
  const isShown = (date) => date >= addDays(today(), 1 - DAYS_SHOWN);
  const shown = days.slice(firstTaken).filter(isShown);
  const taken = shown.filter(tookPillOn).length;
  const hasBreaks = breakLength() > 0;
  const gaps = splitGaps(known, tookPillOn, breakLength());
  const missed = gaps.missed.filter(isShown);
  const breakDays = gaps.breakDays.filter(isShown);
  return html`<div class="card"><p class="eyebrow">${copy.pillTracker.lastFourWeeks}</p>
    <div class="list-row"><span>${copy.pillTracker.takenRow}</span><span class="r">${copy.pillTracker.takenOf(taken, shown.length)}</span></div>
    ${hasBreaks && html`<div class="list-row"><span>${copy.pillTracker.breakRow}</span><span class="r">${count(breakDays.length, 'day')}</span></div>`}
    <div class="list-row"><span>${copy.pillTracker.missedRow}</span><span class="r">${missedList(missed)}</span></div>
    <p class="foot mt-8">${copy.pillTracker.onlyCountsTicks}</p></div>`;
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
  settings: { pill: false, pillBreaks: false, pillBreakDays: NOT_CHOSEN },
  todayRows: () => (isTracking() ? pillToday() : []),
  insightsCards: () => (isTracking() ? pillCard() : ''),
  settingsSections: () => ({
    title: copy.tracking,
    rows: [
      switchRow({ act: 'toggle-pill-tracking', emoji: '💊', label: copy.pillTracker.settingsSwitch, isOn: isTracking() }),
      ...(isTracking() ? [breakPicker()] : []),
    ],
    note: isTracking() ? copy.pillTracker.breakNote : copy.pillTracker.settingsNote,
  }),
  actions: {
    'log-pill-today': tickToday,
    'choose-pill-break': ({ dataset: { days } }) => {
      state.data.settings.pillBreakDays = Number(days);
      persist();
      vibrate('select');
      render({ keepScroll: true });
    },
    'toggle-pill-tracking': () => {
      if (!isTracking() || state.data.settings.contraception === '') turnHormonesOn();
      state.data.settings.pill = !isTracking();
      persist();
      vibrate('select');
      render({ keepScroll: true });
      showToast(isTracking() ? copy.pillTracker.turnedOn : copy.pillTracker.turnedOff);
    },
  },
};
