# Example run: Cohort Report

A recorded run of `/growth-cohort-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Give me a cohort report: are newer signup cohorts better than older ones, and do users come back?

## The result

# Cohort report (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. Retention could not be measured: the sample files contain no per-user activity dates. This report shows what the available data supports (stage-reached by signup month and by source) and gives the recipe to produce the real retention table.

## Definitions
- Cohort: signup month (2026-07 to 2026-11). Source cohort: ad campaign, 28 days.
- Retention event (proposed, flagged): at least one `shadow_run_ok` (the core action; a login does not count). Period type: "on period" (active in that exact week), weeks 0 to 8.
- Stage-reached cohort table (available data) replaces retention in the table below.

## Retention table (percent and counts): NOT MEASURED, template left blank
Cohort size per month is known; every retention cell is blank because no activity dates exist. Blank is not zero.
| Cohort | Size | W0 | W1 | W2 | W3 | W4 | W5 | W6 | W7 | W8 |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-07 | 214 | | | | | | | | | |
| 2026-08 | 238 | | | | | | | | | |
| 2026-09 | 266 | | | | | | | | | |
| 2026-10 | 291 | | | | | | | | | |
| 2026-11 | 310 | | | | | | | | | |

Rule when filled: cells for periods that end after the export date stay blank and are marked incomplete.

## Stage-reached by signup month (counts and percent of cohort signups)
| Cohort | Signups | Installed | First run | Activated 7d | Team created |
|---|---|---|---|---|---|
| 2026-07 | 214 | 121 (56.5%) | 58 (27.1%) | 29 (13.6%) | 9 (4.2%) |
| 2026-08 | 238 | 133 (55.9%) | 66 (27.7%) | 33 (13.9%) | 11 (4.6%) |
| 2026-09 | 266 | 150 (56.4%) | 74 (27.8%) | 36 (13.5%) | 12 (4.5%) |
| 2026-10 | 291 | 160 (55.0%) | 79 (27.1%) | 39 (13.4%) | 14 (4.8%) |
| 2026-11 | 310 | 171 (55.2%) | 83 (26.8%) | 42 (13.5%) | 15 (4.8%) |

(Assumption: these are counts by signup month, as the file's header suggests; not confirmed.)

## Curve reading
Week 1 drop and plateau: cannot be read, since no weekly data exists. What the stage table does show: first run is reached by about 27 percent of signups and 7 day activation by 13.5 percent, and those rates have not moved across five cohorts (activation 13.6, 13.9, 13.5, 13.4, 13.5 percent).

## Cohort and source comparison
- Across months, newer cohorts are not better on activation: the spread is 13.4 to 13.9 percent, which with 29 to 42 activated users per cohort is within noise.
- By source (28 days, paid-campaigns.csv, signups and activated): Google "flyway alternative" 38 and 8 (21.1%), Google "database migration tool" 64 and 9 (14.1%), Carbon Ads 9 and 1 (11.1%, noisy), LinkedIn 41 and 2 (4.9%), Reddit Ads 22 and 1 (4.5%). Overall 174 signups and 21 activated (12.1%). Cohorts under about 40 signups or under 10 activated (flyway alternative 8 activated, LinkedIn 2, Reddit 1, Carbon 1) are small and noisy; only the Google database migration tool row passes 9 activated.
- Note the 28 day paid window and the monthly cohorts overlap only partly.

## Release markers
No release or campaign change dates were provided, so none are marked. To add: list dates of changes (quickstart copy buttons test started 2026-11-10 in experiment-results.csv) beside the cohort whose signup month contains them. A correlation between a release and a cohort difference would not prove cause; an experiment would.

## Account-level view
Not available (no per-account activity). Definition to use: an account is retained in a week if any member runs `shadow_run_ok`; also report seat retention (active users / seats) when seats data exists.

## Actions
1. Instrument retention: export per user signup date and `shadow_run_ok` timestamps (recipe below) and fill the blank table before any retention claim.
2. Fix the activation plateau: activation at about 13.5 percent for five straight cohorts says the funnel is stable but stuck; run the quickstart and first-run tests from the backlog and track the cohort rate each month.
3. Shift paid mix toward intent: Google "flyway alternative" activates 21.1 percent (8 of 38) against 4.9 percent (2 of 41) for LinkedIn; re-test with more volume before moving budget (small counts).
4. Add a week 1 nudge (documentation or email) once the real week 1 drop is measured; check the metric at the next report.

## Regeneration recipe (SQL, tested for syntax on synthetic rows only)
Tables: `users(user_id, signup_date)` and `events(user_id, event_name, ts)`. The query below ran in SQLite on 3 synthetic users (not Lattice data) and returned expected rows (2026-10: week 0 retained 2 of 2, week 1 retained 1 of 2; 2026-11: week 0 retained 1 of 1). For Postgres replace `julianday(x)` differences with `(e.ts::date - c.signup_date::date)` and `strftime` with `to_char`.
```sql
WITH cohort AS (
  SELECT user_id, signup_date, strftime('%Y-%m', signup_date) AS cohort_month FROM users
),
activity AS (
  SELECT c.cohort_month, c.user_id,
         CAST((julianday(e.ts) - julianday(c.signup_date)) / 7 AS INTEGER) AS week_n
  FROM cohort c JOIN events e ON e.user_id = c.user_id
  WHERE e.event_name = 'shadow_run_ok' AND e.ts >= c.signup_date
  GROUP BY c.cohort_month, c.user_id, week_n
)
SELECT c.cohort_month, a.week_n,
       COUNT(DISTINCT a.user_id) AS retained_users,
       (SELECT COUNT(*) FROM cohort c2 WHERE c2.cohort_month = c.cohort_month) AS cohort_size
FROM cohort c JOIN activity a ON a.cohort_month = c.cohort_month AND a.user_id = c.user_id
GROUP BY c.cohort_month, a.week_n ORDER BY 1, 2;
```
Spreadsheet steps: pivot cohort_month by week_n with retained_users; divide by cohort_size for percent; blank out cells where week end is after the export date. For source cohorts add `utm_source` to `users` and group by it.
