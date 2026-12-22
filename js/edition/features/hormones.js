import { html } from '../../ui/html.js';
import { openInfoSheet } from '../../ui/sheet.js';
import { PHASES, OVULATION_DAYS_BEFORE_PERIOD, phaseIsEmpty } from '../../core/phases.js';
import { STANDARD_CYCLE_LENGTH } from '../../core/analysis.js';
import { state } from '../../app/state.js';
import { copy } from '../copy.js';
import { hormones } from '../content.js';

const TYPICAL_LEVELS = {
  oestrogen: [[1, 0.15], [5, 0.18], [9, 0.38], [12, 0.75], [13, 1], [15, 0.45], [17, 0.4], [21, 0.62], [25, 0.4], [28, 0.18]],
  progesterone: [[1, 0.06], [13, 0.06], [15, 0.15], [18, 0.55], [21, 0.92], [23, 0.85], [26, 0.35], [28, 0.08]],
  lh: [[1, 0.12], [11, 0.14], [12.5, 0.3], [14, 1], [15.5, 0.25], [17, 0.12], [28, 0.1]],
  fsh: [[1, 0.38], [3, 0.46], [7, 0.32], [11, 0.26], [14, 0.62], [15.5, 0.24], [24, 0.16], [28, 0.32]],
};
const COLOUR_PHASE = { oestrogen: 'menstrual', progesterone: 'luteal', lh: 'ovulation', fsh: 'follicular' };
const BOLD_LINES = ['oestrogen', 'progesterone'];
const DASHED_LINE = 'fsh';
const LEVEL_SYMBOLS = { low: '▽', rising: '↗', high: '●', peak: '▲', falling: '↘' };

const TYPICAL_OVULATION_DAY = STANDARD_CYCLE_LENGTH - OVULATION_DAYS_BEFORE_PERIOD;
const WIDTH = 320;
const HEIGHT = 120;
const BAND_GAP = 14;
const PLOT_BOTTOM = HEIGHT - BAND_GAP;
const POINTS_PER_LINE = 80;

function levelOn(points, day) {
  const next = points.findIndex(([pointDay]) => day <= pointDay);
  if (next === -1) return points.at(-1)[1];
  if (next === 0) return points[0][1];
  const [fromDay, fromLevel] = points[next - 1];
  const [toDay, toLevel] = points[next];
  return fromLevel + ((toLevel - fromLevel) * (day - fromDay)) / (toDay - fromDay);
}

function chartGeometry() {
  const { current, layout } = state.analysis;
  const cycleLength = current?.length ?? STANDARD_CYCLE_LENGTH;
  const { ovulationDay } = layout;
  const typicalDay = (day) => (day <= ovulationDay
    ? 1 + ((day - 1) * (TYPICAL_OVULATION_DAY - 1)) / Math.max(1, ovulationDay - 1)
    : TYPICAL_OVULATION_DAY + ((day - ovulationDay) * (STANDARD_CYCLE_LENGTH - TYPICAL_OVULATION_DAY)) / Math.max(1, cycleLength - ovulationDay));
  const x = (day) => ((day - 1) / (cycleLength - 1)) * WIDTH;
  return { cycleLength, layout, typicalDay, x };
}

function phaseBands({ layout, x }, shownPhase) {
  return PHASES.filter((phase) => !phaseIsEmpty(layout, phase)).map((phase) => {
    const [first, last] = layout.phases[phase];
    const left = x(first - 0.5).toFixed(1);
    const width = x(last + 0.5) - x(first - 0.5);
    const isShown = phase === shownPhase;
    return html`<rect x="${left}" y="0" width="${width.toFixed(1)}" height="${PLOT_BOTTOM}" fill="var(--phase-${phase}-tint)" opacity="${isShown ? 1 : 0.35}"/>
      <rect x="${left}" y="${PLOT_BOTTOM + 4}" width="${(width - 2).toFixed(1)}" height="6" rx="3" fill="var(--phase-${phase})" opacity="${isShown ? 1 : 0.45}"/>`;
  });
}

function hormoneLines({ cycleLength, typicalDay, x }) {
  return Object.entries(TYPICAL_LEVELS).map(([hormone, points]) => {
    const path = Array.from({ length: POINTS_PER_LINE + 1 }, (_, index) => {
      const day = 1 + ((cycleLength - 1) * index) / POINTS_PER_LINE;
      const y = PLOT_BOTTOM - 6 - levelOn(points, typicalDay(day)) * (PLOT_BOTTOM - 14);
      return `${index ? 'L' : 'M'}${x(day).toFixed(1)},${y.toFixed(1)}`;
    }).join('');
    return html`<path d="${path}" fill="none" stroke="var(--phase-${COLOUR_PHASE[hormone]})" stroke-width="${BOLD_LINES.includes(hormone) ? 2.6 : 1.8}" stroke-linejoin="round"${hormone === DASHED_LINE ? html` stroke-dasharray="4 3"` : ''}/>`;
  });
}

function todayLine({ cycleLength, x }) {
  const { current } = state.analysis;
  if (!current || current.daysLate) return '';
  const left = x(Math.min(cycleLength, current.day)).toFixed(1);
  return html`<line x1="${left}" y1="0" x2="${left}" y2="${PLOT_BOTTOM}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="2 3"/><circle cx="${left}" cy="3" r="3" fill="var(--ink)"/>`;
}

function chart(phase) {
  const geometry = chartGeometry();
  return html`<svg class="hormone-chart" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="none" aria-hidden="true">${phaseBands(geometry, phase)}${hormoneLines(geometry)}${todayLine(geometry)}</svg>`;
}

function hormoneRow(hormone, level) {
  const colourPhase = COLOUR_PHASE[hormone.id];
  const key = colourPhase
    ? html`<i class="hormone-key${hormone.id === DASHED_LINE ? ' dashed' : ''}" data-phase="${colourPhase}"></i>`
    : html`<i class="hormone-key unplotted"></i>`;
  return html`<div class="hormone-row"><span class="hormone-name">${key}${hormone.name}</span>
    <span class="hormone-level" data-level="${level}">${LEVEL_SYMBOLS[level]} ${copy.hormones.levels[level]}</span></div>`;
}

function hormoneCard(phase) {
  const { current } = state.analysis;
  const { levels, summary } = hormones.byPhase[phase];
  const showsToday = Boolean(current) && !current.daysLate;
  return html`<div class="card"><p class="eyebrow">${copy.hormones.title}</p>
    ${chart(phase)}
    <p class="foot hormone-note">${copy.hormones.typicalCycle}${showsToday && ` ${copy.hormones.todayLine}`} ${copy.hormones.everyoneDiffers}</p>
    <p class="hormone-summary">${summary}</p>
    ${hormones.list.map((hormone) => hormoneRow(hormone, levels[hormone.id]))}
    <button class="btn-text hormone-help" type="button" data-act="explain-hormones">${copy.hormones.whatEachDoes}</button></div>`;
}

export const hormoneGuide = {
  guideBeforeAdvice: (phase) => (state.analysis.phasesApply ? hormoneCard(phase) : ''),
  actions: {
    'explain-hormones': () => openInfoSheet(copy.hormones.title, html`${hormones.list.map((hormone) => html`<p><b>${hormone.name}</b>: ${hormone.role}</p>`)}<p>${copy.hormones.chartNote}</p>`),
  },
};
