import { html } from '../../ui/html.js';
import { openSheet } from '../../ui/sheet.js';
import { dateField, readDateField } from '../../ui/date-field.js';
import { PREGNANCY_OUTCOMES } from '../../core/pregnancy.js';
import { today } from '../../app/state.js';
import { emoji } from '../../app/phase-view.js';
import { remember, recall } from '../../app/device-memory.js';
import { render } from '../../app/shell.js';
import { currentLink } from '../../link/sender.js';
import { copy } from '../copy.js';

const AFTER_CLOSING_MS = 50;
const HIDDEN_CARD = 'pregnancyCardHidden';

function askWhatHappened({ end, deleteRecord, startedOn }) {
  const possible = { earliest: startedOn, latest: today(), fallback: today() };
  const choose = (sheet, action) => () => {
    sheet.close();
    setTimeout(action, AFTER_CLOSING_MS);
  };
  openSheet({
    title: copy.pregnancyEnding.title,
    body: () => html`<p class="sub">${currentLink() ? copy.pregnancyEnding.hintWhenSharing : copy.pregnancyEnding.hint}</p>
      ${dateField({ label: copy.pregnancyEnding.when, value: today(), ...possible })}
      <div class="ending-choices">${PREGNANCY_OUTCOMES.map((outcome) => html`<button class="btn btn-secondary" type="button" data-outcome="${outcome}">${copy.pregnancyEnding.outcomes[outcome].label}</button>`)}
      <button class="btn-text danger center" type="button" data-mistake>${copy.pregnancy.deleteMistake}</button></div>`,
    onRender(element, sheet) {
      for (const button of element.querySelectorAll('[data-outcome]')) {
        const { outcome } = button.dataset;
        button.onclick = () => {
          const endedOn = readDateField(element, possible);
          choose(sheet, () => end(outcome, copy.pregnancyEnding.outcomes[outcome].toast, endedOn))();
        };
      }
      element.querySelector('[data-mistake]').onclick = choose(sheet, deleteRecord);
    },
  });
}

function afterCard({ outcome, end }) {
  const card = copy.pregnancyEnding.outcomes[outcome]?.card;
  if (!card || recall(HIDDEN_CARD) === end) return '';
  return html`<div class="card"><p class="headline m-0">${emoji(card.emoji)} ${card.title}</p>
    ${card.lines.map((line) => html`<p class="sub mt-8">${line}</p>`)}
    <div class="card-link-end"><button class="btn-text" type="button" data-act="hide-pregnancy-card" data-end="${end}">${copy.pregnancyEnding.hide}</button></div></div>`;
}

export const pregnancyEnding = {
  askHowPregnancyEnded: askWhatHappened,
  afterPregnancyCards: afterCard,
  actions: {
    'hide-pregnancy-card': ({ dataset: { end } }) => {
      remember(HIDDEN_CARD, end);
      render({ keepScroll: true });
    },
  },
};
