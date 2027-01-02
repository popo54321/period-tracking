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
      const wasLow = draft.energy === 'low';
      draft.energy = draft.energy === level ? undefined : level;
      // Low energy also counts as a symptom, for her pattern and the doctor's summary.
      if (draft.energy === 'low') draft.symptoms = [...new Set([...draft.symptoms, 'energy'])];
      else if (wasLow) draft.symptoms = draft.symptoms.filter((id) => id !== 'energy');
    },
  },
  countsAsLogged: (entry) => Boolean(entry.energy),
  calendar: {
    hasDetail: (entry) => Boolean(entry.energy),
  },
};
