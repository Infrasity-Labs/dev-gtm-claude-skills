# Example run: Docs Report

A recorded run of `/docs-docs-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the monthly docs report. Funnel is signals/funnel.csv, search is data/docs-search-queries.csv and signals/search-queries-previous-30-days.csv, plus tickets, ratings and analytics in data/. Docs changes shipped are in signals/docs-changes-shipped.csv.

## The result

# Lattice docs report: last 30 days (Oct 20 to Nov 18, 2026)

Lattice and all data here are made up sample data. Nothing below describes a real product.

## Executive summary

Docs visits rose from 4,700 to 5,200 (+10.6%). Signups rose from 270 to 310, activated teams from 35 to 42 and paying teams from 5 to 6. Visit-to-signup conversion moved 5.75% to 5.96%. Signup-to-activated moved 12.96% to 13.55%. Activated-to-paying stayed at 14.29%. Activation is the weakest step before payment. Not everything improved. The search zero-result rate rose from 14.3% to 23.6%, and 5 gaps that nobody worked on grew from 184 to 297 zero-result searches. Five first-run testers took 26.6 minutes on average to first apply, and 4 got stuck in the quickstart. 10 of 12 page ratings were thumbs down. We cannot show that docs caused any funnel change. The plan targets quickstart fixes, zero-result queries and the lock-risk page.

## Funnel

| Period | Docs visits | Signups | Activated | Paying teams |
|---|---|---|---|---|
| Previous 30 days (Sep 20 to Oct 19) | 4,700 | 270 | 35 | 5 |
| Last 30 days (Oct 20 to Nov 18) | 5,200 | 310 | 42 | 6 |
| Change | +500 (+10.6%) | +40 (+14.8%) | +7 (+20.0%) | +1 (+20.0%) |

| Step | Previous | Last 30 days | Change |
|---|---|---|---|
| Visits to signup | 270/4,700 = 5.745% | 310/5,200 = 5.962% | +0.217 pp |
| Signup to activated | 35/270 = 12.963% | 42/310 = 13.548% | +0.585 pp |
| Activated to paying | 5/35 = 14.286% | 6/42 = 14.286% | 0.000 pp |
| Visits to paying (overall) | 5/4,700 = 0.106% | 6/5,200 = 0.115% | +0.009 pp |

Every step is flat or slightly up. Counts are tiny at the bottom: one paying team is the whole difference (5 to 6), so the 20% is not reliable. Weakest step by absolute rate before payment: signup to activated (13.5%, so about 86 of every 100 signups do not activate). Activated to paying is lower in rate terms by a small margin but rests on 6 teams.

## Docs metrics

**Search (data/docs-search-queries.csv vs previous 30 days file)**

| Metric | Previous | Last 30 days | Change |
|---|---|---|---|
| Total searches | 1,283 | 1,813 | +530 (+41.3%) |
| Zero-result searches | 184 | 428 | +244 |
| Zero-result rate | 184/1,283 = 14.3% | 428/1,813 = 23.6% | +9.3 pp (worse) |
| Result click rate | 547/1,283 = 42.6% | 729/1,813 = 40.2% | -2.4 pp (worse) |
| Queries in file | 17 | 25 | +8 |

The previous file has 17 queries and the current one 25, so part of the rise comes from queries that were not listed before. The 5 queries that exist in both periods and that nobody worked on went from 184 to 297 zero-result searches (github actions 51 to 77, docker image 40 to 73, dry run 44 to 61, audit log export 22 to 47, flyway migrate 27 to 39). The other 131 zero-result searches in the last period come from 7 queries (E1042, arm64 mac, upgrade 0.9 to 1.0, partial index rollback, mysql rds, soc 2 audit log, approver notification).

**Top pages (data/docs-analytics.csv, views; period not stated in the file)**: /docs/quickstart 3,100 (exit rate 38%), /docs/install 2,400 (12%), /docs/init 1,650 (31%), /docs/write-migration 1,180 (44%), /docs/run 760 (29%). Highest exit rates: /docs/changelog 71%, /docs/reference/exit-codes 70%, /docs/sqlite 66%, /docs/cloud/audit-log 61%. The path quickstart, install, init, write-migration, run loses views at each step: 3,100 to 760 (24.5% remain at /docs/run).

**Ratings (data/page-feedback.csv, Nov 2 to Nov 22)**: 12 ratings, 2 up and 10 down (16.7% positive). /docs/quickstart has 4 ratings, 1 up and 3 down. Ratings after Nov 18 (3 of them: Nov 20, 21, 22) fall outside the funnel period.

**Support tickets mentioning docs**: all 18 tickets in data/support-tickets.csv list a docs page visited before (or "none found"). Dates run Nov 3 to Nov 20; 16 fall in the funnel period (Nov 3 to Nov 18), and 2 (ids 17 and 18) are after it. The 90-day history file has 18 tickets (Aug 6 to Oct 29): 5 in Sep 20 to Oct 19, and 3 in Oct 20 to Oct 29. If the two files do not overlap (ids differ, so I treated them as separate), the last period has 16 + 3 = 19 tickets against 5 before. That jump is partly a data-coverage artifact: the two files may not be collected the same way, so do not read it as a 3.8x rise. Themes in the current file: GitHub Actions 2, E1042 2, MySQL 8 support 2, quickstart/init flag or toml mismatch 3 (ids 1, 7, 11), others 1 each. Using the team's own estimate (14 USD and 0.25 hours per ticket, signals/support-cost.md): 19 tickets is about 266 USD and 4.75 hours.

**Time to first success (signals/first-run-timings.csv, 5 testers)**: 31, 22, 19, 37, 24 minutes; mean 26.6, median 24. 4 of 5 were stuck at a quickstart step (connection string, lattice.toml not created, no Windows instructions, --driver flag).

## Changes shipped

Source: signals/docs-changes-shipped.csv and signals/search-fixes-shipped.md. Before window = the matching period before the change; after = the period since. Windows are unequal and small.

| Date | Page | Change | Metric it could move | Before | After |
|---|---|---|---|---|---|
| 2026-09-20 | /docs/cloud/approvals | New page | tickets on approvals; "approval workflow" search clicks | 0 approvals tickets seen in 90-day file before Sep 20 (page did not exist); search 24 of 49 clicked (49.0%) in previous 30 days | tickets 110, 111 (Sep 22, Sep 26) and id 13 (Nov 15) = 3 total; search 18 of 52 clicked (34.6%) last 30 days; page rating: 1 down (Nov 15, "how are approvers notified") |
| 2026-10-05 | /docs/concepts/shadow-copy | Rewritten with diagram and permissions | tickets on shadow copy permissions/data; "shadow run" search | 5 shadow-copy tickets Aug 6 to Oct 4 (ids 101, 102, 105, 107, 112) | 1 shadow-copy ticket (id 117, Oct 29) from Oct 5 to Nov 18; "shadow run" searches 60 to 188, click rate 50.0% to 21.3% (40/188); ratings: 1 up ("great diagram") |
| 2026-10-05 | /docs/lock-risk | Rewritten, thresholds not added | tickets on lock risk meaning; "lock risk" search | 3 lock-risk tickets Aug 6 to Oct 4 (ids 100, 103, 106) | 1 lock-risk ticket (id 113, Oct 9); "lock risk" searches 104 to 121, click rate 50.0% to 24.8% (30/121); rating 1 down ("what number is too high?") |

Per-30-day ticket rates for the Oct 5 rewrites: before, 8 tickets in 60 days (Aug 6 to Oct 4) = 4.0 per 30 days; after, 2 tickets in 45 days (Oct 5 to Nov 18) = 1.3 per 30 days. The tickets-after count depends on the current file, which starts Nov 3, so tickets from Oct 30 to Nov 2 may be missing.

Not done (per search-fixes-shipped.md): github actions, docker image, dry run, audit log export, flyway migrate. These are the queries whose zero-result searches grew most.

No change shipped for the quickstart in the data provided: unknown whether any quickstart edits were made in the period.

## Insights

1. **Claim:** The rewritten shadow-copy and lock-risk pages are linked to fewer tickets but their search click rates fell. **Evidence:** Tickets on those two pages dropped from 4.0 to 1.3 per 30 days; "shadow run" clicks went from 50.0% to 21.3% and "lock risk" from 50.0% to 24.8%, while lock-risk still draws a "what number is too high?" rating and a ticket on Oct 9. **Confidence:** low (8 and 2 tickets, unequal windows, no control).
2. **Claim:** Unaddressed content gaps are growing, and search is where this shows. **Evidence:** the 5 untouched queries rose from 184 to 297 zero-result searches (+61.4%); overall zero-result rate rose 14.3% to 23.6%; GitHub Actions and docker image also show up in tickets (ids 2, 16, 8) with no page found. **Confidence:** high that the gaps grew in the data; medium on their business effect.
3. **Claim:** The quickstart is the likely activation bottleneck. **Evidence:** 4 of 5 first-run testers got stuck in it; mean 26.6 minutes to first apply; 3 of 4 quickstart ratings are down, with comments on a missing --driver flag and a toml/yaml mismatch (also tickets 1, 7); signup-to-activated is only 13.5%. **Confidence:** medium (5 testers, 4 ratings, and activation is not tied to a specific page in the data).

## Limits

- **Causation:** funnel and search before/after comparisons show correlation only. There is no attribution linking a docs visit to a signup or activation, and no test and control groups. Nothing here shows that docs caused the changes in signups, activation or payment.
- **Sample size:** paying teams are 5 and 6; first-run timings are 5 people; the page ratings are 12; per-change ticket counts are 1 to 8. One event can move these percentages.
- **Period alignment:** tickets run Nov 3 to Nov 20 and ratings Nov 2 to Nov 22, while the funnel ends Nov 18. The 90-day ticket file and the current file may overlap or differ in how they were collected. The analytics file does not state its period.
- **Search query lists differ:** 17 queries in the previous file against 25 now, so totals are not strictly like for like.
- **Seasonality and other causes:** a Lattice 1.0 release in six weeks, a release candidate (ticket 15), and any marketing, are not in the data. Docs visits alone do not prove docs drove signups.
- **Time to first success** is from 5 testers, not from product telemetry.
- **Cost figures** use the team's own estimate, not measured cost.

## Next month plan (goals, not forecasts)

The weakest step is signup to activated (13.5% last period), and the quickstart is the first docs page on that path.

1. **Fix the quickstart end to end** (--driver flag, lattice.toml vs lattice.yaml, connection string step, arm64 mac, Windows). Metric: median minutes to first apply in a 5-tester re-test. Goal: under 15 minutes with 0 of 5 stuck (currently median 24, 4 of 5 stuck). Also track quickstart ratings (currently 1 up, 3 down).
2. **Close the 5 growing zero-result queries** (github actions, docker image, dry run, audit log export, flyway migrate), starting with GitHub Actions as it ties to onboarding. Metric: zero-result searches for those queries. Goal: down from 297 to under 100 in the next 30 days; overall zero-result rate under 14.3% (the previous period's level).
3. **Add thresholds to /docs/lock-risk and check the rewritten pages' search results**. Metric: click rate on "lock risk" and "shadow run" searches and ticket count on those pages. Goal: click rate back to 50% (from 24.8% and 21.3%) and 0 lock-risk tickets.

Funnel goal for tracking, not a forecast: signup-to-activated above 13.5%, reported with the same arithmetic next month. Capacity per signals/team.md is 12 writing hours per week, with the quickstart ahead of Cloud approvals.

## Data sources

- signals/funnel.csv
- data/docs-search-queries.csv and signals/search-queries-previous-30-days.csv
- data/docs-analytics.csv
- data/page-feedback.csv
- data/support-tickets.csv and signals/support-tickets-previous-90-days.csv
- signals/first-run-timings.csv
- signals/docs-changes-shipped.csv and signals/search-fixes-shipped.md
- signals/support-cost.md and signals/team.md

All counts and percentages were calculated from these files. Not available: product telemetry on docs-to-signup attribution, a quickstart change log, and a ticket volume series covering the exact funnel window.
