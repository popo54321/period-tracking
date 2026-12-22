import { count, dayMonthYear } from '../ui/format.js';
import { confirmAction } from '../ui/dialog.js';
import { showToast } from '../ui/toast.js';
import { shareOrDownload } from '../ui/files.js';
import { analyse } from '../core/analysis.js';
import { copy, edition } from './edition.js';
import { state, store, today, replaceData } from './state.js';
import { render } from './shell.js';
import { applyTheme } from './theme.js';

const JSON_TYPE = 'application/json';

export async function exportBackup() {
  const file = new File([store.exportBackup(state.data)], `${edition.id}-backup-${today()}.json`, { type: JSON_TYPE });
  const outcome = await shareOrDownload(file, copy.backup.shareTitle);
  if (outcome !== 'cancelled') showToast(copy.backup[outcome]);
}

function confirmRestore(backup) {
  const periods = analyse(backup, today()).periods.length;
  const lastEntry = Object.keys(backup.logs).sort().at(-1);
  confirmAction({
    title: copy.backup.replaceTitle,
    message: copy.backup.replaceMessage(count(periods, 'period'), lastEntry ? dayMonthYear(lastEntry) : copy.backup.none),
    confirmLabel: copy.backup.replace,
    onConfirm: () => {
      replaceData(store.restoreBackup(state.data, backup));
      applyTheme();
      render();
      showToast(copy.backup.restored);
    },
  });
}

export async function importBackup(file) {
  try {
    confirmRestore(store.readBackup(await file.text()));
  } catch {
    showToast(copy.backup.notABackup);
  }
}

export function watchBackupPicker(input) {
  input.onchange = () => {
    if (input.files[0]) importBackup(input.files[0]);
    input.value = '';
  };
}

export const backupActions = {
  'export-backup': () => exportBackup(),
  'import-backup': () => document.getElementById('import-file').click(),
};
