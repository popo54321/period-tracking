# My Cycle

A private period and cycle tracker for her, focused on self-care. It's a web app you add to your Home Screen. It works offline, and everything stays on your phone.

My Cycle is the sister app of [WATCHOUT!](https://github.com/popo54321/period-tracking-for-gentlemen), the version for partners. WATCHOUT! is about watching out for her; My Cycle is about looking after yourself.

**Open the app:** https://popo54321.github.io/period-tracking/

## Install it on your phone

- **iPhone (Safari):** open the link, tap the Share button, then **Add to Home Screen**.
- **Android (Chrome):** open the link, tap the **⋮** menu, then **Install app** or **Add to Home screen**.

It then opens full screen with its own icon.

## Private by design

- Everything is stored only in your phone's browser. No account, no server, no cloud.
- It keeps its data separately from WATCHOUT!, even on the same phone.
- Optional 6-digit PIN lock, plus fingerprint or face unlock on phones that support it. It's a privacy curtain, not encryption.
- Use **Settings → Export backup** now and then. If you clear your browser data or change phones, the backup is the only way to get your history back.

## What it does

- **Today:** a ring showing your cycle day and phase, a mood outlook, what's coming up, how to move today, and your Snack radar.
- **Guide:** for each phase: what your hormones are doing (with a chart lined up to your cycle), workout ideas, food, sleep and mind tips, "Be kind to yourself" tips, and 18 categories on how you may feel. Each is labelled with how strong the evidence is.
- **Daily log:** period (with light/medium/heavy), energy, mood, symptoms, cravings, an optional pill tick and a short private note. Works for any past day.
- **Calendar:** colour-coded phases, logged and predicted periods, estimated ovulation, pill days.
- **Insights:** next 3 periods with date ranges, how confident the app is, your stats, your personal mood pattern, and your pill record.
- **Trying for a baby (Settings):** puts your best days to try on Today.
- **Pill tracker (Settings):** a daily "Took it" tick with missed days shown in Insights.
- **Pregnancy mode (Settings):** pauses predictions and late warnings. Earlier data is never changed, and any record can be deleted.

## How the predictions work

- **Next period:** the average gap between period starts, with recent cycles counting more. With little data it leans on a 28-day default.
- **Odd gaps:** long or short gaps are left out of the averages until you say what happened ("I forgot to log a period" or "My cycle really was that long").
- **Phases:** worked back from the next period, with ovulation about 14 days before it. As you log your mood, the phase timing shifts towards your real pattern.
- **Hormone chart:** a typical cycle stretched to your cycle length. Real levels vary; only a blood test shows yours.
- **Pregnancy chance:** based on published data on the chance of conception on each day around ovulation, widened to allow for an uncertain ovulation date.

**Not medical advice, not a contraception guide.**

## For developers

Plain HTML, CSS and JavaScript. There's no build step and no dependencies. Same code base as WATCHOUT!, with its own wording, colours, icon and storage key (`mycycle.v1`).

```
index.html            app shell
css/app.css           styles
js/engine.js          cycle maths: periods, predictions, phases, pattern learning
js/content.js         all phase text, hormones, workouts, self-care, moods, symptoms
js/store.js           localStorage, PIN hash, backup import/export
js/bio.js             fingerprint/face unlock (WebAuthn passkey, verified on the phone)
js/app.js             UI
sw.js                 offline cache (bump VERSION when files change)
docs/phase-guide.md   phase content with evidence levels
docs/design-spec.md   UX/UI specification (from WATCHOUT!)
tests/engine.test.js  run with: node tests/engine.test.js
```

To run it locally: `python3 -m http.server`, then open http://localhost:8000.
