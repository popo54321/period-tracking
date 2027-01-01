import { isAndroidApp, saveOnAndroid } from './android.js';
import { isPhone } from './device.js';

const REVOKE_LINK_AFTER_MS = 2000;

function download(file) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), REVOKE_LINK_AFTER_MS);
}

export async function shareOrDownload(file, title) {
  if (isAndroidApp()) return (await saveOnAndroid(file)) ? 'downloaded' : 'failed';
  if (isPhone() && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title });
      return 'shared';
    } catch (error) {
      if (error?.name === 'AbortError') return 'cancelled';
    }
  }
  download(file);
  return 'downloaded';
}
