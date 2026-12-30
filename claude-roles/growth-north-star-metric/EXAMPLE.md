# Example run: North Star Metric

A recorded run of `/growth-north-star-metric` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We report signups and GitHub stars every Monday and I don't trust them. What should our north star be? Give me one metric and a decision memo.

## The result

# North star metric decision memo: Lattice (output of growth-north-star-metric)

**NOTE: inputs are FICTIONAL sample files. All numbers are based on sample data.** Date: 2026-12-29.

## Value moment
A backend team applies a database migration to production safely after a shadow run showed the lock risk and duration, and the migration did not need a rollback. In the data this is a `migration_applied` event (properties: db_type, rolled_back) that follows a `shadow_run_ok` for the same team.

## Candidate metrics (definitions)

| # | Candidate | Numerator / denominator / window |
|---|-----------|----------------------------------|
| A | Signups | count of `signup_completed`, per month |
| B | GitHub stars | repo stars, cumulative (not in the data files; reported by the team) |
| C | Weekly active users | distinct users with any CLI event, per week |
| D | Weekly teams with a safe applied migration (WTAM) | distinct teams with >= 1 `migration_applied` where `rolled_back` is false, in a calendar week (Mon to Sun UTC) |
| E | Shadow runs per active team per week | `shadow_run_ok` count / teams with any run, per week |
| F | Activated users (7d) | users with a shadow run within 7 days of signup / signups, monthly |
| G | Paying teams | teams with a successful payment, end of month |
| H | MRR | sum of subscription amounts per month (amounts inconsistent in events, so use billing) |

## Scores (0 to 2; criteria: value, leads revenue, movable in a quarter, hard to game, measurable today)

| Metric | Reflects value | Leads revenue | Movable in a quarter | Hard to game | Measurable today | Total |
|--------|---|---|---|---|---|---|
| A Signups | 0 (counts interest, not use) | 1 | 2 | 0 (paid traffic or double fire: `SignUp` fires twice for GitHub) | 2 | 5 |
| B Stars | 0 | 0 | 1 | 0 | 1 | 2 |
| C WAU | 1 | 1 | 2 | 1 | 1 (anonymous until login) | 6 |
| D WTAM | 2 | 2 (teams who apply migrations meet approvals and audit needs that Cloud sells) | 2 | 1 (rollbacks and a safe-run condition limit empty runs) | 1 (event exists, weekly series needs team id) | 8 |
| E Shadow runs per team | 1 (runs can be repeated without applying) | 1 | 2 | 0 (easy to loop) | 2 | 6 |
| F Activated users | 1 | 1 | 2 | 1 | 1 (no named event) | 6 |
| G Paying teams | 2 | 2 | 0 (6 teams, 1 net add per month; one deal moves it 17 percent) | 2 | 2 | 8 |
| H MRR | 2 | 2 (it is revenue) | 1 | 2 | 1 (cents versus dollars) | 8 |

Reasoning for non-obvious cells: G and H score 0 on "movable in a quarter" because they are lagging results with tiny counts. D ties G at 8, so the tie is broken with the rule in the skill (prefer a team-level value-delivered count over a revenue lag measure), and any metric scoring 0 on "movable in a quarter" is not eligible.

## Decision and rationale
**Chosen: D, weekly teams with a safe applied migration (WTAM).** It is a value-delivered count at team level, moves within a quarter, rises only when real work is done, and sits upstream of paying teams. Runner-up: G, paying teams. It lost because it is a lagging revenue measure with tiny counts (6 teams, so one signature changes it 17 percent) and gives the team no weekly signal. Signups and stars were argued against above and lose on value and gameability.

## Definition
- Numerator: distinct `team_id` with at least one `migration_applied` with `rolled_back = false` in the week, and at least one `shadow_run_ok` for that team in the preceding 7 days.
- Denominator: none (a count). Window: calendar week, Monday to Sunday UTC.
- Events: `migration_applied`, `shadow_run_ok` (also dedupe the legacy `migration_planned`, not used here).
- Exclusions: personal-domain accounts with no team (sample example: the "gmail.com cluster").

## Input metric equation and owners
WTAM(week) = Retained teams (WTAM last week and again this week) + New activated teams (first ever qualifying week) + Reactivated teams (qualified before, skipped at least one week, qualifying again).
| Input | Owner (role assumed) |
|-------|-----|
| New activated teams | Growth lead |
| Retained teams | Founder (product and support) |
| Reactivated teams | Growth lead (lifecycle email) |

## Counter-metrics (proposed starting thresholds are judgement, no benchmark verified)
1. Rollbacks per applied migration (`rolled_back` true / `migration_applied`). Trigger a review if above 10 percent in two consecutive weeks. Baseline not computable: events.csv has the property but no counts by value.
2. Paid conversion: paying teams / WTAM teams, trailing 4 weeks. Review if WTAM grows 20 percent over 8 weeks while paying teams do not move. Support tickets per active team is a third, to add when a ticket count exists (not in the data).

## Baseline or instrumentation gap
Weekly baseline: **cannot be computed from the files given.** The files provide a 30 day total of 61 `migration_applied` events (events.csv) without team id or timestamp, and an 8 account sample where 7 of 8 accounts applied at least one migration in 30 days (Mapleford had 0; accounts-usage.csv). That is an account-level monthly proxy, not WTAM. Instrument: `migration_applied` and `shadow_run_ok` must carry team_id, a UTC timestamp and the `rolled_back` flag; engineering (Founder, who owns the CLI) adds team_id to CLI events and verifies the join before the first reading.

## The statement
"Our north star is weekly teams with a safe applied migration, currently not yet measurable per week (proxy: 7 of 8 sampled accounts applied one in the last 30 days), and it moves when more teams get from install to a shadow run to an applied migration."
