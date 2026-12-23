import { html } from '../../ui/html.js';
import { count, chancePercent, dayAndMonth } from '../../ui/format.js';
import { openInfoSheet } from '../../ui/sheet.js';
import { showToast } from '../../ui/toast.js';
import { vibrate } from '../../ui/device.js';
import { daysBetween } from '../../core/dates.js';
import { fertileWindow } from '../../core/fertility.js';
import { persist, state, today } from '../../app/state.js';
import { render } from '../../app/shell.js';
import { switchRow } from '../../app/settings-rows.js';
import { copy } from '../copy.js';
import { askWhenHormonesStopped, usesHormones } from './situation.js';

const isTrying = () => state.data.settings.ttc;

const goodToKnow = () => html`<button class="btn-text" type="button" data-act="explain-trying">${copy.tryingForABaby.goodToKnow}</button>`;

const wordsOnlyCard = (words) => html`<div class="card best-days"><p class="eyebrow">${copy.tryingForABaby.title}</p><p class="m-0">${words}</p>${goodToKnow()}</div>`;

function bestDaysCard() {
  if (usesHormones(state.data) || !state.analysis.current) return '';
  if (state.analysis.cyclesVary || !state.analysis.phasesApply) return wordsOnlyCard(copy.tryingForABaby.whenVarying);
  const window = fertileWindow(state.analysis, today());
  if (!window) return wordsOnlyCard(copy.tryingForABaby.whenDue);
  const chance = state.analysis.current.pregnancyChance;
  const when = window.isNow
    ? copy.tryingForABaby.nowUntil(dayAndMonth(window.end))
    : copy.tryingForABaby.upcoming(dayAndMonth(window.start), dayAndMonth(window.end), count(daysBetween(today(), window.start), 'day'));
  return html`<div class="card best-days${window.isNow ? ' now' : ''}">
    <p class="eyebrow">${copy.tryingForABaby.title}</p>
    <p class="best-days-title">${window.isNow ? copy.tryingForABaby.goodDaysNow : copy.tryingForABaby.nextGoodDays}</p>
    <p class="sub best-days-dates">${when}</p>
    <div class="preg-row"><span>${copy.tryingForABaby.chanceToday}</span><span class="level-badge">${copy.chance.levels[chance.level]}${chancePercent(chance)}</span></div>
    <p class="foot mt-6">${copy.tryingForABaby.note}</p>
    ${goodToKnow()}
  </div>`;
}

export const tryingForABaby = {
  settings: { ttc: false },
  todayCards: () => (isTrying() ? bestDaysCard() : ''),
  hidesPregnancyChance: isTrying,
  wantsPregnancy: isTrying,
  settingsSections: () => ({
    title: copy.tracking,
    rows: [switchRow({ act: 'toggle-trying', emoji: '👶', label: copy.tryingForABaby.settingsSwitch, isOn: isTrying() })],
    note: copy.tryingForABaby.settingsNote,
  }),
  actions: {
    'explain-trying': () => openInfoSheet(copy.tryingForABaby.goodToKnowTitle, copy.tryingForABaby.advice),
    'toggle-trying': () => {
      state.data.settings.ttc = !isTrying();
      const askAboutHormones = isTrying() && usesHormones(state.data);
      persist();
      vibrate('select');
      render({ keepScroll: true });
      if (askAboutHormones) askWhenHormonesStopped();
      else showToast(isTrying() ? copy.tryingForABaby.turnedOn : copy.tryingForABaby.turnedOff);
    },
  },
};
