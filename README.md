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
- Use **Settings → Export backup** now and then. If you clear your browser data or change phones, the backup is the only way to get your history back.

## What it does

- **Today:** a ring showing your cycle day and phase, a mood outlook, what's coming up and how to move today.
- **Guide:** for each phase: what your hormones are doing (with a chart lined up to your cycle), workout ideas, food, sleep and mind tips, "Be kind to yourself" tips, and 18 categories on how you may feel. Each is labelled with how strong the evidence is.
- **Daily log:** period (with light/medium/heavy and signs of heavy bleeding), pelvic pain and whether it stopped you doing things, energy, mood, symptoms, cravings, what helped, an optional pill tick and a short private note. Works for any past day.
- **Calendar:** colour-coded phases, logged and predicted periods, estimated ovulation, pill days.
- **Insights:** next 3 periods with date ranges, how confident the app is, your stats, your personal mood pattern, and your pill record.
- **Worth mentioning to your doctor:** Insights points out patterns such as repeated heavy bleeding, severe period pain or bleeding after sex. It never names a condition.
- **Summary for your doctor:** 3 or 6 months of cycles, bleeding, pain and symptoms to print, save or share. Private notes stay out unless you add them.
- **My situation (Settings):** hormonal contraception hides phases, ovulation and pregnancy chance; irregular cycles and perimenopause show a range of dates instead of one day.
- **Trying for a baby (Settings):** puts your best days to try on Today.
- **Pill tracker (Settings):** a daily "Took it" tick with missed days shown in Insights, and break days if your pill has them.
- **Pregnancy mode (Settings):** pauses predictions and late warnings. Earlier data is never changed, and any record can be deleted. When it ends you can say what happened, or not.

## How the predictions work

- **Next period:** the average gap between period starts, with recent cycles counting more. With little data it leans on a 28-day default.
- **Odd gaps:** long or short gaps are left out of the averages until you say what happened ("I forgot to log a period" or "My cycle really was that long").
- **Phases:** worked back from the next period, with ovulation about 14 days before it. As you log your mood, the phase timing shifts towards your real pattern.
- **Hormone chart:** a typical cycle stretched to your cycle length. Real levels vary; only a blood test shows yours.
- **Pregnancy chance:** based on published data on the chance of conception on each day around ovulation, widened to allow for an uncertain ovulation date.

**Not medical advice, not a contraception guide.**

## For developers

Plain HTML, CSS and JavaScript. There's no build step and no dependencies to install. Same code as WATCHOUT!, with its own wording, colours, icon, features and storage key (`mycycle.v1`).

```
index.html          page shell
css/app.css         shared styles
css/edition.css     My Cycle's colours and the styles for its own features
js/main.js          starts the app with this edition
js/core/            cycle maths and storage, with no screen code
js/ui/              small screen helpers: templates, sheets, dialogs, the ring
js/app/             screens, the log sheet and the app's actions
js/edition/         what makes this My Cycle: wording, guide content and features
sw.js               offline copy (bump VERSION when files change)
tests/              shared tests, run with: npm test
edition-tests/      tests for My Cycle's own features
tools/              compare-shared-code.mjs checks the shared files match WATCHOUT!'s
docs/               phase guide and design spec (from WATCHOUT!)
```

`css/app.css`, `js/main.js`, `js/core`, `js/ui`, `js/app`, `tests` and `tools` must stay identical in both repos. Each app differs only in `edition-tests`, `index.html`, the manifest, `sw.js`, `css/edition.css`, `js/edition`, its icons and its docs. After changing a shared file, copy it to the other repo and run `node tools/compare-shared-code.mjs ../period-tracking-for-gentlemen`.

A feature in `js/edition/features` adds to the screens through named hooks (`todayCards`, `guideAfterAdvice`, `settingsSections` and others). Each part of the log sheet is a section listed in `js/edition/edition.js`.

To run it locally: `python3 -m http.server`, then open http://localhost:8000. The browser test in `tests/app.test.js` needs Playwright and is skipped without it.
