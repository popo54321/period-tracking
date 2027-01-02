# My Cycle

My Cycle is a period tracker for anyone who has periods. It tells you where you are in your cycle, when your next period is likely, and how you may feel in the meantime.

You log your period and, if you like, your mood, pain, energy and cravings. After about three cycles of mood entries, it shows your own pattern: when you tend to be tired, when you're at your best, and how many days before your period things get harder. Each phase has tips on food, sleep and exercise. If something keeps happening that a doctor should hear about, such as very heavy bleeding, the app says so and makes a summary you can print or show.

It's free and has no adverts and no account. It works offline, and your log stays on your phone unless you choose to share it with your partner.

Your partner has an app too: [WATCHOUT!](https://github.com/popo54321/period-tracking-for-gentlemen), which turns the same dates into advice for them. Each app works without the other.

**Open the app:** https://popo54321.github.io/period-tracking/

## Install it on your phone

- **iPhone (Safari):** open the link, tap the Share button, then **Add to Home Screen**.
- **Android app:** [download my-cycle.apk](https://github.com/popo54321/period-tracking/releases/latest/download/my-cycle.apk) and open it. Your phone asks whether your browser may install apps. Say yes just for this. New versions then arrive by themselves.
- **Android without the download (Chrome):** open the link, tap the **⋮** menu, then **Install app** or **Add to Home screen**.

It then opens full screen with its own icon.

The Android app can't see what the browser saved. To move your log, tap **Export backup** in the browser's Settings, then **Open a backup** on the app's first screen.

## Private by design

- Your log is stored on your phone, in the browser or in the Android app. No account. Nothing leaves the phone unless you turn on sharing.
- **Share with my partner (Settings, off at first):** sends your whole log to WATCHOUT! on your partner's phone, each time you change something. You send your partner a code that works once, within an hour. The log is locked on your phone and only theirs can open it. It passes through a small Cloudflare server, which can't read it and deletes it once it arrives, or after 30 days. Your partner sees everything you log, notes and older days included, and the app says so before you turn it on. You can stop at any time; what has already arrived stays on their phone.
- The Android app goes online only to look for a newer version on GitHub, and to share your log if you turn that on. It can reach nothing else.
- Its settings are its own. If WATCHOUT! is on the same phone and browser, both show and edit one shared log.
- Use **Settings → Export backup** now and then. If you clear your browser data or change phones, the backup is the only way to get your history back.
- **One log with WATCHOUT!:** if both apps are on one Android phone, both from the same browser or both as Android apps, they show and edit the same log. Both work out the dates with the same calculation. Each app keeps its own settings, but WATCHOUT! uses your answers about hormonal contraception, irregular cycles and perimenopause so the dates match, and its screens change to fit. It never shows your notes or pain details. On iPhone, home-screen apps keep their data apart, so use a backup file there.
- **A WATCHOUT! backup** can be imported in the same place. It replaces the log and leaves your settings alone.
- A backup file is plain text and holds everything you've logged, private notes included. Think about who you send it to.

## What it does

- **Today:** a ring showing your cycle day and phase, a mood outlook, what's coming up and how to move today.
- **Guide:** for each phase: what your hormones are doing (with a chart lined up to your cycle), workout ideas, food, sleep and mind tips, "Be kind to yourself" tips, and 18 categories on how you may feel. Each is labelled with how strong the evidence is.
- **Daily log:** period (with light/medium/heavy and signs of heavy bleeding), pelvic pain and whether it stopped you doing things, energy, moods (as many as fit), symptoms, cravings, what helped, an optional pill tick and a short private note. Works for any past day.
- **Calendar:** colour-coded phases, logged and predicted periods, estimated ovulation, pill days.
- **Insights:** next 3 periods with date ranges, how confident the app is, your stats, your own mood pattern, and your pill record.
- **Worth mentioning to your doctor:** Insights points out patterns such as repeated heavy bleeding, severe period pain or bleeding after sex. A few signs, like strong pain when a period is late, say to get help today.
- **Summary for your doctor:** 3 or 6 months of cycles, bleeding, pain and symptoms to print, save or share. Private notes stay out unless you add them.
- **My situation (Settings):** hormonal contraception hides phases, ovulation and pregnancy chance. When you stop, it asks for the date and starts fresh. Irregular cycles and perimenopause show a range of dates and hide the phases.
- **Trying for a baby (Settings):** puts good days to try on Today.
- **Pill tracker (Settings):** a daily "Took it" tick with missed days shown in Insights, and a 4 or 7-day break if your pill has one.
- **Pregnancy mode (Settings):** pauses predictions and late warnings. Earlier data is never changed, and any record can be deleted. When it ends you can say what happened, or not.

## How the predictions work

- **Next period:** the average gap between period starts, with recent cycles counting a bit more and a gentle pull towards a typical cycle until there's enough logged. The range is meant to catch about 8 in 10 periods.
- **Late:** only shown once the likely range has passed. Before that, it's "due any day now".
- **Odd gaps:** long or short gaps are left out of the averages until you say what happened ("I forgot to log a period" or "My cycle really was that long").
- **Bleeds that may not be periods:** a day or two of bleeding within 3 weeks of the start of a period, or in the weeks after a pregnancy, is set aside and asked about.
- **Phases:** worked back from the next period, with ovulation about 14 days before it, a little less in short cycles. Mood logs only change when the pre-period days start. They never move ovulation.
- **Hormone chart:** a typical cycle stretched to your cycle length. Real levels vary; only a blood test shows yours.
- **Chance of pregnancy:** based on published data on the chance of conception on each day around ovulation, spread over all the days ovulation could fall on. It's hidden when dates can't support it.
- **Fresh start:** after a pregnancy or after stopping hormonal contraception, only new cycles count, and the ranges stay wide for the first 3.

The studies behind each number, where they disagree and how this version compares with the last are in [docs/science.md](docs/science.md).

**Not medical advice, not a contraception guide.**

## For developers

Plain HTML, CSS and JavaScript. There's no build step and no dependencies to install. Data is saved under the storage key `mycycle.v1`.

```
index.html          page shell
css/app.css         main styles
css/edition.css     My Cycle's colours and the styles for its own features
js/main.js          starts the app with this edition
js/core/            cycle maths and storage, with no screen code. The maths is shared with WATCHOUT!: see tests/same-calculation.test.js
js/ui/              small screen helpers: templates, sheets, dialogs, the ring
js/app/             screens, the log sheet and the app's actions
js/link/            locks the log and sends it to the partner's phone
relay/              the Cloudflare part that passes it on
js/edition/         what makes this My Cycle: wording, guide content and features
sw.js               offline copy (bump VERSION when files change)
android/            the Android app, see android/README.md
tests/              main tests, run with: npm test
edition-tests/      tests for My Cycle's own features
docs/               the science behind the numbers, the phase guide and the design spec
```

My Cycle started as a copy of WATCHOUT! but is now a separate project. Only the calculation has to match: the files listed in `tests/same-calculation.test.js` must be identical in both, and that test fails when one is changed on its own. The same goes for the Android side, checked by `tests/android.test.js`.

A feature in `js/edition/features` adds to the screens through named hooks (`todayCards`, `guideAfterAdvice`, `settingsSections` and others). Each part of the log sheet is a section listed in `js/edition/edition.js`.

To run it locally: `python3 -m http.server`, then open http://localhost:8000. The browser test in `tests/app.test.js` needs Playwright and is skipped without it.
