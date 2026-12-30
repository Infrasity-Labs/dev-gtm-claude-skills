# Example run: Usage Limits

A recorded run of `/growth-usage-limits` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Design our free tier limits. We want teams that get serious value to pay, but I don't want to punish people who are learning. What should free include?

## The result

# Free tier and usage limits: Lattice (output of growth-usage-limits)

**NOTE: Lattice and its data are FICTIONAL sample files. Eight accounts is a tiny sample: every limit below is a hypothesis to test, not a finding.** Cost to serve per unit: not provided. Date: 2026-12-29.

## Candidate metrics and tags
| Metric | Tag | Reason |
|--------|-----|--------|
| Active users per workspace (seats) | value | grows when a team adopts it; price metric today (40 USD per seat per month) |
| Teams per workspace | value | more teams means more adoption |
| Shadow runs per month | cost | compute for shadow copies; cost not provided, so no limit set |
| Migrations applied per month | value | delivered work; also what the user came for |
| Database types per project | value | breadth; PostgreSQL and MySQL supported, SQLite beta |
| History and audit retention | cost | storage; cost not provided |
| Approvals | gate | collaboration feature of Cloud |
| Audit log | gate | compliance feature of Cloud |
| SAML SSO | gate | security feature, custom plan today |
| Hosted dashboards | gate | Cloud |
| Support tier | gate | not defined in the brief |

Open source CLI behaviour (plan, shadow run, apply, rollback) is **not** limited.

## Primary lever and reasoning
Gate collaboration and security (approvals, audit log, SSO, hosted dashboards for teams), not individual learning. Evidence from the sample: all 3 accounts that tried approvals (Northwind, Quill, Tilework) have 2 or more teams and 3 or more invites, and both paying accounts (Quill pilot, Tilework paid) used the approvals trial. Northwind Freight is the largest user (14 users, 88 shadow runs) and is on the free plan: the boundary should catch that kind of account. This is correlation on 8 accounts. The core stays open source and free, and an individual developer can run every shadow run and apply without limits.

## Threshold table (computed in Python from accounts-usage.csv)
Counts of accounts at or above the value. Account types: 7 company, 1 personal (the gmail.com cluster). 6 accounts are on the free plan, 2 on pilot or paid.
| Metric and threshold | Company accounts | Personal | Free plan accounts | Pilot or paid accounts |
|-----------------------|------------------|----------|--------------------|------------------------|
| users_30d >= 3 | 5 of 7 | 1 of 1 | 4 of 6 | 2 of 2 |
| users_30d >= 5 | 4 of 7 | 1 of 1 | 3 of 6 | 2 of 2 |
| users_30d >= 6 | 3 of 7 | 1 of 1 | 3 of 6 | 1 of 2 |
| users_30d >= 9 | 2 of 7 | 1 of 1 | 2 of 6 | 1 of 2 |
| users_30d >= 12 | 1 of 7 | 0 of 1 | 1 of 6 | 0 of 2 |
| teams >= 2 | 3 of 7 | 0 of 1 | 1 of 6 | 2 of 2 |
| teams >= 3 | 1 of 7 | 0 of 1 | 1 of 6 | 0 of 2 |
| shadow_runs >= 20 | 4 of 7 | 0 of 1 | 2 of 6 | 2 of 2 |
| shadow_runs >= 40 | 3 of 7 | 0 of 1 | 1 of 6 | 2 of 2 |
| shadow_runs >= 60 | 1 of 7 | 0 of 1 | 1 of 6 | 0 of 2 |
| migrations_applied >= 10 | 4 of 7 | 0 of 1 | 2 of 6 | 2 of 2 |
| migrations_applied >= 20 | 2 of 7 | 0 of 1 | 1 of 6 | 1 of 2 |
| invites_sent >= 3 | 4 of 7 | 0 of 1 | 2 of 6 | 2 of 2 |
| invites_sent >= 6 | 2 of 7 | 0 of 1 | 1 of 6 | 1 of 2 |

Free accounts at users_30d >= 9: Northwind Freight and gmail.com cluster. Free accounts at teams >= 2: Northwind Freight.

## Proposed limits (hypotheses)
| Item | Free | Cloud (40 USD per seat per month) | Custom |
|------|------|-----------------------------------|--------|
| CLI: plan, shadow run, apply, rollback | unlimited | unlimited | unlimited |
| Workspace users (hosted dashboard) | up to 8 | per seat | per contract |
| Teams per workspace | 1 | unlimited | unlimited |
| Approvals | trial only (as today) | included | included |
| Audit log, hosted team dashboards | not included | included | included |
| SAML SSO | not included | not included | included |
| Shadow runs, history retention | unlimited, current retention | no limit set | no limit set (cost not provided, to revisit) |

Share of free accounts that hit a limit: users limit hit by 2 of 6 (Northwind, gmail cluster: personal, 11 users, 0 teams), teams limit hit by 1 of 6 (Northwind). Target (judgement): fewer than 1 in 4 free company accounts hit a limit in their first 30 days. Sample: 1 of 5 free company accounts (20 percent). Harbor Health (6 users, 280 employees, 9 security page views) hits no limit but is a candidate for the SSO and approvals gates; the seat limit is not what it needs.

## At-limit behaviour
- Soft warning at 80 percent: at 7 of 8 users and when creating a second team.
- Grace: 14 days after the limit is reached; everything keeps working.
- At the limit after grace: only new invites and new teams are blocked, with a message naming the plan and price (40 USD per seat per month, or the 3 month pilot at 600 USD flat).
- No data loss, never deleted or locked: existing users, history and the CLI keep working; CI automations and migrations in production are never interrupted.

## Visibility plan
Usage meter in workspace settings and on the dashboard header (users x of 8); emails at 80 and 100 percent to the workspace admin; the upgrade screen shows seats and the monthly total (seats x 40 USD).

## Risks and metrics
| Risk | Metric | Review date |
|------|--------|-------------|
| A limit blocks the first week and hurts activation | share of new workspaces that hit a limit within 7 days (target 0) ; 7 day activation | 2027-02-15 |
| Too generous, no revenue | free workspaces at 80 percent of any limit that do not upgrade within 30 days | 2027-02-15 |
| Limit set on a weak sample | recompute the threshold table with 100 or more accounts | 2027-02-15 |

## Tests
Volume is too low for an A/B (6 payments a month). Run the limits as an announced policy: record limit-hit events and upgrade clicks, talk to every account that hits a limit, and compare the share of free company accounts hitting a limit with the 25 percent target.
