const VERSION = 'mycycle-1.4.0';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './css/edition.css',
  './js/app/actions.js',
  './js/app/app.js',
  './js/app/backup.js',
  './js/app/bleed-question.js',
  './js/app/day-edits.js',
  './js/app/device-memory.js',
  './js/app/edition.js',
  './js/app/info-sheets.js',
  './js/app/install-hint.js',
  './js/app/late-period.js',
  './js/app/log-sections.js',
  './js/app/log-sheet.js',
  './js/app/other-app.js',
  './js/app/phase-view.js',
  './js/app/pregnancy-mode.js',
  './js/app/screens/calendar.js',
  './js/app/screens/guide.js',
  './js/app/screens/insights.js',
  './js/app/screens/onboarding.js',
  './js/app/screens/settings.js',
  './js/app/screens/today.js',
  './js/app/settings-rows.js',
  './js/app/shell.js',
  './js/app/state.js',
  './js/app/theme.js',
  './js/app/update.js',
  './js/core/analysis.js',
  './js/core/assessment.js',
  './js/core/cycle-length.js',
  './js/core/cycles.js',
  './js/core/dates.js',
  './js/core/fertility.js',
  './js/core/mood-pattern.js',
  './js/core/period-status.js',
  './js/core/periods.js',
  './js/core/phases.js',
  './js/core/pregnancy.js',
  './js/core/set-aside.js',
  './js/core/shared-log.js',
  './js/core/statistics.js',
  './js/core/store.js',
  './js/edition/content.js',
  './js/edition/copy.js',
  './js/edition/edition.js',
  './js/edition/features/doctor-summary.js',
  './js/edition/features/energy.js',
  './js/edition/features/hard-days-help.js',
  './js/edition/features/health-checks.js',
  './js/edition/features/hormones.js',
  './js/edition/features/pain-and-bleeding.js',
  './js/edition/features/pill-tracker.js',
  './js/edition/features/pregnancy-ending.js',
  './js/edition/features/private-note.js',
  './js/edition/features/self-care.js',
  './js/edition/features/situation.js',
  './js/edition/features/trying-for-a-baby.js',
  './js/edition/features/what-helped.js',
  './js/edition/features/workouts.js',
  './js/edition/health/checks.js',
  './js/edition/health/pill-gaps.js',
  './js/edition/health/signs.js',
  './js/edition/health/summary.js',
  './js/main.js',
  './js/ui/date-field.js',
  './js/ui/device.js',
  './js/ui/dialog.js',
  './js/ui/files.js',
  './js/ui/fit-to-screen.js',
  './js/ui/format.js',
  './js/ui/gestures.js',
  './js/ui/html.js',
  './js/ui/icons.js',
  './js/ui/layers.js',
  './js/ui/ring.js',
  './js/ui/sheet.js',
  './js/ui/toast.js',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => name !== VERSION).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

function fetchAndRemember(request) {
  return fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' }).then((response) => {
    if (!response.ok) throw new Error(`${request.url} answered ${response.status}`);
    const saved = response.clone();
    caches.open(VERSION).then((cache) => cache.put(request, saved));
    return response;
  });
}

// Only a page may fall back to index.html. A script that gets a page instead would leave the screen blank.
async function fromCache(request) {
  const cached = await caches.match(request, { ignoreSearch: true });
  if (cached) return cached;
  return (request.mode === 'navigate' && await caches.match('./index.html')) || Response.error();
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(fetchAndRemember(request).catch(() => fromCache(request)));
});
