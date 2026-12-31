# Example run: Launch Report

A recorded run of `/launch-launch-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The Lattice 1.0 launch week is over. Write the launch report: how did the launch go, show me signups from launch week.

## The result

# Lattice 1.0 launch report (based on sample data, FICTIONAL)

File: recap/launch-report-2026-12-29.md. All numbers come from `launch-week-signups.csv`, computed with a Python script (csv module, integer sums). The sample dates are 2027-03-08 to 2027-03-14.

## Summary
1. 938 signups, 119 activated and 4 paying teams in the 7 days, from 17,800 visits.
2. The two days before launch average 42.5 signups per day, so a normal week would give 297.5 signups; the week gave 938, an extra 640.5.
3. Hacker News (330 signups, 39 activated) and Product Hunt (230 signups, 27 activated) gave the most volume.
4. Activation per signup was lower on launch channels (11.7 to 12.2 percent) than on the pre-launch baseline (14.1 percent), but the intervals overlap.
5. No targets existed, so there is no pass or fail verdict. Paying teams are 4, far too few to rank channels.

## Data checks
- Rows: 14 data rows (the first line of the file is a comment and was skipped). Date range 2027-03-08 to 2027-03-14, 7 distinct days.
- Missing values: none in any numeric column. The `notes` column is empty on 6 rows (expected).
- Consistency: no row has activated above signups, or signups above visits. Sum of rows equals the totals below.
- Issue 1: 5 rows are labelled `baseline`, but 3 of them are dated after launch day (2027-03-12, 03-13, 03-14). I treated those as "organic, untagged" traffic and did not use them for the baseline. Only 2027-03-08 and 03-09 (before the first launch-channel row on 03-10) form the baseline.
- Issue 2: LinkedIn, Product Hunt, Hacker News and Twitter have no row on some days (LinkedIn, no row on 03-11; Product Hunt and Hacker News and Twitter and LinkedIn, no row 03-12 to 03-14). These are "no row", not zero.
- Issue 3: the file has no UTM column; the `source` label is team-assigned, so attribution is approximate.

## Baseline
Only 2 pre-launch days exist, which is a weak baseline (fewer than three days).

| Metric | Baseline per day (2 days) | Expected 7 days (x 7) | Actual 7 days | Extra (lift) |
|---|---|---|---|---|
| Visits | 730 | 5,110 | 17,800 | 12,690 |
| Signups | 42.5 | 297.5 | 938 | 640.5 |
| Activated | 6 | 42 | 119 | 77 |
| Paying teams | 0 | 0 | 4 | 4 |
| Signup to activated | 14.1% (12 / 85) | n/a | 12.7% (119 / 938) | n/a |
| Visit to signup | 5.8% (85 / 1,460) | n/a | 5.27% (938 / 17,800) | n/a |
| Activation, launch days 03-10 and 03-11 only | 14.1% | n/a | 12.1% (86 / 708) | n/a |

- Visits: 740 + 720 = 1,460, so 730 per day.
- Signups: 44 + 41 = 85, so 42.5 per day.
- Activated: 6 + 6 = 12, so 6 per day. Paying teams: 0.
- Signup to activated: 12 / 85 = 14.1 percent. Visit to signup: 85 / 1,460 = 5.8 percent.

## Results by source (7 days, sorted by signups)
| Source | Visits | Signups | Share of 938 | Activated | Paying teams | Visit to signup | Signup to activated |
|---|---|---|---|---|---|---|---|
| hackernews | 7,100 | 330 | 35.2% | 39 | 1 | 4.65% | 11.8% |
| producthunt | 3,900 | 230 | 24.5% | 27 | 1 | 5.90% | 11.7% |
| organic, untagged (baseline-labelled, all 5 dates) | 3,990 | 230 | 24.5% | 33 | 1 | 5.76% | 14.3% |
| direct | 1,600 | 87 | 9.3% | 13 | 1 | 5.44% | 14.9% |
| twitter | 900 | 49 | 5.2% | 6 | 0 | 5.44% | 12.2% |
| linkedin | 310 | 12 | 1.3% | 1 | 0 | 3.87% | 8.3% |
| Total | 17,800 | 938 | 100% | 119 | 4 | 5.27% | 12.7% |

Check: 330 + 230 + 230 + 87 + 49 + 12 = 938. Visits 7,100 + 3,900 + 3,990 + 1,600 + 900 + 310 = 17,800.
The "organic, untagged" line includes the two pre-launch days (85 signups) and the three post-launch days (145 signups): 85 + 145 = 230.

## Results by day
| Date | Visits | Signups | Activated | Paying teams | Visit to signup | Signup to activated |
|---|---|---|---|---|---|---|
| 2027-03-08 (Mon, baseline) | 740 | 44 | 6 | 0 | 5.95% | 13.6% |
| 2027-03-09 (Tue, baseline) | 720 | 41 | 6 | 0 | 5.69% | 14.6% |
| 2027-03-10 (Wed, launch day) | 10,150 | 545 | 65 | 1 | 5.37% | 11.9% |
| 2027-03-11 (Thu) | 3,660 | 163 | 21 | 2 | 4.45% | 12.9% |
| 2027-03-12 (Fri) | 1,100 | 60 | 9 | 0 | 5.45% | 15.0% |
| 2027-03-13 (Sat) | 820 | 47 | 7 | 1 | 5.73% | 14.9% |
| 2027-03-14 (Sun) | 610 | 38 | 5 | 0 | 6.23% | 13.2% |
| Total | 17,800 | 938 | 119 | 4 | 5.27% | 12.7% |

Check: 44 + 41 + 545 + 163 + 60 + 47 + 38 = 938; 6 + 6 + 65 + 21 + 9 + 7 + 5 = 119; 0 + 0 + 1 + 2 + 0 + 1 + 0 = 4.

## Lift and rates (arithmetic)
- Expected signups with no launch: 42.5 x 7 = 297.5. Actual 938. Extra = 938 - 297.5 = 640.5 (68.3 percent of all signups).
- Expected activated: 6 x 7 = 42. Actual 119. Extra = 77.
- Expected visits: 730 x 7 = 5,110. Actual 17,800. Extra = 12,690.
- Paying teams: expected 0, actual 4. Four is a count, not a rate.
- Per-source lift is not computed: the data has no per-source baseline, and the baseline traffic is spread across sources we cannot see. Attribution caveat: labels are team-assigned and without UTM tracking, sources overlap (a Hacker News reader may also be counted as direct).
- Rates: visit to signup stayed near 5 percent (5.27 percent overall vs 5.8 percent baseline), so the spike came from more visits, not better conversion. Signup to activated was 12.1 percent over launch days 03-10 and 03-11 (86 / 708) against 14.1 percent baseline (12 / 85).

## Target comparison
Target not set. No floor, plan or stretch exists in the input, so there is no verdict. Numbers a target would have been compared with: 938 signups, 119 activated, 4 paying teams, 640.5 extra signups.

## Quality read
- Activated users, by volume: Hacker News 39, Product Hunt 27, organic untagged 33, direct 13, Twitter 6, LinkedIn 1.
- Activated per 100 signups: direct 14.9, organic untagged 14.3, Twitter 12.2, Hacker News 11.8, Product Hunt 11.7, LinkedIn 8.3. LinkedIn has only 12 signups, so its rate is not interpretable.
- Paying teams: 1 each from Product Hunt, Hacker News, direct and untagged organic; 0 from Twitter and LinkedIn. With 4 teams in total, I draw no conclusion about which source is better for revenue.

## Qualitative outcomes
- Notes in the CSV (reported): Show HN reached the front page for about 5 hours on 2027-03-10; a creator newsletter mention on 2027-03-12. No URL was provided for either, so none is cited.
- Issues and comments (sample feedback log, hand tally): 31 people raised the 25 minute quickstart, 14 the MySQL 5.7 gap in shadow run, 9 the lock risk report. Open threads: 7 Show HN comments and 3 GitHub issues unanswered.
- Press and creator pieces with URLs: none provided. Stars gained: not provided. Spend and hours: not provided, so cost per signup is not computed.

## Conclusions and next steps
Conclusions:
1. The launch roughly tripled a normal week of signups (938 vs 297.5 expected), with Hacker News the largest identifiable channel.
2. Launch-channel signups activated at a somewhat lower rate than the baseline, but with these sample sizes the difference is not established.
3. Revenue evidence is 4 teams; it is too thin to judge.
Next steps:
1. Fix the quickstart, the issue raised by 31 people, then re-measure the signup to activated rate.
2. Add UTM parameters and a time-stamped signup export before the next launch.
3. Set written targets and record hours and spend before the next launch.

## Caveats
- Attribution: team-assigned labels, no UTM; sources overlap.
- Baseline: only 2 days, one Monday and one Tuesday; a weekend average could differ.
- Sample size: 4 paying teams, 12 LinkedIn signups.
- Causation: one week of data shows timing, not cause.
- Not provided: targets, cost, hours, press URLs, stars.
- Unit: signups are people; paying is counted in teams.
