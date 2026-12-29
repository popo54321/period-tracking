import { html } from '../../ui/html.js';
import { count, dayAndMonth, dayMonthYear } from '../../ui/format.js';
import { openSheet } from '../../ui/sheet.js';
import { showToast } from '../../ui/toast.js';
import { shareOrDownload } from '../../ui/files.js';
import { isAndroidApp, printOnAndroid } from '../../ui/android.js';
import { addDays } from '../../core/dates.js';
import { state, today } from '../../app/state.js';
import { linkRow, switchRow } from '../../app/settings-rows.js';
import { symptomById } from '../../app/phase-view.js';
import { summarise } from '../health/summary.js';
import { usesHormones } from './situation.js';
import { copy } from '../copy.js';
import { remedies } from '../content.js';

const RANGES = { 3: 91, 6: 182, 12: 365 };
const SYMPTOMS_SHOWN = 10;
const PRINT_CLASS = 'print-page';
const FILE_STYLE = 'body{font:14px/1.45 system-ui,sans-serif;color:#111;max-width:800px;margin:24px auto;padding:0 16px}h1{font-size:22px;margin:0}h2{font-size:15px;margin:18px 0 4px}p{margin:4px 0}ul{margin:4px 0;padding-left:20px}table{border-collapse:collapse;width:100%;font-size:12px}th,td{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}.small{font-size:12px;color:#444}';

const text = copy.doctorSummary;
const listOf = (items, label) => items.map(({ id, days }) => `${label(id)} (${count(days, 'day')})`).join(', ');
const symptomLabel = (id) => symptomById(id)?.label ?? id;
const remedyLabel = (id) => remedies.find((remedy) => remedy.id === id)?.label ?? id;
const signLabel = (id) => copy.log.signs.options[id];
const painLabel = (id) => copy.log.pain.levels[id];

function situationLine() {
  const { irregular, perimenopause } = state.data.settings;
  const parts = [usesHormones(state.data) && text.situation.hormones, irregular && text.situation.irregular, perimenopause && text.situation.perimenopause].filter(Boolean);
  return parts.length > 0 && html`<p><b>${text.situation.title}:</b> ${parts.join(', ')}</p>`;
}

const rangeText = (range) => (range ? text.range(range) : text.notEnough);

function cycleDays({ cycleDays: days, gapDays, gapIsReal, isLatest }) {
  if (days) return days;
  if (gapDays) return gapIsReal ? gapDays : text.unsureGap(gapDays);
  return isLatest ? text.current : text.notCounted;
}

function signsText(summary) {
  const signs = listOf(summary.signs, signLabel);
  return summary.painSignsNearPeriod ? `${signs}. ${text.painSignsNearPeriod(count(summary.painSignsNearPeriod, 'day'))}` : signs;
}

function periodRow(row) {
  return html`<tr><td>${dayAndMonth(row.start)}</td><td>${row.periodDays ?? text.unknown}</td><td>${cycleDays(row)}</td>
    <td>${row.heavyDays || '–'}</td><td>${listOf(row.heavySigns, signLabel) || '–'}</td><td>${row.worstPain ? painLabel(row.worstPain) : '–'}</td><td>${row.limitedDays || '–'}</td></tr>`;
}

const section = (title, content) => content && html`<h2>${title}</h2><p>${content}</p>`;

function painText(summary) {
  if (!summary.pain.length) return '';
  return `${listOf(summary.pain, painLabel)}. ${text.outsidePeriods(count(summary.painOutsidePeriods, 'day'))}`;
}

