# Example run: Refresh Plan

A recorded run of `/content-refresh-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Decay finder put /blog/postgres-zero-downtime-migrations at the top of our refresh list. How do we refresh this post? Give the editor a concrete work order with targets.

## The result

# Refresh plan: "How to run a zero-downtime Postgres migration"

Date: 2026-12-29. URL: /blog/postgres-zero-downtime-migrations (keep). Target query (inferred from the Search Console row): "postgres zero downtime migration". Metrics and product facts about Lattice are based on sample data (FICTIONAL).

## 1. Baseline (based on sample data)
| Metric | Previous 90d | Last 90d | Change |
|---|---|---|---|
| Clicks | 640 | 410 | -230 (-35.9%) |
| Impressions | 18,200 | 17,900 | -300 (-1.6%) |
| Avg position | 4.1 | 6.8 | +2.7 places worse |
| CTR (clicks / impressions) | 3.52% | 2.29% | -1.23 points |
| First-touch signups in the 10-row sample | - | 3 of 10 (s001, s005, s010; 2 activated, 0 paid) | sample only |

Post facts: published 2024-02-10, "Updated: never" (draft-post.md).

## 2. Staleness inventory
| # | Fact in the post | Verdict | Why and correct source |
|---|---|---|---|
| 1 | "Postgres 14 is the newest version, so this guide targets it" | WRONG | https://www.postgresql.org/support/versioning/ lists 19 as current (released 2026-11-19) and 14 as unsupported (final release 2026-11-12). Supported majors: 15 to 19. Release notes: https://www.postgresql.org/docs/release/19.0/ |
| 2 | "Updated: never", published 2024-02-10 | Stale | Competitors updated Nov to Dec 2026, e.g. https://encore.dev/articles/zero-downtime-migration (modified 2026-12-22) and https://wowsql.com/blog/postgres-schema-migrations-zero-downtime (2026-12-26). |
| 3 | Install with `go get lattice` | WRONG | `go get` no longer installs executables since Go 1.18: https://go.dev/doc/go-get-install-deprecation . Lattice 1.0 notes (sample, planned release 2027-01-12, FICTIONAL): `go install github.com/lattice-sample/lattice/cmd/lattice@v1.0.0`. Source file: lattice-release-notes.md |
| 4 | `lattice plan add_index.sql` | Will change at 1.0 (planned) | Sample notes: `lattice plan --db <url> add_index.sql`. Mark as planned until release. |
| 5 | `lattice apply add_index.sql --safe` and "`--safe` is on by default" | Will change at 1.0 (planned) | Sample notes: `--safe` removed, safe is the default, `--unsafe-skip-checks` disables it. The post's "on by default" sentence is also contradictory with passing the flag. |
| 6 | "A plain CREATE INDEX blocks writes, so use CREATE INDEX CONCURRENTLY" | CORRECT but thin | Confirmed in https://www.postgresql.org/docs/current/sql-createindex.html : plain build locks out writes but not reads; CONCURRENTLY needs two scans, cannot run in a transaction block, and a failed build leaves an INVALID index to drop and retry. The post omits these three caveats. |
| 7 | "Lattice is the fastest migration tool available" | UNSUPPORTED | No benchmark or source in the post, and no correct version exists to cite (none of the five opened SERP pages or the sample release notes makes a speed claim for Lattice). Cut it, or replace with a measured claim only after a benchmark is run. |
| 8 | Link to `https://lattice-sample.example/docs/old-cli` | Will break at 1.0 (planned) | Sample notes: path moved to `/docs/cli`. |
| 9 | Missing topic: lock_timeout | GAP | Official definition: https://www.postgresql.org/docs/current/runtime-config-client.html (aborts a statement that waits too long for a lock; default 0 means wait forever; not recommended in postgresql.conf). |

## 3. SERP comparison (all pages opened 2026-12-29; order is from the search tool, not a rank check)
| URL | Date (from page) | Format | Covers that the post does not |
|---|---|---|---|
| https://encore.dev/articles/zero-downtime-migration | published 2026-11-06, modified 2026-12-22 | guide with tables and FAQ | expand/contract phases table, dual-write pitfalls, cutover checklist, rollback window |
| https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide | 2026-12-01 | guide with pre-flight checklist | NOT VALID then VALIDATE, lock_timeout, batched backfills, type-change and rename recipes |
| https://wowsql.com/blog/postgres-schema-migrations-zero-downtime | 2026-12-26 | tutorial with measured lock tests (PostgreSQL 17.12) | lock-mode table, lock queue demo, invalid-index check |
| https://www.derar.dev/blog/zero-downtime-postgres-migrations-2026 | published 2026-11-02, updated 2026-11-14 | guide with recipes and retry script | lock_timeout retry loop, NOT NULL recipe, backfill loop, CI linting |
| https://6amdev.com/en/blog/zero-downtime-database-migrations/ | 2026-11-06 | worked example | rename in three deploys, backfill time arithmetic, common mistakes |

