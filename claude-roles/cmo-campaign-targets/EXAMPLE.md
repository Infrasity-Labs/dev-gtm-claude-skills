# Example run: Campaign Targets

A recorded run of `/cmo-campaign-targets` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are planning three things for Q1 2027 and nobody has said what success is. Set targets for each so we know if it worked. We are Lattice (fictional, see product-brief.md).

## The result

# Campaign targets - Q1 2027 (measurement/campaign-targets-2026-12-29.md)

Every number below is based on FICTIONAL sample data (`monthly-funnel.csv`, 6 months, 2026-07 to 2026-12). No external benchmarks were used. Reach figures are labelled assumptions, not data. All arithmetic was computed in Python.

## Baseline table

Primary metric for all three campaigns: **activated teams per month** (the outcome that has at least 20 events a month; paying teams are 3 to 6 per month and too few to tell a target from noise, so they appear as context only). The paying_teams column is read as a **running total** of paying teams (assumption, flagged; it never falls and rises by 0 or 1 a month).

| Month | Docs visits | Signups | Activated | Paying teams (running total) | Spend USD |
|---|---|---|---|---|---|
| 2026-07 | 4,100 | 205 | 24 | 3 | 0 |
| 2026-08 | 4,400 | 240 | 29 | 4 | 500 |
| 2026-09 | 4,800 | 260 | 33 | 4 | 0 |
| 2026-10 | 5,000 | 290 | 38 | 5 | 800 |
| 2026-11 | 5,200 | 310 | 42 | 6 | 0 |
| 2026-12 | 5,100 | 300 | 41 | 6 | 0 |

Activated teams: average = 207 / 6 = 34.5; range 24 to 42. Month-to-month changes: +5, +4, +5, +4, -1; so the range of monthly changes is -1 to +5 (width 6).
Average monthly change = (41 - 24) / 5 = +3.4 activated teams per month.
Baseline run rate (last month plus average change): Jan 2027 = 41 + 3.4 = 44.4; Feb 2027 = 41 + 2 x 3.4 = 47.8; Mar 2027 = 51.2.
Trend caveat: only 6 months, and December (41) fell by 1 from November (42). The growth line may flatten. Run rates are a planning reference, not a forecast. The newsletter month (Aug) and conference month (Oct) are inside this baseline, so it is not purely organic.

## Conversion chain with arithmetic

Latest month (2026-12, sample): visits to signups = 300 / 5,100 = 5.88 percent; signups to activated = 41 / 300 = 13.67 percent.
Extra activated teams per extra docs visit = 0.0588 x 0.1367 = 0.00804, or **8.04 extra activated teams per 1,000 extra docs visits**.
Check on the signup rate across all 6 months: 1,605 signups / 28,600 visits = 5.61 percent; activation 207 / 1,605 = 12.9 percent. Using the December rates is slightly generous (5.88 and 13.67 percent are the highest in the window), so extra reach from a launch audience that is cold may convert lower. This is flagged below.
Reach (extra docs visits during the campaign month) is **not in the data**. The ranges are assumptions to be replaced by the owner's own estimate: launch 1,000 / 2,500 / 4,500; newsletter 400 / 700 / 1,000; Reddit 150 / 400 / 800 per month.

## Campaign target table

Targets are extra activated teams above the baseline run rate for the campaign month. Cost per extra activated team = budget / extra activated teams (not budget / all activated). Time cost is assumed zero and flagged (cost per hour was not given).

