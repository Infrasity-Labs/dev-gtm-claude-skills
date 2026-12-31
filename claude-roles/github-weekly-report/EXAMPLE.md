# Example run: Weekly Report

A recorded run of `/github-weekly-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the Monday GitHub growth report for Lattice for the week starting 2026-11-30. Founders read it in two minutes. Quarter goals: none to give.

## The result

# Lattice weekly GitHub report, week of 2026-11-30 (based on sample data, all FICTIONAL)

**Headline.** Steady week: stars 1,900 (+20, +1.1%), signups 30 (+2, +7.1%), no metric moved more than 20 percent. Nothing in the data explains the small gains, and health data for the week was not provided.

Goals: no goals given. No earlier report exists, so week-over-week (WoW) compares against the 2026-11-23 row of the same file.

## Scorecard (WoW = (this week - last week) / last week x 100)
| Metric | 11-23 | 11-30 | WoW | Source |
|---|---|---|---|---|
| Stars | 1,880 | 1,900 | +20 (+1.1%) | sample-metrics.csv |
| Forks | 131 | 133 | +2 (+1.5%) | sample-metrics.csv |
| Clones | 470 | 480 | +10 (+2.1%) | sample-metrics.csv |
| Unique cloners | 95 | 97 | +2 (+2.1%) | sample-metrics.csv |
| Views | 2,400 | 2,450 | +50 (+2.1%) | sample-metrics.csv |
| Unique visitors | 700 | 715 | +15 (+2.1%) | sample-metrics.csv |
| Top referrer (google) visits | 390 | 400 | +10 (+2.6%) | sample-metrics.csv |
| Attributed signups | 28 | 30 | +2 (+7.1%) | sample-metrics.csv; base under 50, small |
| Issues opened / closed this week | not provided | not provided | n/a | export covers 11-02 to 11-18 only |
| PRs, activations this week | not provided | not provided | n/a | none supplied |

Flag rule: changes above 20 percent. None triggered. Signups have a small base (30), so one signup moves it 3.3 points.

## Events this week
None supplied with dates. The release change list (`sample-release-diff.md`, v0.9.3 to v1.0.0-rc1) has no release date, so it cannot be placed in this week. Posts, mentions, awesome-list merges: not provided. Brief says Lattice 1.0 is planned in six weeks.

## Movements and causes
1. Signups +2 (+7.1%): cause unknown. Visitors rose 2.1%; the signup rate per unique visitor went from 4.00% (28/700) to 4.20% (30/715), within the 3.44% to 4.47% range of the previous five weeks.
2. Stars +20: cause unknown. It sits at the 6-week norm (previous weekly gains 32, 18, 21, 19; mean 22.5); no event named.
3. Clones +2.1%: cause unknown; moved in line with views, so it looks like traffic, not a change in behavior (correlation only).

## Funnel
Weekly (sample): unique visitors 715 -> unique cloners 97 (13.6%) -> attributed signups 30 (4.2% of visitors; 30.9% of cloners, different populations, shown for scale only).
Monthly (brief, different period, so not mixed with weekly): docs visits 5,200 -> signups 310 (6.0%) -> activated 42 (13.5% of signups) -> paying teams 6 (14.3% of activated, 1.9% of signups).
Weekly activated and paying: not provided.

## Health
- Median time to first response on issues and PRs: not provided (the issue export has opened dates and comments, not first-response times).
- Open P0 issues: none labelled P0 in the export (all labels are none or question). Issue 437 (MySQL rollback loses a default) is described as a possible data bug; whether it counts as P0 is the maintainers' call. The release diff lists a fix for it in rc1; whether it is merged to main: not verified.
- Stale PRs: not provided.

Risks: signups base is small (30 per week); no per-channel attribution; health data absent. Ask of the reader: confirm owners and send the quarter goals.

## Next week actions
1. Owner: maintainer lead. Reply to the open quickstart issue 430 (25 minutes to first run, 9 thumbs up) and link the rewritten quickstart from the rc1 change list. Metric: median minutes to first run.
2. Owner: whoever runs growth. Add UTM tags to every outbound link so next week's report can show signups per channel. Metric: share of signups with a UTM.
3. Owner: founder. Provide weekly issue response times, activations and the posts calendar to this report. Metric: no "not provided" cells in the scorecard.