function summaryPage(summary, { withNotes }) {
  return html`<h1>${text.heading}</h1>
    <p class="small">${dayMonthYear(summary.from)} – ${dayMonthYear(summary.to)} · ${text.logged(summary.daysLogged, summary.daysInRange)}</p>
    ${situationLine()}
    <p><b>${text.cycleLength}:</b> ${rangeText(summary.cycleLength)}</p>
    <p><b>${text.periodLength}:</b> ${rangeText(summary.periodLength)}</p>
    ${summary.periods.length > 0 && html`<h2>${text.periods}</h2><div class="table-scroll"><table><thead><tr>${text.columns.map((column) => html`<th scope="col">${column}</th>`)}</tr></thead><tbody>${summary.periods.map(periodRow)}</tbody></table></div>`}
    ${summary.otherBleeds.length > 0 && section(text.otherBleeds, summary.otherBleeds.map(({ start, days }) => `${dayAndMonth(start)} (${count(days, 'day')})`).join(', '))}
    ${section(text.pain, painText(summary))}
    ${summary.limitedDays > 0 && section(text.limited, count(summary.limitedDays, 'day'))}
    ${section(text.signs, signsText(summary))}
    ${summary.spottingDays > 0 && section(text.spotting, count(summary.spottingDays, 'day'))}
    ${section(text.symptoms, listOf(summary.symptoms.slice(0, SYMPTOMS_SHOWN), symptomLabel))}
    ${section(text.helped, listOf(summary.helped, remedyLabel))}
    ${withNotes && summary.notes.length > 0 && html`<h2>${text.notes}</h2><ul>${summary.notes.map(({ date, note }) => html`<li><b>${dayAndMonth(date)}:</b> ${note}</li>`)}</ul>`}
    <p class="small">${text.footer}</p>`;
}

function removePrintPage() {
  document.querySelector(`.${PRINT_CLASS}`)?.remove();
}

function printPage(content) {
  removePrintPage();
  const page = document.createElement('div');
  page.className = PRINT_CLASS;
  page.innerHTML = String(content);
  document.body.append(page);
  if (isAndroidApp()) printOnAndroid(text.heading);
  else window.print();
}

async function saveFile(content) {
  const page = html`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${text.heading}</title><style>${FILE_STYLE}</style></head><body>${content}</body></html>`;
  const file = new File([`<!DOCTYPE html>${page}`], `cycle-summary-${today()}.html`, { type: 'text/html' });
  const outcome = await shareOrDownload(file, text.heading);
  if (outcome !== 'cancelled') showToast(text[outcome]);
}

function openSummary() {
  let months = 6;
  let withNotes = false;
  const content = () => summaryPage(summarise({ logs: state.data.logs, analysis: state.analysis, from: addDays(today(), -RANGES[months]) }), { withNotes });
  openSheet({
    title: text.title,
    body: () => html`<div class="seg" role="radiogroup" aria-label="${text.period}">${Object.keys(RANGES).map((option) => html`<button type="button" role="radio" aria-checked="${Number(option) === months}" data-months="${option}">${text.months(option)}</button>`)}</div>
      <div class="group summary-options" data-notes>${switchRow({ act: 'none', label: text.includeNotes, isOn: withNotes })}</div>
      <p class="helper">${text.privacy}</p>
      <div class="summary-page">${content()}</div>`,
    footer: () => html`<button class="btn btn-secondary" type="button" data-save-summary>${text.save}</button><button class="btn btn-primary" type="button" data-print>${text.print}</button>`,
    onRender(element, sheet) {
      for (const button of element.querySelectorAll('[data-months]')) {
        button.onclick = () => {
          months = Number(button.dataset.months);
          sheet.render();
        };
      }
      element.querySelector('[data-notes] button').onclick = () => {
        withNotes = !withNotes;
        sheet.render();
      };
      element.querySelector('[data-print]').onclick = () => printPage(content());
      element.querySelector('[data-save-summary]').onclick = () => saveFile(content());
    },
    onClose: removePrintPage,
  });
}

export const doctorSummary = {
  insightsAfterHistory: () => html`<p class="eyebrow section-title">${text.sectionTitle}</p><div class="group">${linkRow({ act: 'open-doctor-summary', emoji: '🩺', label: text.title })}</div><p class="footnote">${text.about}</p>`,
  actions: { 'open-doctor-summary': openSummary },
};
