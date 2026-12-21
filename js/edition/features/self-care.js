import { html } from '../../ui/html.js';
import { emoji } from '../../app/phase-view.js';
import { copy } from '../copy.js';
import { selfCare } from '../content.js';

const TOPICS = [['food', '🥗'], ['sleep', '😴'], ['mind', '🧘']];

export const selfCareTips = {
  guideAfterAdvice: (phase) => html`<div class="card flat"><p class="eyebrow">${copy.selfCare.title}</p>
    ${TOPICS.map(([topic, symbol]) => html`<div class="care-row">${emoji(symbol)}<p>${selfCare[phase][topic]}</p></div>`)}</div>`,
};