Pattern: every result is recent, includes `lock_timeout`, concurrent indexes, NOT VALID/VALIDATE and expand-contract, and gives a checklist. The post has one SQL sentence.

## 4. Refresh type: MEDIUM
Reason: the post's single-topic angle (run a migration without blocking) is right, so no new angle is needed (not heavy). But 5 of 9 items above are wrong or missing, 4 sections must be added, and the code block changes at Lattice 1.0 (not a light facts-and-links pass).

## 5. Work order (section by section)
Phasing: Lattice 1.0 is planned for 2027-01-12 (sample, FICTIONAL). Phase A can ship now (items marked A). Phase B edits mention 1.0 commands and ship on release day, after the commands are re-run.

| Section | Action | Detail |
|---|---|---|
| Title / H1 | Keep, add scope | Keep "zero-downtime Postgres migration" wording. Meta title: add "(PostgreSQL 15 to 19)". Meta description: one sentence naming lock_timeout and CONCURRENTLY. (A) |
| Intro paragraph | REWRITE | Delete the "Postgres 14 is the newest" claim. State supported majors 15 to 19 with the versioning URL. (A) |
| Install paragraph and bash block | REWRITE | Replace `go get lattice` with `go install ...@v1.0.0` (B). In Phase A, use a pinned `go install` form only if the current version is verified; otherwise write "install per the docs". Retake no screenshots (none exist). |
| plan/apply code block | REWRITE and RE-RUN | New 1.0 syntax (B). Run on a clean machine and paste real output; mark unrun otherwise. |
| "--safe on by default" paragraph | REWRITE | Explain the safe-mode default and `--unsafe-skip-checks` (B). |
| CREATE INDEX CONCURRENTLY paragraph | KEEP, EXPAND | Keep the advice. Add: two scans, cannot run in a transaction block, INVALID index recovery (source: the CREATE INDEX docs). (A) |
| "fastest migration tool" sentence | DELETE | No source. (A) |
| Docs link | REWRITE | Point to `/docs/cli` (B). |
| NEW: lock_timeout section | ADD | Set a short lock_timeout, retry; why a waiting ALTER queues other queries. Cite the PostgreSQL docs and one measured example (WoWSQL page shows a lock-queue test; cite, do not copy). (A) |
| NEW: NOT VALID then VALIDATE | ADD | Constraints and foreign keys. (A) |
| NEW: expand and contract + batched backfill | ADD | Short version with a rename example. (A) |
| NEW: shadow-run | ADD only if shipped | `lattice shadow-run` per sample notes. (B) |
| NEW: pre-flight checklist | ADD | 6 to 8 items, derived from the sections above. (A) |

Do not add: MySQL online DDL or cloud cutover content (the query does not need it).
Images: none to retake. Add one lock-queue diagram (new). Internal links to add: /blog/lattice-quickstart, the merged rollback post (new URL pending the redirect map), /docs/cli.

## 6. Targets (GOALS, not forecasts; baseline in section 1)
| Horizon | Goal |
|---|---|
| 30 days after Phase A | avg position 6.8 -> 6.0 or better; CTR 2.29% -> 2.5% or better |
| 90 days | avg position 4.5 or better; clicks per 90d from 410 to 560 or more (about 88% of the earlier 640); first-touch signups tracked, no numeric goal on a 10-row sample |

Measure with Search Console, same page, same query, same 90-day window length. If goals are missed, review the SERP again before editing.

## 7. Publish checklist
- [ ] Keep the URL `/blog/postgres-zero-downtime-migrations`. No redirect needed. Keep the canonical tag unchanged.
- [ ] Change the visible "Updated" date only after the substantive edits above are live (not for the date alone).
- [ ] Add an update note at the top: "Updated 2026-MM-DD: now targets PostgreSQL 15 to 19, adds lock_timeout, NOT VALID and expand/contract; Lattice 1.0 commands updated on release." Fill the real dates at publish.
- [ ] Phase B: after the Lattice 1.0 release, re-run every command and paste real output.
- [ ] Re-submit the URL in Search Console after Phase A and Phase B.
- [ ] Do not promise ranking gains in the changelog or to stakeholders.

Not verified: how Lattice 1.0 actually behaves (fictional product); our current ranking on a live SERP (only the Search Console export was used).
