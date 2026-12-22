import { html } from '../../ui/html.js';
import { chip, radio, toggleIn } from '../../app/log-sections.js';
import { isBleeding } from '../../core/periods.js';
import { HEAVY_SIGNS, OTHER_SIGNS, PAIN_LEVELS, hasAnySign, needsCheckInPregnancy, signsOn } from '../health/signs.js';
import { copy } from '../copy.js';

const ALL_SIGNS = [...HEAVY_SIGNS, ...OTHER_SIGNS];
const SYMBOLS = { soaked: '🩸', double: '🧷', clots: '🔴', leaked: '👖', sexPain: '🛏️', weePain: '🚽', pooPain: '🧻', sexBleed: '🩸' };

function cleanSigns(value) {
  const signs = Array.isArray(value) ? ALL_SIGNS.filter((sign) => value.includes(sign)) : [];
  return signs.length ? signs : undefined;
}

const signChips = (draft, signs) => html`<div class="chips">${signs.map((id) => chip('sign', { id, emoji: SYMBOLS[id], label: copy.log.signs.options[id] }, signsOn(draft).includes(id)))}</div>`;

const isInPregnancy = (date, { pregnancy }) => pregnancy?.isActive && date >= pregnancy.start;

const chooseSign = {
  sign(draft, id) {
    draft.signs = cleanSigns(toggleIn(signsOn(draft), id));
  },
};

export const heavySignsSection = {
  render: (draft, { date, analysis }) => html`${isInPregnancy(date, analysis) && needsCheckInPregnancy(draft) && html`<div class="section check-now" role="status">${copy.checks.items.pregnancy()}</div>`}
    ${(isBleeding(draft.flow) || hasAnySign(draft, HEAVY_SIGNS)) && html`<div class="section"><p class="eyebrow">${copy.log.signs.heavyTitle}</p>${signChips(draft, HEAVY_SIGNS)}</div>`}`,
};

export const painSection = {
  fields: [
    { key: 'pain', clean: (value) => (PAIN_LEVELS.includes(value) ? value : undefined) },
    { key: 'limited', clean: (value) => (value === true ? true : undefined) },
    { key: 'signs', clean: cleanSigns },
  ],
  render: (draft) => html`<div class="section"><p class="eyebrow">${copy.log.pain.title}</p>
      <div class="seg small" role="radiogroup" aria-label="${copy.log.pain.title}">${PAIN_LEVELS.map((level) => radio('pain', level, draft.pain === level, copy.log.pain.levels[level]))}</div>
      ${(draft.pain || draft.limited || isBleeding(draft.flow)) && html`<div class="chips follow-up">${chip('limited', { id: 'yes', emoji: '🛑', label: copy.log.pain.limited }, draft.limited === true)}</div>`}
    </div>
    <div class="section"><p class="eyebrow">${copy.log.signs.otherTitle}</p>${signChips(draft, OTHER_SIGNS)}</div>`,
  choose: {
    ...chooseSign,
    pain(draft, level) {
      draft.pain = draft.pain === level ? undefined : level;
    },
    limited(draft) {
      draft.limited = draft.limited ? undefined : true;
    },
  },
  countsAsLogged: (entry) => Boolean(entry.pain || entry.limited || entry.signs),
  calendar: {
    describe: (entry) => (entry.pain ? copy.log.pain.described(copy.log.pain.levels[entry.pain].toLowerCase()) : ''),
    hasDetail: (entry) => Boolean(entry.pain || entry.limited || entry.signs),
  },
};
