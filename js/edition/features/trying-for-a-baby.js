import { html } from '../../ui/html.js';
import { count, chancePercent, dayAndMonth } from '../../ui/format.js';
import { showToast } from '../../ui/toast.js';
import { vibrate } from '../../ui/device.js';
import { daysBetween } from '../../core/dates.js';
import { fertileWindow } from '../../core/fertility.js';
import { persist, state, today } from '../../app/state.js';
import { render } from '../../app/shell.js';
import { switchRow } from '../../app/settings-rows.js';
import { copy } from '../copy.js';
import { setHormones, usesHormones } from './situation.js';

const isTrying = () => state.data.settings.ttc;

function bestDaysCard() {
  if (!state.analysis.phasesApply) return '';
  const window = fertileWindow(state.analysis, today());
  if (!window) return '';
  const chance = state.analysis.current.pregnancyChance;
  const when = window.isNow
    ? copy.tryingForABaby.nowUntil(dayAndMonth(window.end))
    : copy.tryingForABaby.upcoming(dayAndMonth(window.start), dayAndMonth(window.end), count(daysBetween(today(), window.start), 'day'));
  return html`<div class="card best-days${window.isNow ? ' now' : ''}">
    <p class="eyebrow">${copy.tryingForABaby.title}</p>
    <p class="best-days-title">${window.isNow ? copy.tryingForABaby.bestDaysNow : copy.tryingForABaby.nextBestDays}</p>
    <p class="sub best-days-dates">${when}</p>
    <div class="preg-row"><span>${copy.tryingForABaby.chanceToday}</span><span class="level-badge">${copy.chance.levels[chance.level]}${chancePercent(chance)}</span></div>
    <p class="foot mt-6">${copy.tryingForABaby.note}</p>
  </div>`;
}

export const tryingForABaby = {
  settings: { ttc: false },
  todayCards: () => (isTrying() ? bestDaysCard() : ''),
  hidesPregnancyChance: isTrying,
  settingsSections: () => ({
    title: copy.tracking,
    rows: [switchRow({ act: 'toggle-trying', emoji: '👶', label: copy.tryingForABaby.settingsSwitch, isOn: isTrying() })],
    note: copy.tryingForABaby.settingsNote,
  }),
  actions: {
    'toggle-trying': () => {
      state.data.settings.ttc = !isTrying();
      if (isTrying() && usesHormones(state.data)) setHormones(false);
      persist();
      vibrate('select');
      render({ keepScroll: true });
      showToast(isTrying() ? copy.tryingForABaby.turnedOn : copy.tryingForABaby.turnedOff);
    },
  },
};
