# Example run: Management Deck

A recorded run of `/cmo-management-deck` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Prepare the monthly marketing update for the founders for December.

## The result

# Management deck: December 2026 marketing update (measurement/management-deck-2026-12-29.md)

All numbers are based on FICTIONAL sample data (`monthly-funnel.csv`, 2026-07 to 2026-12). 9 slides. December is labelled partial (report date 2026-12-29). Paying teams is read as a running total (assumed, flagged). Targets for December: no target (none was set). Items marked "proposal" are not agreed.

---
## Slide 1. More teams reach a first run than in July, but 86% of signups still never do, and we need a decision on first-run work before the 1.0 launch

Headline sentence: Activated teams rose from 24 to 41 since July, but 259 of 300 December signups never reached a first run, so we ask for a decision on first-run engineering time before the 1.0 launch.

| Number | December 2026 (partial) | Context |
|---|---|---|
| Activated teams | 41 | -1 vs Nov (42); +17 vs Jul (24); target: no target |
| Signups | 300 | -10 vs Nov (310); target: no target |
| Paying teams (running total) | 6 | flat vs Nov; 3 in Jul; target: no target |

Speaker notes: December did not beat November on any count, so this month's story is the leak, not growth. Spend in December was 0 USD. Targets did not exist for December; this deck proposes some for January (slide 8).

---
## Slide 2. The funnel is growing, but the largest fixable leak is signup to first run (13.7% activate)

| Stage | Nov | Dec | Change vs Nov | vs Sep-Nov average |
|---|---|---|---|---|
| Docs visits | 5,200 | 5,100 | -100 (-1.9%) | +100 (+2.0%; average 5,000) |
| Signups | 310 | 300 | -10 (-3.2%) | +13.3 (+4.7%; average 286.7) |
| Activated | 42 | 41 | -1 (-2.4%) | +3.3 (+8.8%; average 37.7) |
| Paying (total) | 6 | 6 | 0 | +1 (+20%; average 5) |

- Rates, December: visit to signup 300 / 5,100 = 5.9%; signup to activated 41 / 300 = 13.7%; activated to paying 6 / 41 = 14.6% (indicative, 6 teams: interval 6.9% to 28.4%).
- Lost in December: 4,800 visits without signup (docs visits include existing users), 259 signups without a first run.
- Plain reading: more people are arriving and a slightly larger share activates each month (11.7% in July to 13.7%), but 8 in 9 signups never run Lattice once.
Speaker notes: Details in the signup funnel report. A 1 point gain in signup to activation adds 3 activated teams a month; a 10 percent relative gain anywhere in the chain adds about 4 activated teams.

---
## Slide 3. Two sponsorships ran in 6 months; neither shows a visible lift, so we recommend change and stop

| Campaign | What we did | Result | Cost per activated team | Recommendation |
|---|---|---|---|---|
| Newsletter sponsorship, 2026-08 | first issue, 500 USD | activated +5 (24 to 29); signups +35 | 500 / 29 = 17.2 USD per activated team that month (all teams, mostly organic). If the whole lift above the organic average change of +2.3 per month were caused by it: 500 / 2.67 = 187.5 USD per extra team (best case) | **Change:** repeat once (the 2027-01-19 issue) only with a tracked link and a "how did you hear" field |
| Conference sponsorship, 2026-10 | 800 USD | activated +5 (33 to 38); signups +30 | 800 / 38 = 21.1 USD per activated team that month; best case 800 / 2.67 = 300 USD per extra team | **Stop** (proposal): pause until we can capture leads by source; the data shows no lift |

- Organic months moved +4 (Sep), +4 (Nov), -1 (Dec). Sponsorship months moved +5 and +5. That is within normal month-to-month noise (range -1 to +5), so the data **shows no lift, and one month cannot prove cause either way**. Stopping is a decision about unproven value, not proof of failure.
- Q1 2027 campaigns (all proposals, targets on slide 8): Lattice 1.0 launch: **keep** (fix first run first); Reddit programme: **keep** as a low-cost test with honest disclosure and a 90 day review.
Speaker notes: We had no source column, so sponsorship impact is unmeasured. That is the main gap, not the channels.

---
## Slide 4. What worked and what failed, with evidence

Worked:
- Steady growth: signups 205 to 300 (+46.3%) and activated 24 to 41 (+70.8%) from July to December, mostly in months with no spend (Sep +4, Nov +4).
- Activation rate rose from 11.7% (Jul) to 13.7% (Dec), small and steady.
Failed or unproven:
- December slipped on every funnel count versus November (visits -100, signups -10, activated -1): small, but it ends a 4-month climb.
- Paying teams (running total) rose by 1 in only 3 of 5 months (Aug, Oct, Nov), were flat in Sep and Dec, and stand at 6; the series does not match the paid months in the 12-team file (see appendix).
- 1,300 USD spent in 6 months with no measurable lift from the two campaigns.
Speaker notes: We are not hiding the miss: no target means we cannot say December was good or bad, only that it was flat.

---
## Slide 5. Customer learning: no customer evidence supplied; a 12-team sample hints that fast first runs matter

- No customer feedback or sales notes were supplied for this report.
- Sample data (12 teams, sample, weak signal): all 6 paying teams activated within 5 days; the 3 teams that took more than 5 days have not paid (0 of 3). Median days to first run: paying 2.5, unpaid activated 12. With groups of 6, this is a pattern to test, not a finding.
- Action: ask the 3 unpaid activated teams the follow-up questions in the signup-to-paid report.
Speaker notes: The 12 teams are 0.9% of the 1,305 signups from July to November and may not be representative.

