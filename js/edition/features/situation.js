import { html } from '../../ui/html.js';
import { dayAndMonth } from '../../ui/format.js';
import { vibrate } from '../../ui/device.js';
import { persist, state } from '../../app/state.js';
import { render } from '../../app/shell.js';
import { switchRow } from '../../app/settings-rows.js';
import { copy } from '../copy.js';

const HORMONAL = 'hormonal';
const NOT_HORMONAL = 'none';

export const usesHormones = ({ settings }) => settings.contraception === HORMONAL || (settings.contraception === '' && settings.pill === true);
export const cyclesVary = ({ settings }) => settings.irregular || settings.perimenopause;

export function setHormones(isOn) {
  state.data.settings.contraception = isOn ? HORMONAL : NOT_HORMONAL;
  if (isOn) state.data.settings.ttc = false;
}

function saveAndShow() {
  persist();
  vibrate('select');
  render({ keepScroll: true });
}

function toggleSetting(name) {
  state.data.settings[name] = !state.data.settings[name];
  saveAndShow();
}

const rows = () => [
  switchRow({ act: 'toggle-hormones', label: copy.situation.hormones, isOn: usesHormones(state.data) }),
  switchRow({ act: 'toggle-irregular', label: copy.situation.irregular, isOn: state.data.settings.irregular }),
  switchRow({ act: 'toggle-perimenopause', label: copy.situation.perimenopause, isOn: state.data.settings.perimenopause }),
];

const notes = () => html`<b>${copy.situation.hormones}:</b> ${copy.situation.hormonesNote}<br><b>${copy.situation.irregular}:</b> ${copy.situation.irregularNote}<br><b>${copy.situation.perimenopause}:</b> ${copy.situation.perimenopauseNote}`;

const situationStep = {
  render: ({ isLast }) => html`<div class="grow">
      <h1 class="title2">${copy.situation.askTitle}</h1>
      <p class="sub mt-4">${copy.situation.askHint}</p>
      <div class="group mt-16">${rows()}</div>
      <p class="footnote">${notes()}</p>
    </div>
    <div class="actions"><button class="btn btn-primary" type="button" data-act="${isLast ? 'finish-onboarding' : 'onboarding-next'}">${isLast ? copy.onboarding.done : copy.onboarding.next}</button></div>`,
};

const hidesFertility = () => usesHormones(state.data) || (cyclesVary(state.data) && !state.data.settings.ttc);

export const situation = {
  settings: { contraception: '', irregular: false, perimenopause: false },
  cycleOptions: (data) => ({ phasesApply: !usesHormones(data), cyclesVary: !usesHormones(data) && cyclesVary(data) }),
  onboardingSteps: () => situationStep,
  hidesPregnancyChance: hidesFertility,
  hidesFertility,
  periodRange: (prediction) => copy.situation.periodRange(dayAndMonth(prediction.earliest), dayAndMonth(prediction.latest)),
  noPrediction: () => copy.situation.noPrediction,
  guideNotices: () => (usesHormones(state.data) ? html`<div class="banner">${copy.situation.guideNotice}</div>` : ''),
  settingsSections: () => ({ title: copy.situation.title, rows: rows(), note: notes() }),
  actions: {
    'toggle-hormones': () => {
      setHormones(!usesHormones(state.data));
      saveAndShow();
    },
    'toggle-irregular': () => toggleSetting('irregular'),
    'toggle-perimenopause': () => toggleSetting('perimenopause'),
  },
};
