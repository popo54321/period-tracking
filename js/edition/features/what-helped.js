import { html } from '../../ui/html.js';
import { count } from '../../ui/format.js';
import { state } from '../../app/state.js';
import { chip, toggleIn } from '../../app/log-sections.js';
import { hiddenEmoji } from '../../app/phase-view.js';
import { copy } from '../copy.js';
import { remedies } from '../content.js';

const DAYS_BEFORE_SHOWING = 3;
const SHOWN = 4;

const helpedOn = (entry) => entry.helped ?? [];

function cleanHelped(value) {
  const helped = Array.isArray(value) ? remedies.map((remedy) => remedy.id).filter((id) => value.includes(id)) : [];
  return helped.length ? helped : undefined;
}

export const whatHelpedSection = {
  fields: [{ key: 'helped', clean: cleanHelped, annotatesOnly: true }],
  render: (draft) => (draft.pain || draft.symptoms.length > 0 || helpedOn(draft).length > 0) && html`<div class="section"><p class="eyebrow">${copy.whatHelped.question}</p>
    <div class="chips">${remedies.map((remedy) => chip('helped', remedy, helpedOn(draft).includes(remedy.id)))}</div></div>`,
  choose: {
    helped(draft, id) {
      draft.helped = cleanHelped(toggleIn(helpedOn(draft), id));
    },
  },
};

function helpedCard() {
  const days = Object.values(state.data.logs).filter((entry) => helpedOn(entry).length);
  if (days.length < DAYS_BEFORE_SHOWING) return '';
  const ranked = remedies
    .map((remedy) => ({ ...remedy, days: days.filter((entry) => entry.helped.includes(remedy.id)).length }))
    .filter((remedy) => remedy.days)
    .sort((a, b) => b.days - a.days)
    .slice(0, SHOWN);
  return html`<div class="card"><p class="eyebrow">${copy.whatHelped.title}</p>
    ${ranked.map((remedy) => html`<div class="list-row"><span>${hiddenEmoji(remedy.emoji)} ${remedy.label}</span><span class="r">${count(remedy.days, 'day')}</span></div>`)}
    <p class="foot mt-8">${copy.whatHelped.note(count(days.length, 'day'))}</p></div>`;
}

export const whatHelped = { insightsCards: helpedCard };
