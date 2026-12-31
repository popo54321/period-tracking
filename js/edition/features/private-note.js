import { html } from '../../ui/html.js';
import { currentLink } from '../../link/sender.js';
import { copy } from '../copy.js';

const LONGEST_NOTE = 280;

function cleanNote(value) {
  const note = typeof value === 'string' ? value.slice(0, LONGEST_NOTE) : '';
  return note.trim() ? note : undefined;
}

export const noteSection = {
  fields: [{ key: 'note', clean: cleanNote }],
  render: (draft) => html`<div class="section"><p class="eyebrow">${copy.log.note.title}</p>
    <textarea class="note-box" data-log-text="note" maxlength="${LONGEST_NOTE}" rows="2" placeholder="${copy.log.note.placeholder}" aria-label="${copy.log.note.title}">${draft.note ?? ''}</textarea>
    <p class="helper">${currentLink() ? copy.log.note.helperWhenSharing : copy.log.note.helper}</p>
  </div>`,
  type: {
    note(draft, text) {
      draft.note = text;
    },
  },
  calendar: {
    describe: (entry) => (entry.note ? copy.calendar.hasNote : ''),
    hasDetail: (entry) => Boolean(entry.note),
  },
};