| | 1. Lattice 1.0 launch | 2. Newsletter sponsorship | 3. Reddit programme |
|---|---|---|---|
| Dates | about 2027-02-09 | one issue, 2027-01-19 | 2027-02-01 to 2027-04-30 |
| Primary metric | activated teams, Feb 2027 | activated teams, Jan 2027 | activated teams, Feb to Apr 2027 cumulative |
| Baseline run rate | 47.8 | 44.4 | 47.8, 51.2, 54.6 per month |
| Assumed extra visits floor / base / stretch | 1,000 / 2,500 / 4,500 | 400 / 700 / 1,000 | 150 / 400 / 800 per month |
| Floor | +8.0 extra (total about 56) | +3.2 extra (about 48) | +3.6 extra over 3 months |
| Base | +20.1 extra (about 68) | +5.6 extra (about 50) | +9.6 extra over 3 months |
| Stretch | +36.2 extra (about 84) | +8.0 extra (about 52) | +19.3 extra over 3 months |
| Budget USD | 1,500 | 500 | 0 (48 hours of founder time, valued at 0, flagged) |
| Cost per extra activated team at floor / base / stretch | 1,500/8.04 = 187 / 1,500/20.1 = 75 / 1,500/36.2 = 41 | 500/3.22 = 155 / 500/5.63 = 89 / 500/8.04 = 62 | not in USD; hours per extra: 48/3.6 = 13.3 / 48/9.6 = 5.0 / 48/19.3 = 2.5 |
| Leading indicator (first 7 days) | docs visits from the tracked launch link: at least 700 in week 1 (70 percent of the 1,000 floor visits; the 70 percent share is an assumption) | clicks to docs from the tracked link: at least 280 in week 1 (70 percent of the 400 floor visits arrive in week one; assumption) | tracked-link docs visits: at least 35 a week (150 per month / 4.3) |
| Tracking link | `?utm_source=launch&utm_medium=owned-and-social&utm_campaign=lattice-1-0` | `?utm_source=newsletter&utm_medium=sponsorship&utm_campaign=jan-2027-issue` | `?utm_source=reddit&utm_medium=community&utm_campaign=reddit-q1-2027` (only where the sub allows links and with disclosure) |
| Where the number is read | web analytics for visits, product database for signups and activated teams, signup form field "how did you hear" | same | same |
| Owner | CMO (reads), head of product (activation data) | CMO | founder |
| Review dates | day 7 2027-02-16; day 30 2027-03-11; day 90 2027-05-10 | day 7 2027-01-26; day 30 2027-02-18; day 90 2027-04-19 | day 7 2027-02-08; day 30 2027-03-03; day 90 2027-05-02 |

Noise warning: the month-to-month change in activated teams ranged from -1 to +5. The newsletter floor (+3.2) and the Reddit floor (+1.2 a month) sit inside that range. **A monthly total cannot prove they worked.** Judge those two on tracked-link counts and the self-reported source, and treat the monthly total only as a check that nothing broke. Only the launch floor (+8.0) is above the observed range of monthly changes (width 6).

What to change or stop if the floor is missed:
- Launch: floor missed at day 30 (fewer than about 8 extra activated teams, total below about 56 in Feb) means fix the first-run path (the quickstart takes 25 minutes per the product brief) before spending the remaining launch budget.
- Newsletter: floor missed means no second sponsorship until the first-run time drops.
- Reddit: floor missed at day 90 (under 3.6 extra, or under 450 tracked visits (3 x 150)) means stop and re-plan the subreddit approach.

## Decision rules

- Continue: day-30 numbers at or above base, or leading indicator at threshold and tracked signups on pace.
- Change: between floor and base, or leading indicator met but tracked activation below the chain rate (13.67 percent). Change one thing (message, channel, landing page) and re-read at the next review.
- Stop: below floor at day 90, or leading indicator below half its threshold at day 7 with no cause found at day 30.
- Who decides: CMO for campaigns 2 and 3, CMO plus founder for the launch (budget 1,500 USD). Deadline: the review date.

## Assumptions and attribution limits

- All numbers are sample data; reach ranges and the week-one share are assumptions.
- paying_teams treated as a running total (not confirmed).
- Time cost assumed zero because no hourly cost was given.
- December may be incomplete when this is read (today is 2026-12-29); its 41 activated teams could rise.
- The December conversion rates are the highest of the six months, so extra visits may convert lower; the floor is the safe number.
- Attribution: signup source is self-reported (the form field may be missed), dark social (private shares, Slack, DMs) will not carry UTM, AI-search referrals often arrive without a referrer, and launch traffic overlaps newsletter and Reddit traffic in February. Campaigns 1 and 3 overlap in Feb to Apr, so do not add their credited teams without checking for double counting.
- Impressions, upvotes and stars are not counted as success.
