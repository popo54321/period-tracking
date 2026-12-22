import { html } from '../../ui/html.js';
import { copy } from '../copy.js';

const PHASES_WITH_HELP = ['premenstrual', 'menstrual'];

export const hardDaysHelp = {
  guideAfterAdvice: (phase) => (PHASES_WITH_HELP.includes(phase)
    ? html`<div class="card flat"><p class="eyebrow">${copy.hardDays.title}</p>${copy.hardDays.lines.map((line) => html`<p class="sub mt-8">${line}</p>`)}</div>`
    : []),
};