---
## Slide 6. Spend was 1,300 USD in 6 months, none in December; cost per activated team over the period is 6.28 USD

| Measure | Calculation | Value |
|---|---|---|
| Spend Jul to Dec | 500 + 800 | 1,300 USD |
| Spend in December | from data | 0 USD |
| Cost per signup (6 months, all signups) | 1,300 / 1,605 | 0.81 USD |
| Cost per activated team (6 months, all) | 1,300 / 207 | 6.28 USD |
| Cost per paying team | 1,300 / 3 added to the running total | 433 USD, **not attributable**: the paying total also grew in unspent months |

Founder time is not priced (no hourly cost given); the real cost is higher than shown. These averages treat all signups as bought; most were organic, so they are not channel efficiency.
Speaker notes: Use the campaign table (slide 3) for channel questions.

---
## Slide 7. Risks and dependencies

- **First-run time (dependency):** the product brief reports about 25 minutes to a first successful run; only 13.7% of signups activate. Fixing it needs engineering time. Not yet sized: ask engineering for an estimate.
- **Launch timing:** the 1.0 launch (about 2027-02-09, six weeks away) will send colder traffic into the same first-run path. If unfixed, launch traffic converts below the December rate.
- **Measurement risk:** no source field, no unique visitors, paying teams as a running total, and two files that disagree on paying teams (funnel: 4, 5, 6, 6 for Sep to Dec; team file: 1, 3, 5, 6).
- **Small numbers:** 6 paying teams. Any monthly change of 1 team is noise.
- **Partial month:** December may still change.
Speaker notes: The first item is the only one that needs leadership.

---
## Slide 8. January and Q1 plan: proposed targets (not yet agreed)

Targets are extra activated teams above a baseline run rate (41 plus 3.4 a month; Jan 44.4, Feb 47.8). Source: the campaign-targets file; reach assumptions are labelled assumptions there.

| Campaign | Dates | Budget | Floor / base / stretch (extra activated teams) | Leading indicator |
|---|---|---|---|---|
| Newsletter (tracked) | 2027-01-19 | 500 USD | +3.2 / +5.6 / +8.0 (inside noise; judge on tracked link) | 280 tracked visits in week 1 |
| Lattice 1.0 launch | about 2027-02-09 | 1,500 USD | +8.0 / +20.1 / +36.2 | 700 tracked visits in week 1 |
| Reddit programme | 2027-02-01 to 2027-04-30 | 0 USD, about 48 hours | +3.6 / +9.6 / +19.3 over 3 months | 35 tracked visits a week |

December target: no target. January overall target: not set (proposal: activated at least 44, the run rate).
Speaker notes: The floor for the launch, +8.0, is the only one above the observed month-to-month noise.

---
## Slide 9. Decisions needed (proposals; owners and dates to be confirmed)

| Decision | Options | Recommendation | Owner | Deadline |
|---|---|---|---|---|
| 1. First-run improvement before launch | (a) engineering fixes the first-run path; (b) docs-only quickstart rewrite; (c) no change | (b) now, and ask engineering to size (a) | Head of product | 2027-01-08 |
| 2. Launch budget 1,500 USD | (a) approve all; (b) approve 750 now and 750 after the first-run fix; (c) hold | (b) | Founder | 2027-01-15 |
| 3. Conference-type sponsorship | (a) continue; (b) pause until tracking exists; (c) cancel | (b) | CMO | 2027-01-08 |
| 4. Which paying-teams count is right (funnel vs team file) | (a) billing export; (b) keep running total | (a) | Founder | 2027-01-08 |

---
## Appendix: calculations and data sources

Source: monthly-funnel.csv (fictional), signup-to-paid-teams.csv (fictional), product-brief.md (fictional). Computed in Python.
- Dec vs Nov: visits 5,100 - 5,200 = -100 (-100 / 5,200 = -1.9%); signups 300 - 310 = -10 (-3.2%); activated 41 - 42 = -1 (-2.4%); paying 6 - 6 = 0.
- Sep-Nov average: visits (4,800 + 5,000 + 5,200) / 3 = 5,000; signups (260 + 290 + 310) / 3 = 286.7; activated (33 + 38 + 42) / 3 = 37.7; paying (4 + 5 + 6) / 3 = 5. December minus average: +100, +13.3, +3.3, +1.
- Jul to Dec: signups 300 / 205 = +46.3%; activated 41 / 24 = +70.8%.
- Rates: 300 / 5,100 = 5.9%; 41 / 300 = 13.7%; 6 / 41 = 14.6% (Wilson interval 6.9% to 28.4%); Jul activation 24 / 205 = 11.7%.
- Organic average change: Sep +4, Nov +4, Dec -1: (4 + 4 - 1) / 3 = 2.33. Campaign month change +5. Extra = 5 - 2.33 = 2.67. 500 / 2.67 = 187.5; 800 / 2.67 = 300.
- Spend and cost: 500 + 800 = 1,300; signups 205 + 240 + 260 + 290 + 310 + 300 = 1,605; activated 24 + 29 + 33 + 38 + 42 + 41 = 207; 1,300 / 1,605 = 0.81; 1,300 / 207 = 6.28; 1,300 / 3 = 433.
- Paying teams in the team file by paid month: Sep 1, Oct 2, Nov 2, Dec 1 (running 1, 3, 5, 6), against funnel totals 4, 5, 6, 6.
- Not available: targets for December, customer feedback, hourly cost of time, per-source counts, unique visitors.
