# Example run: Refresh Queue

A recorded run of `/content-refresh-queue` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Make a refresh backlog: which posts should we update first? Capacity is not decided.

## The result

# Refresh queue (based on sample data, FICTIONAL Lattice), run 2026-12-29

Sources: `search-console-export.csv` (two 90-day windows), `analytics-export.csv` (10-signup sample, 2026-10-03 to 2026-11-22), and the local sample `draft-post.md`. Capacity: not supplied, so I assume 3 refreshes per month. Publish and last-updated dates were not supplied for any post except the draft (below).

## 1. Scoring rules (adjustable)
Each factor 0 to 3.
- Decay: 3 = clicks down 40 percent or more, or average position worse by 3 or more; 2 = down 20 percent or more, or position worse by 1.5 or more; 1 = down 5 percent or more, or position worse by 0.5 or more; 0 otherwise. Highest rule met applies.
- Business value: signups credited (first or last touch in the sample): 1 signup = 1, 2 = 2, 3 or more = 3, plus 1 if any credited signup is paid, capped at 3. No value is guessed for pages with no data; 0 signups scores 0 and is a real zero in this sample.
- Staleness risk: 3 = confirmed version-dependent claim that is wrong now, or age over 12 months confirmed from a date, or dead link confirmed; 0 to 2 by evidence. Unknown = scored 0 and marked "?".
- Inverse effort: light edit = 3, medium = 2, heavy = 1. Unknown = scored 0 and marked "?".
- Formula: priority = 2 x decay + 2 x value + staleness + inverse effort (max 18). Weights are the numbers 2, 2, 1, 1 and can be changed. The last column re-scores each post with every "?" set to 3 (worst case) to show the risk of unknowns.

## 2. Scored table
Windows: previous vs last 90 days (not months). Decay column shows click change / position change (positive position change = worse).
| Post | Click chg / position chg | Decay | Signups credited | Value | Staleness | Inverse effort | Priority | Priority if ? = 3 |
|---|---|---|---|---|---|---|---|---|
| `/blog/postgres-zero-downtime-migrations` | -35.9% / +2.7 | 2 | 3 (0 paid) | 3 | 3 | 2 | 15 | 15 |
| `/blog/flyway-vs-liquibase` | -50.0% / +3.5 | 3 | 2 (2 paid) | 3 | ? | ? | 12 | 18 |
| `/blog/migration-rollback-guide` | -60.0% / +5.7 | 3 | 1 (0 paid) | 1 | ? | ? | 8 | 14 |
| `/blog/lattice-quickstart` | +13.3% / -0.2 | 0 | 2 (0 paid) | 2 | ? | ? | 4 | 10 |
| `/blog/alembic-autogenerate-pitfalls` | +2.6% / -0.2 | 0 | 1 (0 paid) | 1 | ? | ? | 2 | 8 |
| `/blog/mysql-online-schema-change` | -2.4% / -0.1 | 0 | 1 (0 paid) | 1 | ? | ? | 2 | 8 |
| `/blog/sqlite-migrations-go` | +5.6% / -0.2 | 0 | 0 (0 paid) | 0 | ? | ? | 0 | 6 |

Result: the top 3 by formula are `/blog/postgres-zero-downtime-migrations` (15), `/blog/flyway-vs-liquibase` (12) and `/blog/migration-rollback-guide` (8). Sensitivity: with every unknown set to 3 the order becomes flyway 18, postgres 15, rollback 14, then `/blog/lattice-quickstart` 10; the same three posts stay on top, so the unknowns do not change the queue, only the order of the first two. `/blog/sqlite-migrations-go` (0) is not queued: clicks are flat to up and no signups; old age alone is not a reason.

