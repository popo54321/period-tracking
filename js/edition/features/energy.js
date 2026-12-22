import { html } from '../../ui/html.js';
import { radio } from '../../app/log-sections.js';
import { hiddenEmoji } from '../../app/phase-view.js';
import { copy } from '../copy.js';

const LEVELS = [['low', '🪫'], ['ok', '🙂'], ['high', '⚡']];
const LEVEL_NAMES = LEVELS.map(([level]) => level);

export const energySection = {
  fields: [{ key: 'energy', clean: (value) => (LEVEL_NAMES.includes(value) ? value : undefined) }],
  render: (draft) => html`<div class="section"><p class="eyebrow">${copy.log.energy.title}</p>
    <div class="seg small" role="radiogroup" aria-label="${copy.log.energy.title}">
      ${LEVELS.map(([level, symbol]) => radio('energy', level, draft.energy === level, html`${hiddenEmoji(symbol)} ${copy.log.energy.levels[level]}`))}
    </div>
  </div>`,
  choose: {
    energy(draft, level) {
      draft.energy = draft.energy === level ? undefined : level;
    },
  },
  countsAsLogged: (entry) => Boolean(entry.energy),
  calendar: {
    hasDetail: (entry) => Boolean(entry.energy),
  },
};
