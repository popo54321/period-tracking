import { html } from '../../ui/html.js';
import { hiddenEmoji } from '../../app/phase-view.js';
import { state } from '../../app/state.js';
import { healthChecks as findChecks } from '../health/checks.js';
import { copy } from '../copy.js';
import { usesHormones } from './situation.js';

const checksNow = () => findChecks({ logs: state.data.logs, analysis: state.analysis, perimenopause: state.data.settings.perimenopause, usesHormones: usesHormones(state.data) });

const urgentCard = (check) => html`<div class="card warn-card"><h3>${hiddenEmoji('⚠️')}${copy.checks.urgentTitle}</h3><p>${copy.checks.items[check.kind](check)}</p></div>`;

function mentionCard(checks) {
  if (!checks.length) return '';
  return html`<div class="card health-card"><h3 class="headline">${hiddenEmoji('🩺')} ${copy.checks.title}</h3>
    <ul>${checks.map((check) => html`<li>${copy.checks.items[check.kind](check)}</li>`)}</ul>
    <p class="foot">${copy.checks.note}</p>
    <button class="btn btn-secondary btn-sm" type="button" data-act="open-doctor-summary">${copy.doctorSummary.open}</button></div>`;
}

const urgentCards = () => checksNow().filter((check) => check.isUrgent).map(urgentCard);

export const healthChecks = {
  todayCards: urgentCards,
  afterPregnancyCards: urgentCards,
  pregnancyCards: urgentCards,
  insightsAlerts: () => [...urgentCards(), mentionCard(checksNow().filter((check) => !check.isUrgent))],
};
