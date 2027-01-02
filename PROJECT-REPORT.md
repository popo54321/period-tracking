# Project report: My Cycle

What was asked, decided, added, changed, removed and kept in this project, from the first day. **Update it in every pull request or push** (the rule is in `CLAUDE.md`). To catch up, read as far as "Complete log"; the log is for looking things up.

## What this project is

My Cycle is a private cycle tracker for the person using it, focused on self-care. It shows the cycle day and phase, predicts dates as ranges, keeps a daily log, and can prepare a summary for a doctor. It works offline as a web app on a phone. Logs stay in the phone's browser unless she shares them with her partner's WATCHOUT!. It isn't medical advice or contraception.

- **Live at:** https://popo54321.github.io/period-tracking/
- **Built with** plain HTML, CSS and JavaScript, with no build step. `README.md` explains the features, and `docs/science.md` gives the sources behind the numbers.
- **Sister app:** WATCHOUT! (`period-tracking-for-gentlemen`), written for partners.

*How to read this report: it was put together afterwards from commits, pull requests and project files. Most instructions were given in chats that aren't stored here, so a decision is marked "owner" only where the project says so.*

## Where it stands now

As of 2 January 2027:

- **Version:** 1.17.0, with an Android app that installs its own updates and can also link to her partner's phone.
- **Unmerged work:** none. All pull requests were merged. Old branches remain, but their work is in `main`.
- **Tests:** 182 passed, including browser tests.
- **Known limits:**
  - No doctor has reviewed the app (`docs/science.md`).
  - Printing and sharing were not tried on a real iPhone (PR #1).
  - `docs/design-spec.md` is the first WATCHOUT! design and no longer matches the app.
  - On iPhone the two sister apps can't share a log, so they are linked with a code, or a backup file is used (README).

## Latest changes

Newest first. Every pull request or push adds an entry here, with what was asked, added, changed, removed and kept, the decisions and their reasons, and what was and wasn't checked.

### 2027-01-02: The pattern shows right away (1.17.0)

- **Asked for (Po):** "Instead of waiting and waiting. How about we show it right away but say it won't be accurate now and the number keep adjusting to be more and more accurate as data came in? Then user will get to see the feature right away".
- **Changed:** the pattern on Insights no longer waits for 3 cycles. Every phase shows its top mood from the first mood logged, with the share and the number of logs. Under it: "An early guess from 3 days in 1 cycle. It gets more accurate as you log.", with a bar that is full at 10 days over 3 cycles. After that it says what it is based on. The guide's pattern card shows early too, marked "early guess".
- **Changed:** Phase timing gives its number at once (about 6 days before the period) and says it is the usual timing for now. The empty bar is gone.
- **Kept:** the calculation of the dates. The pre-period days still move only after 2 cycles with clearly harder days, because one cycle shows too little (`docs/science.md`). The mood line on Today still waits for enough logs.
- **Decision, the AI's:** with no mood logged, the rows say "No logs yet". Showing invented moods as your pattern would be untrue.
- **Shared file:** `js/core/mood-pattern.js` also gives the number of logs. It is the same in both apps.
- **Checked:** all tests, 2 of them new, and pictures in light and dark at 320 and 390 px. **Not checked:** a real phone.

### 2027-01-02: Easier phase names, and updates that Samsung doesn't block (1.16.0)

- **Asked for (Po):** "Is there easier name for each phase?" He chose his own wording: "Use mine version of text". Also: updates are blocked each time by "Samsung Auto Blocker", "go look at how Tally and Money Tracker and Holy Moo bypass this", and "when loading you should show loading percentage".
- **Changed:** the phases are now Period, Pre-ovulation, Ovulation and Post-ovulation. "Pre-period" is now "Before period". "Checking for updates" stays on the screen until there is an answer. The phase tabs in the guide are a little narrower, because the longer names pushed the last one off the screen.
- **Found:** Tally and Money Tracker don't get past Auto Blocker either. They update only the app's own files, and rarely touch the Android part. This app works the same way, but the last versions each changed the Android part.
- **Added:** a download percentage in the Android part. When the whole app does have to be replaced, the message says what to do about Auto Blocker on a Samsung phone.
- **Decision, made by the AI:** this version does not ask phones to replace the whole app, so Auto Blocker has nothing to stop. The price is that the percentage only shows on phones that install the app from the download page, until the whole app next has to be replaced. The downloads that arrive by themselves are about 0.2 MB. A rule in `CLAUDE.md` keeps later versions the same way.
- **Checked:** all tests, and the new names in a browser at 320 and 390 px. The phone tests run on the pull request. **Not checked:** a real Samsung phone.

### 2027-01-02: Reminders, a PIN and fingerprint lock (1.15.0)

- **Asked for (Po):** "Cam a reminder just work as push notifications? Skip logging sex. Add finger and pin. And that's it and add in the product description we made", after a comparison of My Cycle with paid trackers.
- **Added:** reminders in the Android app, off at first. One comes 2 days before her period is likely and again if it looks late, both at 09:00. The other comes daily for the pill, at a time she chooses. A 6-digit PIN lock with fingerprint or face unlock, off at first, taken over from WATCHOUT!. The product description Po approved opens the README.
- **Changed:** the Android app needs replacing for this. Version 1.13.0 and later do that themselves.
- **Removed:** the README's old opening. What it said about WATCHOUT! is still under "For developers".
- **Left out (Po):** logging sex, bringing in data from other apps, and the rest of the comparison.
- **Decisions, made by the AI:** the phone makes the reminders itself, so nothing is sent anywhere. A browser and an iPhone would need a server that sends them, so the switches only show in the Android app. "Late" comes on the day the app itself starts to say it. No period reminders in pregnancy mode, and the texts never mention pregnancy. The pill reminder skips a ticked day, and skips the break once a break shows in her ticks; until then it says "unless you're on your break". On a phone that hides private notifications while locked, only the app's name shows. The PIN stays out of backups and is never sent to her partner, and the WATCHOUT! Android app on the same phone doesn't get it.
- **Checked:** all tests, including new ones for the plan of reminders, the switches, the lock and what leaves the phone, and the new screens in a browser at phone size. The phone tests try a real notification and the phone's own lock on the pull request. **Not checked:** a real phone, a real fingerprint, and a reminder after a restart.

### 2027-01-02: The log asks each thing once (1.14.0)

- **Asked for (Po):** check both apps again, judged by how people use them by themselves, then "Yes" to all four fixes.
- **Changed:** cycle history says "5-day period" instead of "5d".
- **Removed:** "Anxious" and "Low energy" from Symptoms, because Mood and Energy already ask about them.
- **Kept:** older days that have them ticked still show them. Choosing low energy still counts as a symptom, in her pattern and in the doctor's summary.
- **Decisions, made by the AI:** "Anxious" chosen as a mood stays out of the doctor's summary, because that page promises that moods aren't included.
- **Checked:** all 173 tests, including new ones for these changes, and the new screens in a browser at phone size. The phone tests run on the pull request. **Not checked:** a real phone.

### 2027-01-02: The Android app installs its own updates (1.13.0)

- **Asked for (Po):** "I want next version from now to auto update without needing to go into github link". Then, after a list of other suggestions: "don't change anything except cut the in the mood button out then add auto update".
- **Added:** when a new version needs the whole Android app replaced, the app now downloads it and installs it over itself. Other versions already arrived without a download, and still do. The first time, Po taps Install and allows it once. After that it normally goes in while the app is out of sight with nothing open. If that fails, the app offers the download page, as before.
- **Removed:** nothing. The button Po asked to cut was only in WATCHOUT!.
- **Changed:** the newest copy of Po's rules is in `CLAUDE.md`, with his rule to judge a design by how people will use it by themselves.
- **Kept:** every other screen and text. The other suggestions from the check of both apps were turned down.
- **Decisions, made by the AI:** the app never installs while a sheet is open, or while the person is choosing a file or sending something, because installing closes the app. Android asks about the permission only when there is such an update.
- **Known limit:** version 1.12.0 can't do this yet, so 1.13.0 needs one last download by hand. Android 10 and 11 ask for a tap each time, and other phones may too.
- **Checked and not checked:** see pull request #11.

### 2027-01-01: An Android app (1.12.0)

- **Asked for (Po):** "On both version of my period tracking app can you make android APK for me? Full authorisation to finish the job." Then, after linking two phones was added to the web apps: "I updated the software can you check again".
- **Added:** the Android app in `android/`, released from GitHub as `my-cycle.apk`. It updates itself. A download link in the "Add to Home Screen" steps and in the README. "Open a backup" on the Android app's first screen, to bring a log over from the browser. Tests on an emulated phone for every pull request.
- **Added for linking two phones:** the Android app lets its page reach the Cloudflare part, and nothing else on the internet. The code goes out through Android's own share menu. What the link remembers is kept in the app's own files, like the log.
- **Changed:** nothing in how the web app works. In the Android app, saving goes to the app's own files at once, and backups go to Downloads.
- **Removed:** nothing. The Android app has no "Add to Home Screen" row, because it is already installed.
- **Kept:** one log with WATCHOUT! on the same phone. Android keeps apps apart, so each app holds a copy and passes changes on. That works only when both are signed with the same key.
- **Decisions, made by the AI:** Tally's way of building and updating, because this app has no build step either. The build number comes from the version, because Tally once shipped without raising it. No cloud backup and no permission questions, because the log holds health details. Inside the Android app the page uses the web app's own address, because the Cloudflare part only answers that address; the files still come from the app.
- **Known limit:** a link between two phones doesn't move from the browser to the Android app. Link again with a new code after moving.
- **Checked and not checked:** see pull request #7.

### 2026-12-31: Her partner sees everything (1.11.0)

- **Asked for (Po):** "Update watchout. Just let us able to see every data from period tracker".
- **Added:** a box at the top of the sharing screen: "Your partner will see everything you log". The note under the share button says it too.
- **Changed:** the sharing screen lists everything her partner sees, older notes included. The note box and the question about how a pregnancy ended say that her partner can read them. The log is sent again each time My Cycle opens, so an updated WATCHOUT! gets the details it didn't show before.
- **Removed:** nothing.
- **Decision (Po):** no question and no card on Today for phones already linked, because there are no real users yet. The sharing screen says it instead.
- **Correction:** the last entry and her screen said her answer about how a pregnancy ended was dropped on arrival. It was kept on his phone, unseen, because the dates are worked out from it.
- **Checked:** all tests in both apps, and both apps together in a real browser at phone size through the live relay: every detail showing, adding to her day, her choices staying, a day with only a note, stopping and unlinking. A link made with the older versions (1.10.0 and 1.9.0) kept working after both updated, with no new code.
- **Not checked:** two real phones, an iPhone, and dark mode on the new screens.

### 2026-12-31: Link the two phones (1.10.0)

- **Asked for (Po):** My Cycle sends and WATCHOUT! only receives. Cloudflare passes the log on and doesn't keep it. A day she logs arrives as "She told me" without asking her, and he can still log his own guesses. Later the same day: he can't override a day she logged, so WATCHOUT! has "my guess, she told me, she told me(locked)".
- **Added:** "Share with my partner" in My Cycle and "Link to her phone" in WATCHOUT!, joined by a one-time code; locked days; the Cloudflare part, in `relay/` in the My Cycle repository.
- **Changed:** wording that said nothing ever leaves the phone. It is now true with sharing on or off.
- **Removed:** nothing. The shared log on one phone and backup files still work as before.
- **Decisions (Po):** her whole log is sent each time, because both apps use the same data and only show it differently. Cloudflare holds the newest one until WATCHOUT! collects it, then deletes it.
- **Decisions (the AI):** an uncollected log is deleted after 30 days, and sent again when she next opens My Cycle. WATCHOUT! drops her private notes, pain details and pill record on arrival, as it already did with her backup file, and her screen says so. Any period he logged within 10 days of one of hers gives way, so one period can't count twice. When he unlinks, he chooses to keep her days or go back to his own log.
- **Checked:** both apps together in a real browser at phone size against a local copy of the Cloudflare part: linking, a used code, a locked day, his guess coming back, being offline, stopping, unlinking and linking again. All tests passed.
- **Live relay:** `cycle-link` on Po's Cloudflare account. The same two-phone test passed against it.
- **Not checked:** two real phones, and an iPhone.

### 2026-12-30: Technical work never waits for Po

- **Asked for (Po):** AIs should do the coding, merging, building and other production work "right ahead instead of pause and wait for me". He asked for this rule in every project.
- **Changed:** the block "Po's rules for every AI" in `CLAUDE.md` is now the newest shared version. It adds this standing permission and a short summary of his design rules. The AI added a line that this app keeps its light and dark modes, because the shared rules lean against dark mode and this app already has one.
- **Kept:** the app and this project's own rules. Money, other people and anything that can't be undone still need his yes.
- **Checked:** all 155 tests passed. Only `CLAUDE.md` and this report changed.

### 2026-12-24: This report

- **Asked for:** a report of all the movement of the project, kept from now on by every AI, and written backwards for everything done so far.
- **Added:** `PROJECT-REPORT.md`; Po's rules for every AI in `CLAUDE.md` (a new file); `AGENTS.md`, which points other AI tools to it.
- **Changed:** nothing in the app.
- **Removed:** nothing.
- **Decisions:** the past is written only from what the repository holds. Where no reason was written down, it says "reason not recorded".
- **Checked:** every pull request, release and commit is in the log at the end. **Not checked:** the chats where most instructions were given, because GitHub doesn't hold them.

## The story so far

**1. Copy, then its own app (21 December).** It began as an exact copy of WATCHOUT! (2362e00). It then got its own name, colours, storage and voice, with a hormone chart, workout and self-care tips, and a pill tracker (8720fd7). Playful phase names became the real ones, and dots for evidence became plain words. The PIN lock was removed. That day it was rebuilt on code shared with WATCHOUT! (0c29e6f), and its wording was rewritten to sound like one woman talking to another (c7fa5c6).

**2. Health features and a science check (22 December, 1.1.0 to 1.2.2, PRs #1 to #4).** Pain and heavy bleeding, a doctor's summary and kinder handling of pregnancy endings were added. A review of the research then widened the date ranges, corrected ovulation and stopped early "late" messages. The countdown now admits it is rough, and a failed update recovers by itself.

**3. One log, two apps (22 to 23 December, up to 1.8.0).** Both apps began to share one log on the same phone (fd257fa). Two audits led to many fixes (998eadd). Thai was added in 1.7.0 and removed in 1.8.0, both on 23 December (ff73f0e, 433c4ae).

**4. One calculation (23 to 24 December, 1.9.0, PR #5).** The apps gave different dates for the same log, so they now hold identical calculation files.

## Decisions

| Date | Decision | Who made it | Why | Source | Still in force? |
|---|---|---|---|---|---|
| 21 Dec | Data stays on the phone, with no account | Not recorded | Privacy | README | Yes, unless she turns on sharing (31 Dec) |
| 21 Dec | Speak to the user directly, about self-care | Not recorded | WATCHOUT! speaks to a partner instead | 8720fd7 | Yes |
| 21 Dec | No PIN lock | Not recorded | Reason not recorded | 90598ba | Yes |
| 22 Dec | Patterns may be worth telling a doctor; never name a condition | Not recorded | Reason not recorded | PR #1 | Yes |
| 22 Dec | Mood never moves ovulation | Not recorded | No study supports it | PR #2, `docs/science.md` | Yes |
| 22 Dec | Say "late" only after the likely range has passed | Not recorded | Fewer false alarms | PR #2 | Yes |
| 23 Dec | English only | Not recorded | Reason not recorded | 433c4ae | Yes; reversed 1.7.0 |
| 23 Dec | Same calculation as WATCHOUT!, checked by a test | Not recorded | One log must give the same dates | PR #5 | Yes; replaced full separation |

## Added

- Hormone chart, movement tips, pill tracker and "trying for a baby" (8720fd7).
- Pain and bleeding log, doctor's summary, and "My situation" (PR #1).
- Several moods a day and one shared log (fd257fa).
- A 12-month summary (433c4ae).

## Changed

- Date ranges are wider and more honest (PR #2).
- Phase colours are easier to tell apart (91df4d6).
- The pregnancy chance moved off Today (433c4ae); reason not recorded.
- Short bleeds are asked about for three weeks after a period starts, up from two (PR #5).

## Removed or reverted

| When | What | Why |
|---|---|---|
| 21 Dec | PIN and fingerprint lock | Reason not recorded (90598ba) |
| 21 Dec | Snack radar | Reason not recorded; cravings are still logged (0c29e6f) |
| 22 Dec | The rule that the two apps share all code | They became separate apps (f8825f7 in WATCHOUT!); the calculation was joined again in 1.9.0 |
| 23 Dec | Thai | Reason not recorded (433c4ae) |

## What stayed the same

- Offline, private and free of accounts.
- Every guide line says how strong its evidence is.
- "Not medical advice" stays visible.
- Private notes stay out of the doctor's summary unless added.

## Problems found and how they were fixed

| Problem | Fix |
|---|---|
| Long gaps were counted as real cycles | The app asks what happened before counting them (71b000c) |
| The version in Settings never changed | It matches the offline copy, checked by a test (c99e68e) |
| Ranges too narrow, "late" too early, ovulation a day early | Corrected against published studies (PR #2) |
| A blank page just after an update | One automatic retry, and failed files are never saved (PR #4) |
| Lost or misplaced data in rare cases | Fixed after two audits (998eadd, 1.5.0) |

## Open questions and next steps

- Try printing and sharing on a real iPhone.
- Update or label `docs/design-spec.md` as history.
- Change shared calculation files in both apps together.
- No other planned work is recorded.

## Complete log

Newest first, up to 24 December 2026, made by script from GitHub and the git history. Later work goes under "Latest changes" above.

### Every pull request

| # | Opened | Outcome | Title | Branch |
|---|---|---|---|---|
| [5](https://github.com/popo54321/period-tracking/pull/5) | 2026-12-23 | merged 2026-12-23 | Share one calculation with WATCHOUT! (1.9.0) | `claude/loving-brahmagupta-us8egm` |
| [4](https://github.com/popo54321/period-tracking/pull/4) | 2026-12-22 | merged 2026-12-22 | Recover when a file fails to load during an update | `claude/safe-update` |
| [3](https://github.com/popo54321/period-tracking/pull/3) | 2026-12-22 | merged 2026-12-22 | Say the ovulation countdown is only a rough guess | `claude/ovulation-rough` |
| [2](https://github.com/popo54321/period-tracking/pull/2) | 2026-12-22 | merged 2026-12-22 | Correct the science, widen the ranges and stop false "late" messages | `claude/science-check` |
| [1](https://github.com/popo54321/period-tracking/pull/1) | 2026-12-22 | merged 2026-12-22 | Add pain and bleeding tracking, doctor summary, situations and kinder pregnancy endings | `claude/tender-dirac-03jst0` |

### Every commit on the main branch (31)

| Date | Commit | What | Files | Lines added | Lines removed |
|---|---|---|---|---|---|
| 2026-12-24 | `e2fe3a9` | Share one calculation with WATCHOUT! (1.9.0) (#5) | 19 | 326 | 34 |
| 2026-12-23 | `433c4ae` | Go back to English only, move the pregnancy chance off Today, add a 12-month summary (1.8.0) | 27 | 1227 | 2559 |
| 2026-12-23 | `ff73f0e` | Add Thai, chosen on the welcome screen or in Settings (1.7.0) | 23 | 2541 | 1213 |
| 2026-12-23 | `297dd6a` | Warn about severe pain on hormones, count pill breaks right, and fix smaller faults (1.6.0) | 22 | 110 | 29 |
| 2026-12-23 | `998eadd` | Fix the faults found by two audits and remove unused code (1.5.0) | 58 | 759 | 416 |
| 2026-12-22 | `91df4d6` | Make phase colours distinct and explain the two ovulation marks | 6 | 42 | 36 |
| 2026-12-22 | `fd257fa` | Share one log with WATCHOUT! on the same phone, and allow several moods a day | 12 | 280 | 24 |
| 2026-12-22 | `dc4d91c` | Import a WATCHOUT! backup as a log | 8 | 76 | 16 |
| 2026-12-22 | `3a05801` | Recover when a file fails to load during an update (1.2.2) (#4) | 6 | 57 | 8 |
| 2026-12-22 | `e157c1e` | Say the ovulation countdown is only a rough guess (1.2.1) (#3) | 3 | 7 | 3 |
| 2026-12-22 | `6771dc7` | Correct the science, widen the ranges and stop false "late" messages (#2) | 50 | 1841 | 785 |
| 2026-12-22 | `26268fa` | Merge pull request #1 from popo54321/claude/tender-dirac-03jst0 | 0 | 0 | 0 |
| 2026-12-22 | `30b31b0` | Clearer emergency wording, and remove the unused comparison script | 3 | 4 | 40 |
| 2026-12-22 | `fa88785` | README: My Cycle is separate from WATCHOUT! | 1 | 6 | 6 |
| 2026-12-22 | `cac7721` | Merge main, keeping version 1.1.0 | 0 | 0 | 0 |
| 2026-12-22 | `9b8bbe5` | Add pain and heavy bleeding, doctor summary, situations and kinder pregnancy endings | 43 | 1289 | 115 |
| 2026-12-22 | `9bbcf1f` | Swap the Version hint for a tap countdown | 5 | 6 | 7 |
| 2026-12-22 | `d05221c` | Hint under Version on how to unlock training | 5 | 6 | 5 |
| 2026-12-22 | `c99e68e` | Add a "Check for updates" button and show the real version | 6 | 44 | 4 |
| 2026-12-22 | `9b02deb` | Let a feature make the version row tappable | 3 | 8 | 3 |
| 2026-12-21 | `c7fa5c6` | Rewrite the app's wording in a woman-to-woman voice | 5 | 192 | 192 |
| 2026-12-21 | `0c29e6f` | Rebuild on the code base shared with WATCHOUT! | 75 | 5366 | 3383 |
| 2026-12-21 | `90598ba` | Remove the PIN lock and fingerprint unlock from My Cycle | 6 | 9 | 115 |
| 2026-12-21 | `db3aec0` | Disclaimer wording: Not medical advice, not a contraception guide | 3 | 6 | 6 |
| 2026-12-21 | `ce4c75e` | Plain research labels instead of dots, and a plain-English pass on all text | 5 | 65 | 60 |
| 2026-12-21 | `9ad6db6` | Forgotten period: gentle nudge that logging every period helps | 2 | 2 | 2 |
| 2026-12-21 | `964a9e7` | Use the real phase names: Menstrual, Follicular, Ovulation, Luteal, PMS | 5 | 130 | 130 |
| 2026-12-21 | `71b000c` | Treat every gap over 45 days as a question, and answer it cleanly | 4 | 25 | 8 |
| 2026-12-21 | `8720fd7` | Turn the copy into My Cycle, the self-care version for her | 18 | 744 | 436 |
| 2026-12-21 | `2362e00` | Start from an exact copy of the gentlemen version | 21 | 4706 | 1 |
| 2026-12-21 | `f9cca5a` | Initial commit | 1 | 1 | 0 |

Commits below sit only on side branches. Many are the original steps of a pull request that was squashed into one commit on the main branch, so they aren't necessarily lost work.

### Commits only on side branches (4)

| Date | Commit | What | Files | Lines added | Lines removed |
|---|---|---|---|---|---|
| 2026-12-23 | `f7aa337` | Share one calculation with WATCHOUT! (1.9.0) | 19 | 326 | 34 |
| 2026-12-22 | `db07e36` | Recover when a file fails to load during an update (1.2.2) | 6 | 57 | 8 |
| 2026-12-22 | `df8ef50` | Say the ovulation countdown is only a rough guess (1.2.1) | 3 | 7 | 3 |
| 2026-12-22 | `aecba26` | Correct the science, widen the ranges and stop false "late" messages | 50 | 1841 | 785 |
