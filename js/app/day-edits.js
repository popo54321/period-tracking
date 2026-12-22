import { showToast } from '../ui/toast.js';
import { vibrate } from '../ui/device.js';
import { BLEED_ANSWER } from '../core/set-aside.js';
import { refresh, state, store } from './state.js';
import { render } from './shell.js';

const copyOf = (entry) => (entry ? structuredClone(entry) : null);

function countBleedOnAsPeriod(date) {
  refresh();
  const bleed = state.analysis.setAside.find(({ start, end }) => start <= date && date <= end);
  if (!bleed) return;
  state.data.bleedNotes[bleed.start] = BLEED_ANSWER.period;
  store.save(state.data);
}

export function editDay(date, change, { message, vibration = 'confirm', keepScroll = false, isSurelyPeriod = false } = {}) {
  const before = copyOf(state.data.logs[date]);
  const answersBefore = { ...state.data.bleedNotes };
  const entry = copyOf(before) ?? {};
  change(entry);
  store.writeDay(state.data, date, entry);
  if (isSurelyPeriod) countBleedOnAsPeriod(date);
  vibrate(vibration);
  render({ keepScroll });
  if (!message) return;
  showToast(message, {
    undo: () => {
      state.data.bleedNotes = answersBefore;
      restoreDay(date, before, keepScroll);
    },
  });
}

export function restoreDay(date, entry, keepScroll = false) {
  store.writeDay(state.data, date, entry ?? {});
  render({ keepScroll });
}
