import { html } from './html.js';

export const dateField = ({ label, value, earliest = null, latest }) =>
  html`<label class="date-field"><span>${label}</span><input type="date" value="${value}" max="${latest}"${earliest && html` min="${earliest}"`} data-date-field></label>`;

export function readDateField(element, { earliest = '', latest, fallback }) {
  const { value } = element.querySelector('[data-date-field]');
  return value && value >= earliest && value <= latest ? value : fallback;
}