## 3. Sanity check of the queue (all 7 posts, fewer than 10)
All Lattice URLs are on the fictional domain `lattice-sample.example`: "not opened: fictional site" for every post. What I did instead:
| Post | Opened | Used instead | Finding |
|---|---|---|---|
| `/blog/postgres-zero-downtime-migrations` | not opened: fictional site | Local sample `draft-post.md` (assumed to be this post: same topic and query "postgres zero downtime migration"; the file has no URL, so this match is an assumption) and the comparator https://www.postgresql.org/docs/current/sql-createindex.html (opened) | Draft says "Published: 2024-02-10. Updated: never." (age over 12 months from that date). It says Postgres 14 is the newest version; the PostgreSQL page shows "PostgreSQL 19 Released" dated November 19, 2026 and lists 14 under unsupported versions. The draft's CREATE INDEX CONCURRENTLY advice matches the PostgreSQL page (concurrent builds avoid locks that block writes). The draft also claims "Lattice is the fastest migration tool available" with no evidence and links to `/docs/old-cli` (not opened, fictional). Issue confirmed. |
| `/blog/flyway-vs-liquibase` | not opened: fictional site | Comparator https://documentation.red-gate.com/fd/migrations-271585107.html (Flyway Migrations page, last updated 17 September 2025 per the page) | Cannot confirm the post's issues. The decay figures come only from the export. Date and effort unknown. A comparison post needs its Flyway claims re-checked against current docs; that is a first action, not a finding. |
| `/blog/migration-rollback-guide` | not opened: fictional site | Same Flyway page | Page documents undo migrations and an undo command, so the guide's competitor statements need checking. Dates and effort unknown. |
| `/blog/lattice-quickstart` | not opened: fictional site | none | Unknown dates and effort. |
| `/blog/alembic-autogenerate-pitfalls` | not opened: fictional site | https://alembic.sqlalchemy.org/en/latest/autogenerate.html (Alembic 1.20.1 docs) | The Alembic page shows version-labelled changes (for example CHECK constraint detection added in 1.19.0 and made off by default in 1.19.2), so this topic is version-sensitive, but the post itself was not opened, so staleness stays "?". |
| `/blog/mysql-online-schema-change` | not opened: fictional site | https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html (MySQL 8.4 page; the version menu lists 9.7 as current) | Version-sensitive topic; post not opened; staleness "?". |
| `/blog/sqlite-migrations-go` | not opened: fictional site | none | Not queued. |

## 4. Queue with refresh type and first action
| Rank | Post | Refresh type | First action |
|---|---|---|---|
| 1 | `/blog/postgres-zero-downtime-migrations` | medium | Replace the "Postgres 14 is the newest" claim with the current supported versions from postgresql.org, verify the install command, replace or drop the unsupported "fastest" claim, repair the `/docs/old-cli` link, then set an Updated date |
| 2 | `/blog/flyway-vs-liquibase` | medium (provisional, effort unknown) | Re-check every Flyway and Liquibase claim against current vendor docs, then add a quickstart CTA |
| 3 | `/blog/migration-rollback-guide` | medium (provisional, effort unknown) | Compare rollback coverage with Flyway's undo migrations and add the missing section |
| watch | `/blog/lattice-quickstart` | light (provisional) | Open it and time the first-run steps against the 25-minute report in the brief |
| watch | `/blog/alembic-autogenerate-pitfalls`, `/blog/mysql-online-schema-change` | not typed (unknown) | Open each and record publish date and tested version before scoring |
| none | `/blog/sqlite-migrations-go` | none | Leave |

## 5. Schedule (capacity 3 per month, assumed; 1 slot reserved for urgent factual errors)
| Month | Slot 1 (quick win) | Slot 2 | Reserved urgent slot |
|---|---|---|---|
| Month 1 | `/blog/postgres-zero-downtime-migrations` (confirmed factual error: wrong "newest" version) | `/blog/flyway-vs-liquibase` | Held for urgent factual errors; if unused, pull `/blog/migration-rollback-guide` forward |
| Month 2 | `/blog/migration-rollback-guide` | Re-scored watch-list pick (after opening posts) | Held |

That is 3 slots per month, no more. No post was a light edit with known effort, so "quick win" here means the confirmed factual fix.

## 6. Rerun and exit rules
- Rebuild this queue each month, right after the content report, with fresh Search Console windows and signups.
- Re-score the "?" factors once posts have been opened; update the date columns.
- Exit rule: a post refreshed twice with no gain (clicks or position not better after 90 days each time) leaves the queue and goes to a rewrite or merge decision. Stop refreshing it.
- Sample-size caution: the value column rests on 10 signups; treat rank differences of 1 to 2 points as ties.
