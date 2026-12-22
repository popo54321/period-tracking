import { html } from '../../ui/html.js';
import { openInfoSheet } from '../../ui/sheet.js';
import { PHASES, daysAfterOvulation, phaseIsEmpty } from '../../core/phases.js';
import { STANDARD_CYCLE_LENGTH } from '../../core/analysis.js';
import { state } from '../../app/state.js';
import { copy } from '../copy.js';
import { hormones } from '../content.js';

const TYPICAL_LEVELS = {
  oestrogen: [[1, 0.15], [6, 0.18], [8, 0.27], [9.5, 0.4], [10.5, 0.53], [11.5, 0.7], [12.5, 1], [13.5, 0.7], [14.5, 0.34], [15.5, 0.29], [17.5, 0.43], [20.5, 0.58], [23.5, 0.52], [25, 0.34], [26.5, 0.18], [28, 0.15]],
  progesterone: [[1, 0.03], [12.5, 0.02], [13.5, 0.06], [14.5, 0.12], [15.5, 0.3], [17.5, 0.72], [20.5, 0.98], [23.5, 0.75], [25, 0.32], [26.5, 0.12], [28, 0.05]],
  lh: [[1, 0.1], [10.5, 0.13], [11.5, 0.18], [12.5, 0.3], [13.5, 1], [14.5, 0.36], [15.5, 0.19], [18, 0.12], [28, 0.08]],
  fsh: [[1, 0.3], [3, 0.33], [6, 0.32], [8, 0.26], [10.5, 0.21], [12.5, 0.25], [13.5, 0.62], [14.5, 0.39], [15.5, 0.25], [18, 0.19], [21, 0.14], [24.5, 0.12], [26.5, 0.18], [28, 0.25]],
};
const COLOUR_PHASE = { oestrogen: 'menstrual', progesterone: 'luteal', lh: 'ovulation', fsh: 'follicular' };
const BOLD_LINES = ['oestrogen', 'progesterone'];
const DASHED_LINE = 'fsh';
const LEVEL_SYMBOLS = { low: '▽', rising: '↗', high: '●', peak: '▲', falling: '↘', steady: '→' };

const TYPICAL_OVULATION_DAY = STANDARD_CYCLE_LENGTH - daysAfterOvulation(STANDARD_CYCLE_LENGTH);
const DAYS_OF_RUN_UP = 6;
const WIDTH = 320;
const HEIGHT = 120;
const BAND_GAP = 14;
const PLOT_BOTTOM = HEIGHT - BAND_GAP;
const POINTS_PER_LINE = 160;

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
  const runUp = Math.min(DAYS_OF_RUN_UP, Math.floor((ovulationDay - 1) / 2));
  const runUpStart = ovulationDay - runUp;
  const beforeOvulation = (day) => (day >= runUpStart
    ? TYPICAL_OVULATION_DAY - (ovulationDay - day)
    : 1 + ((day - 1) * (TYPICAL_OVULATION_DAY - runUp - 1)) / Math.max(1, runUpStart - 1));
  const typicalDay = (day) => (day <= ovulationDay
    ? beforeOvulation(day)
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
  if (!current?.phase || current.daysPast >= 0) return '';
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
  const showsToday = Boolean(current?.phase) && current.daysPast < 0;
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
