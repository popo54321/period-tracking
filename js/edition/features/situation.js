import { html } from '../../ui/html.js';
import { dayAndMonth } from '../../ui/format.js';
import { vibrate } from '../../ui/device.js';
import { openSheet } from '../../ui/sheet.js';
import { dateField, readDateField } from '../../ui/date-field.js';
import { persist, state, today } from '../../app/state.js';
import { render } from '../../app/shell.js';
import { isIsoDate } from '../../core/dates.js';
import { switchRow } from '../../app/settings-rows.js';
import { copy } from '../copy.js';

const HORMONAL = 'hormonal';
const NOT_HORMONAL = 'none';

export const usesHormones = ({ settings }) => settings.contraception === HORMONAL || (settings.contraception === '' && settings.pill === true);
export const cyclesVary = ({ settings }) => settings.irregular || settings.perimenopause;

export function turnHormonesOn() {
  Object.assign(state.data.settings, { contraception: HORMONAL, hormonesOffOn: '', ttc: false });
}

function turnHormonesOff(stoppedOn) {
  Object.assign(state.data.settings, { contraception: NOT_HORMONAL, hormonesOffOn: stoppedOn });
}

export function askWhenHormonesStopped() {
  const text = copy.situation.stopped;
  const finish = (sheet, stoppedOn) => {
    turnHormonesOff(stoppedOn);
    sheet.close();
    saveAndShow();
  };
  openSheet({
    title: text.title,
    body: () => html`<p class="sub">${text.hint}</p>${dateField({ label: text.date, value: today(), latest: today() })}
      <p class="foot mt-8">${text.fertileAtOnce}</p>`,
    footer: () => html`<button class="btn-text" type="button" data-never>${text.never}</button><button class="btn btn-primary" type="button" data-stopped>${text.save}</button>`,
    onRender(element, sheet) {
      element.querySelector('[data-never]').onclick = () => finish(sheet, '');
      element.querySelector('[data-stopped]').onclick = () => finish(sheet, readDateField(element, { latest: today(), fallback: today() }));
    },
  });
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

const notes = () => html`<b>${copy.situation.hormones}:</b> ${copy.situation.hormonesNote}<br><b>${copy.situation.irregular}:</b> ${copy.situation.irregularNote}<br><b>${copy.situation.perimenopause}:</b> ${copy.situation.perimenopauseNote}${state.data.settings.hormonesOffOn && html`<br>${copy.situation.stoppedOn(dayAndMonth(state.data.settings.hormonesOffOn))}`}`;

const situationStep = {
  render: ({ isLast }) => html`<div class="grow">
      <h1 class="title2">${copy.situation.askTitle}</h1>
      <p class="sub mt-4">${copy.situation.askHint}</p>
      <div class="group mt-16">${rows()}</div>
      <p class="footnote">${notes()}</p>
    </div>
    <div class="actions"><button class="btn btn-primary" type="button" data-act="${isLast ? 'finish-onboarding' : 'onboarding-next'}">${isLast ? copy.onboarding.done : copy.onboarding.next}</button></div>`,
};

const hidesFertility = () => !state.analysis.phasesApply || state.analysis.cyclesVary;

function guideNotice() {
  if (usesHormones(state.data)) return html`<div class="banner">${copy.situation.guideNotice}</div>`;
  return state.analysis.cyclesVary ? html`<div class="banner">${copy.varying.guideNotice}</div>` : '';
}

export const situation = {
  settingCleaners: { hormonesOffOn: (date) => (isIsoDate(date) ? date : '') },
  settings: { contraception: '', irregular: false, perimenopause: false, hormonesOffOn: '' },
  cycleOptions: (data) => ({ phasesApply: !usesHormones(data), cyclesVary: !usesHormones(data) && cyclesVary(data), perimenopause: data.settings.perimenopause }),
  onboardingSteps: () => situationStep,
  hidesPregnancyChance: hidesFertility,
  hidesFertility,
  periodRange: (prediction) => copy.situation.periodRange(dayAndMonth(prediction.earliest), dayAndMonth(prediction.latest)),
  noPrediction: () => copy.situation.noPrediction,
  guideNotices: guideNotice,
  settingsSections: () => ({ title: copy.situation.title, rows: rows(), note: notes() }),
  actions: {
    'toggle-hormones': () => {
      if (usesHormones(state.data) && state.data.onboarded) {
        askWhenHormonesStopped();
        return;
      }
      if (usesHormones(state.data)) turnHormonesOff('');
      else turnHormonesOn();
      saveAndShow();
    },
    'toggle-irregular': () => toggleSetting('irregular'),
    'toggle-perimenopause': () => toggleSetting('perimenopause'),
  },
};
