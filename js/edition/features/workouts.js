import { html } from '../../ui/html.js';
import { researchLabel } from '../../app/phase-view.js';
import { copy } from '../copy.js';
import { workouts } from '../content.js';

const IDEAS_ON_TODAY = 3;

function moveToday(phase) {
  const { intensity, ideas } = workouts[phase];
  return html`<button class="card tappable bare" type="button" data-act="open-guide" data-phase="${phase}"><p class="eyebrow">${copy.workouts.today}</p>
    <p class="m-0"><b>${intensity}</b> · ${ideas.slice(0, IDEAS_ON_TODAY).join(', ')}\u00a0<span class="chev">›</span></p></button>`;
}

function workoutCard(phase) {
  const { intensity, ideas, tip, research } = workouts[phase];
  return html`<div class="card flat">
    <div class="move-head"><span class="eyebrow">${copy.workouts.title}</span><span class="level-badge">${intensity}</span>${researchLabel(research)}</div>
    <div class="ideas">${ideas.map((idea) => html`<span class="idea">${idea}</span>`)}</div>
    <p class="foot mt-8">${tip}</p></div>`;
}

export const workoutTips = {
  todayRows: (phase) => (phase ? moveToday(phase) : []),
  guideAfterAdvice: (phase) => workoutCard(phase),
};
