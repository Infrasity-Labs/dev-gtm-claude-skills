# Example run: Feature Votes

A recorded run of `/github-feature-votes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which features do Lattice users want? Rank the feature requests and tell me what to build next. Check what competitors do. Today is 2026-12-29.

## The result

# Feature votes for Lattice (based on sample data, FICTIONAL; competitor facts from real pages)

Run date: 2026-12-29. Source of asks: `sample-issues.md` (fictional). Requesters are the issue authors; no customer or sales-call data was provided, so this uses public data only. The sample repo cannot be opened, so issue URLs were not visited. Thumbs are a signal, not a decision.

Left out as feature asks: #430 (quickstart time) is a docs problem, #437 and #418 are bugs. #447 (SQLite status) is a question about an existing beta; it is grouped with database support because the requester wants to know what is missing for that engine.

## Group table with counts and normalised demand

Formula: signals = thumbs + distinct requesters; months = max(1, days from earliest ask in group to 2026-12-29 / 30.4); demand per month = signals / months. Comments are reported but not in the formula. Computed with a Python script, not by eye.

| Group | Issues | Thumbs | Comments | Requesters | First ask | Days | Months | Signals | Demand per month | Raw thumbs per month |
|---|---|---|---|---|---|---|---|---|---|---|
| Database support (CockroachDB, SQLite gaps) | #412, #447 | 21 | 4 | 2 | 2026-11-02 | 57 | 1.875 | 23 | 12.27 | 11.20 |
| Notifications (Slack or webhook after apply) | #433 | 11 | 5 | 1 | 2026-11-14 | 45 | 1.480 | 12 | 8.11 | 7.43 |
| Examples (Django) | #450 | 8 | 2 | 1 | 2026-11-24 | 35 | 1.151 | 9 | 7.82 | 6.95 |
| Integrations (Terraform provider) | #440 | 6 | 1 | 1 | 2026-11-18 | 41 | 1.349 | 7 | 5.19 | 4.45 |

Observation: Examples (8 thumbs, newest) falls only slightly behind Notifications (11 thumbs) once time is normalised: 7.82 vs 8.11. Raw thumbs alone would rank Terraform last and Examples third; normalising keeps that order but narrows the gap between #2 and #3 from 3 thumbs to 0.29 per month. Workarounds mentioned by requesters: none stated except "Flyway is painful" in #412 (a competitor, not a workaround).

## Scores

Evidence columns come from the data; judgement columns are my opinion and must be reviewed by the team.

| Group | Demand (evidence) = ceil(5 x dpm / 12.27) | ICP fit (judgement, no company size stated in any issue) | Strategic fit (judgement) | Reason for strategic score |
|---|---|---|---|---|
| Database support | 5 (ratio 1.00) | 4 | 4 | Brief says the product is for Postgres and MySQL; a Cockroach user is Postgres-compatible and already frustrated by Flyway. SQLite gaps are cheap to document. |
| Notifications | 4 (ratio 0.66) | 4 | 3 | Fits Lattice Cloud approvals and audit log story, but may belong in the paid tier. |
| Examples (Django) | 4 (ratio 0.64) | 3 | 3 | Cheap, aids activation (6 paying of 42 activated per sample numbers), but the stack is Python and the product is Go. |
| Integrations (Terraform) | 3 (ratio 0.42) | 4 | 2 | Platform leads use Terraform, but it is a big surface for 6 thumbs. |

## Top 5 rationale

Only 4 groups exist in the data, so the top list has 4 entries:
1. Database support: highest demand by every measure, and a doc-only win exists for SQLite (publish the beta gap list). CockroachDB needs engineering effort; start by asking for versions and use case.
2. Notifications: 5 comments show active interest; a webhook is smaller than a Slack app and could underpin Lattice Cloud.
3. Examples (Django): cheap to produce, supports first-run activation, may suit a community PR.
4. Terraform provider: lowest signal; revisit if more requesters appear.

## Competitor check (real pages opened)

- CockroachDB with Flyway: yes, a Flyway page lists CockroachDB with verified versions v21.2 and v26.1 ([Redgate Flyway CockroachDB reference](https://documentation.red-gate.com/flyway/reference/database-driver-reference/cockroachdb)).
- CockroachDB with Liquibase: a Liquibase community page lists supported versions 22.X, 21.X, 20.X ([contribute.liquibase.com](https://contribute.liquibase.com/extensions-integrations/directory/database-tutorials/cockroachdb)).
- CockroachDB with Atlas: supported, but "available exclusively to Pro users" ([Atlas guide](https://atlasgo.io/guides/cockroachdb/automatic-migrations)).
- CockroachDB with Alembic: Cockroach Labs lists Alembic 1.7, Flyway 7.1.0 and Liquibase 4.2.0 as "Full" support schema migration tools ([third-party tools page](https://docs.cockroachlabs.com/docs/v26.3/third-party-database-tools)). The same page lists Terraform as "Partial" for provisioning, via the Cockroach Cloud provider.
- Terraform: Atlas ships a Terraform provider with `atlas_schema` and `atlas_migration` resources ([Atlas Terraform provider](https://atlasgo.io/integrations/terraform-provider)). Flyway, Liquibase, Alembic: not verified.
- Django: Atlas has a Django guide ([Atlas Django](https://atlasgo.io/guides/orms/django)). Alembic's own docs describe it as a migration tool for SQLAlchemy ([Alembic docs](https://alembic.sqlalchemy.org/en/latest/)), so a Django example would more naturally follow Django's built-in migrations; Django's own docs were not opened: not verified.
- Slack or webhook notifications in Flyway, Liquibase, Atlas, Alembic: not verified (searches returned no first-party page I could confirm).
- SQLite: Alembic documents "Batch" migrations for SQLite (section in its docs index, same Alembic URL). Not read in depth.

Takeaway: CockroachDB support is common among competitors (Flyway, Liquibase, Atlas Pro), which strengthens the database-support rank. Terraform exists at Atlas only among those I could verify.

## Requester reply (no promises)

"Thanks for adding this and for the context. We are tracking requests like this by group, not only by thumbs, so the use case helps most. Could you tell us your setup (database and version, CI, team size) and what you do today? We do not have a plan or date to share. We review these requests regularly and will update this issue if that changes."

## Voting process

1. Pin one issue per area, or open a Discussions category "Ideas", with a short template: problem, current workaround, database and version, team size.
2. Vote by thumbs-up reaction on the pinned issue only; comments carry the use case.
3. Each month, the maintainer exports counts and reruns the formula above, then posts the table. Reviewed monthly, with the next date written in the pinned issue.
4. Thumbs inform the ranking together with ICP fit and strategic fit; they never decide alone.
