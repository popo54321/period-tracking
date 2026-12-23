# The science behind My Cycle

WATCHOUT! uses an identical copy of this calculation (the files listed in `tests/same-calculation.test.js`), so the same log gives the same dates in both apps.

What each number in the app rests on, where the studies disagree, and which numbers are our own judgement. Last checked in December 2026. No doctor has reviewed this app.

## What the app can and can't know

The app only knows dates and what's been logged. Dates can't show when an egg is released. So every date is a guess with a range around it, the fertile days are deliberately wide, and nothing here is contraception.

## Next period (`js/core/cycle-length.js`)

| Choice | Number | Where it comes from |
|---|---|---|
| Average cycle | 28.7 days | [Li 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10226714/), 12,608 women. Other large studies give 28.5 to 29.7. |
| First guess, with no full cycle yet | day 28, range 24 to 35 | [Bull 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6710244/), 612,613 cycles. Long cycles are commoner than short ones, so the late side is longer. |
| How much women differ from each other | 3 days | [a 2024 study](https://academic.oup.com/humrep/article/39/11/2565/7775370), rounded. |
| How far one woman's own cycles usually vary | 2 days until her logs say otherwise | The same studies. Many women vary by 2 to 4 days, some by much more. |
| Range | meant to catch about 8 in 10 periods | Our choice. |
| Late side of the range | 1.3 times the early side | Our fit to the study shapes. |
| Smallest range | 3 days either side for the first 3 cycles, then 2 | Our choice. Two matching cycles don't prove the third will match. |

How it works: recent cycles count a bit more, one very odd cycle can't drag the average far, and the pull towards 28.7 fades for women whose cycles are steady. A steady 35-day cycle is now predicted as about 35, where the old version said 33.

**Late.** The app only says "late" once the likely range has passed. Before that it says the period is due any day now. A pregnancy test is mentioned from the first day after the expected date, which is when the [NHS](https://www.nhs.uk/pregnancy/trying-for-a-baby/doing-a-pregnancy-test/) says most tests work. The longer the wait, the wider the forecast gets, and after a while the app stops giving a date.

**Limits.** Nothing published for dates alone beats a sensible average by much ([Li 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8714275)). What can be improved is how honest the range is.

## Bleeding that isn't counted as a period (`js/core/set-aside.js`)

- **One or two days of bleeding within 3 weeks of the start of a period.** The app asks. Bleeding mid-cycle happens in about 3 in 100 cycles and lasts 1 or 2 days ([Dasharathy 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3299419)), while cycles of 15 to 20 days are under 1 in 100 (Bull 2019). From day 15 on, the bleed is only doubted if it's shorter than the period before it, so logging first days alone still works.
- **A start marked as over within 2 days, then bleeding again within 10 days of that start.** The second start counts and the first is treated as a false alarm. This is our judgement.
- **After a birth:** not counted for 5 weeks, asked about until 8. The [NHS](https://www.nhs.uk/common-health-questions/pregnancy/when-will-my-periods-start-again-after-pregnancy/) says a first period can come from 5 to 6 weeks.
- **After a pregnancy that ended early:** not counted for 3 weeks, asked about until 5.
- **After stopping hormonal contraception:** a bleed in the first 7 days is put down to stopping.

The exact cut-offs are our reading of that guidance.

## Ovulation (`js/core/phases.js`)

The app puts ovulation about 14 days before the next period: day 15 of a 28-day cycle. In short cycles it's a day or two closer to the period.

- Bull 2019: 12.4 days between the day after ovulation and the next period, on average. By cycle length: 11.0 days in cycles of 21 to 24 days, 12.4 in 25 to 30, and 12.9 in 31 to 50. Our rule gives 11 to 12, 12 to 13 and 13. Bull dated ovulation by temperature, and the studies below, which mostly used ovulation tests, come out about a day longer, so we sit between them.
- [Henry 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11532606): not a fixed 13 or 14 days, even in the same woman.
- [Mumford 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3674299) and [Crawford 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5337433): about 14 days, counting ovulation day itself.
- Studies fit either 12 or 13 full days after ovulation. We use 13, or 10 to 12 when cycles are short.

**How far out it can be.** The app allows for 2.5 days even in a perfectly regular cycle, plus however much the cycles vary, up to 8 days. A [2025 ring study](https://jmir.org/2025/1/e60667) found that calendar guesses were within 2 days of an ovulation test in only about a third to just over half of cycles. [Wilcox 2000](https://pmc.ncbi.nlm.nih.gov/articles/PMC27529) saw ovulation anywhere from day 8 to day 60. The 2.5, the 8 and the longer late side are our fits.

**Mood never moves ovulation.** Earlier versions shifted it when happy days were logged. No study shows that mood can date ovulation, so it's gone. Mood logs only change when the pre-period days start, and only after 2 cycles where those days were clearly harder than the days after a period.

## Chance of getting pregnant (`js/core/fertility.js`)

Chance from sex on one day, counted from ovulation: 10, 16, 14, 27, 31 and 33% for the 5 days before up to the day itself ([Wilcox 1995](https://www.ovid.com/journals/nejm/pdf/10.1056/nejm199512073332301~timing-of-sexual-intercourse-in-relation-to-ovulation---)). The app averages these over all the days ovulation could fall on.

- The four middle values are widely quoted, but we couldn't find them on an official page. [Another report](https://pmc.ncbi.nlm.nih.gov/articles/PMC4447791) from the same team's data gives 8, 17, 8, 36, 34 and 36%. Swapping them changes a 28-day result by about 1 point at most.
- **The day after ovulation is 1%.** [Li 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4374046) found under 1% outside the six days. [Colombo 2000](https://demographic-research.org/Volumes/vol3/5/3-5.pdf) found about 7%, but dated ovulation by discharge, which can be a day or more out.
- **First 3 days of a period:** never shown above 1%, or 3% in cycles under 25 days. The 3% is our caution.
- **Labels:** under 2% "Lower, not zero", 2 to 5% "Possible", 5 to 7% "Medium", 7% and up "High". These cut-offs are our choice.
- **The fertile window** covers about 8 in 10 of the likely ovulation days on each side. That makes it long: about days 6 to 21 of a steady 28-day cycle.
- **No figure is shown** once a period is due, when cycles vary a lot, in perimenopause, on hormonal contraception, or in the first cycles after a pregnancy or after stopping hormones.

"1 in 4 pregnant in a year" comes from the [NHS](https://www.nhs.uk/contraception/methods-of-contraception/natural-family-planning/) figure of 76% effective when fertility awareness isn't followed exactly. Those methods usually track more than dates.

## Irregular cycles (`js/core/assessment.js`)

The app suggests the irregular setting after 4 cycles if the average jump from one cycle to the next is 7 days or more, with two separate big jumps. That matches how Li 2023 defined it. The app calls 21 to 35 days typical and more than 7 days of bleeding long, as the [NHS](https://www.nhs.uk/conditions/periods/) does. An [international group of specialists](https://pmc.ncbi.nlm.nih.gov/articles/PMC10952771/) uses 24 to 38 days and more than 8. Both are reasonable.

After stopping the pill, cycles can take up to 9 months to settle ([Gnoth 2002](https://pubmed.ncbi.nlm.nih.gov/12396560/)). After an injection it can be a year or more. The app keeps its ranges wide for the first 3 new cycles, which is a compromise.

## How you may feel

Each line in the guide has a label for how strong the evidence is.

- **Pre-period mood changes** are real for some women and absent for others, so the guide says "some of us".
- **Desire** is highest around ovulation on average, in several studies ([one with 26,000 diary entries](https://pubmed.ncbi.nlm.nih.gov/30148371/)).
- **Energy, spending, jealousy and exercise by phase:** small or conflicting studies, labelled "Little research".
- **Testosterone** barely moves over the month ([daily samples](https://www.pubmed.gov/23127814/)), so the chart says "Steady".

## Safety messages

| Message | Based on |
|---|---|
| Strong tummy pain with a late period: see a doctor today, even with a negative test | [NHS](https://www.nhs.uk/conditions/ectopic-pregnancy/), [NICE](https://www.nice.org.uk/guidance/ng126/chapter/Symptoms-and-signs-of-ectopic-pregnancy-and-initial-assessment) |
| Soaking a pad every hour for more than 2 hours | [MSD Manual](https://www.msdmanuals.com/home/women-s-health-issues/symptoms-of-gynecologic-disorders/vaginal-bleeding) |
| Any bleeding a year or more after the last period in perimenopause | [NHS](https://www.nhs.uk/symptoms/post-menopausal-bleeding/) |
| Migraine on the pill, patch or ring | [CDC](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) |
| Very hard days before a period, and where to find a helpline | [NHS](https://www.nhs.uk/conditions/pmdd-premenstrual-dysphoric-disorder/), [IASP](https://www.iasp.info/crisis-centres-helplines) |
| Missed pills | [FPA](https://www.fpa.org.uk/pi/dchs-pill-combined) |

## Did it get better?

Version 1.1.0 and 1.2.0 were run on the same made-up histories, 600 women per group, built to match the shapes in the studies above. They aren't real women's logs, so read the figures as a comparison between the two versions and don't expect the same percentages in real life.

| Group | Period came inside the range | Width of the range | Expected date off by | Said "late" too early | Fertile day shown at the lowest level |
|---|---|---|---|---|---|
| New, 0 to 2 cycles | 74 → 84% | 8.4 → 11.6 days | 3.1 → 3.1 days | 47 → 5% | 14 → 3% |
| Typical mix, 3 to 12 cycles | 84 → 89% | 8.1 → 9.6 | 2.6 → 2.4 | 41 → 4% | 12 → 3% |
| Regular | 88 → 96% | 5.7 → 7.4 | 1.4 → 1.4 | 40 → 1% | 9 → 1% |
| Irregular, setting off | 56 → 72% | 14.8 → 21.3 | 7.9 → 7.8 | 66 → 17% | 26 → 14% |
| Irregular, setting on | 77 → 84% | 25 → 29.6 | range only | 14 → 9% | 22% → hidden |
| Short, 21 to 24 days | 74 → 88% | 6.3 → 7.8 | 2.1 → 1.9 | 20 → 2% | 11 → 2% |
| Long, 36 to 44 days | 51 → 84% | 7.7 → 10.4 | 4.4 → 3.2 | 79 → 7% | 29 → 4% |
| Forgets 1 period in 8 | 81 → 85% | 8.4 → 11.1 | 2.9 → 2.7 | 45 → 5% | 12 → 4% |
| Bleeds between periods | 84 → 88% | 11.1 → 9.8 | 3.0 → 2.5 | 56 → 4% | 12 → 4% |
| After a pregnancy | 60 → 96% | 10.5 → 25.4 | 5.4 → range only | 66 → 3% | 25% → hidden |
| After stopping the pill | 57 → 96% | 8.2 → 25.3 | 4.5 → range only | 64 → 2% | 25% → hidden |

For most women the expected date itself is hardly better. The gains are ranges that hold up more often, far fewer false "late" messages, and fertile days that are rarely shown as low.
