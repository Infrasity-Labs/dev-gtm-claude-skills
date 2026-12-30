# Example run: Fix Queue

A recorded run of `/docs-fix-queue` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What should we fix first in the docs? Build a prioritised queue and a 3 week plan. We have about a week of writer time spread over the sprint.

## The result

# Docs fix queue (built from FICTIONAL sample signals)

Date: 2026-12-29. Signals used: ratings (page-feedback.csv), tickets (support-tickets.md), search misses (docs-search-queries.csv), drop-off (docs-analytics.csv, exit rate over 40% counts as a signal), and the 1.0 launch in six weeks (product-brief.md and the commit list). Capacity: 10 hours per week (assumed, since none was given). Effort numbers are estimates by the author of this queue; the owner should adjust them.

## 1. Formula
priority = (reach score + severity x signal count + launch) / effort hours
- Reach: monthly views of the page, or monthly searches for a missing topic. Reach score: 3 for the top third of the 16 items by reach (rank 1 to 6), 2 for the middle third (rank 7 to 11), 1 for the rest.
- Severity: blocks first success 3, slows 2, cosmetic 1.
- Signal count: distinct signal types (R ratings, T tickets, S search, D drop-off over 40%) pointing to the item.
- Launch: 1 if tied to a feature or breaking change in the 1.0 launch, else 0.
- Effort: estimated hours.
Change a weight, recompute with the same per-item components below.

## 2. Scored queue (16 items after merging signals by page)
| Rank | ID | Item | Page | Reach | Reach score | Severity | Signals | Launch | Effort (h) | Priority = (reach score + severity x signals + launch) / effort |
|------|----|------|------|-------|-------------|----------|---------|--------|------------|--------------------------------------------------------------|
| 1 | F1 | Quickstart step 2: wrong flag and file name | /docs/quickstart | 3100 | 3 | 3 | 2 (R,T) | 1 | 0.25 | (3 + 3x2 + 1) / 0.25 = **40.00** |
| 2 | F7 | Rollback: note that partial indexes are dropped since 1.0.0-rc1 | /docs/rollback | 402 | 3 | 1 | 2 (R,T) | 1 | 0.25 | (3 + 1x2 + 1) / 0.25 = **24.00** |
| 3 | F16 | Retitle shadow copy page 'Shadow run and lock risk' | /docs/concepts/shadow-copy | 188 | 2 | 1 | 1 (S) | 1 | 0.25 | (2 + 1x1 + 1) / 0.25 = **16.00** |
| 4 | F6 | Document apply.timeout (unit, default 5m) | /docs/reference/config | 640 | 3 | 2 | 3 (R,T,S) | 1 | 1 | (3 + 2x3 + 1) / 1 = **10.00** |
| 5 | F9 | Approvals: how approvers are notified | /docs/cloud/approvals | 180 | 2 | 2 | 4 (R,T,S,D) | 0 | 1 | (2 + 2x4 + 0) / 1 = **10.00** |
| 6 | F15 | SQLite beta wording | /docs/sqlite | 90 | 2 | 1 | 2 (S,T) | 0 | 0.5 | (2 + 1x2 + 0) / 0.5 = **8.00** |
| 7 | F3 | Install: Apple silicon (arm64) instructions | /docs/install | 2400 | 3 | 3 | 2 (R,T) | 0 | 1.5 | (3 + 3x2 + 0) / 1.5 = **6.00** |
| 8 | F10 | Audit log export section | /docs/cloud/audit-log | 47 | 1 | 2 | 2 (S,T) | 1 | 1.5 | (1 + 2x2 + 1) / 1.5 = **4.00** |
| 9 | F13 | MySQL 8.0 stable and RDS note | /docs/mysql | 97 | 2 | 2 | 2 (S,T) | 1 | 2 | (2 + 2x2 + 1) / 2 = **3.50** |
| 10 | F8 | Lock risk: how to read the number | /docs/lock-risk | 205 | 3 | 2 | 3 (R,S,D) | 1 | 3 | (3 + 2x3 + 1) / 3 = **3.33** |
| 11 | F2 | Quickstart step 3: connection string and one canonical place for DATABASE_URL | /docs/quickstart, /docs/reference/env | 3100 | 3 | 3 | 2 (R,T) | 0 | 3 | (3 + 3x2 + 0) / 3 = **3.00** |
| 12 | F5 | Create Docker page | new /docs/docker | 73 | 1 | 2 | 2 (S,T) | 1 | 2 | (1 + 2x2 + 1) / 2 = **3.00** |
| 13 | F14 | Deprecations page (dry-run to plan) | new /docs/deprecations | 61 | 1 | 1 | 1 (S) | 1 | 1 | (1 + 1x1 + 1) / 1 = **3.00** |
| 14 | F11 | Errors page with exact codes (E1042) | new /docs/reference/errors | 33 | 1 | 2 | 2 (S,T) | 0 | 3 | (1 + 2x2 + 0) / 3 = **1.67** |
| 15 | F12 | Baseline an existing database (Flyway users) | /docs/migrating | 84 | 2 | 2 | 2 (S,T) | 0 | 4 | (2 + 2x2 + 0) / 4 = **1.50** |
| 16 | F4 | Create GitHub Actions page | new /docs/ci/github-actions | 77 | 1 | 2 | 2 (S,T) | 0 | 4 | (1 + 2x2 + 0) / 4 = **1.25** |

Merges: comments 1 and 2 plus tickets 1 and 7 became F1; ticket 12 (DATABASE_URL) merged into F2; ticket 14 and the 'sqlite' search merged into F15; the 'approval workflow' search counts as the S signal on F9; the 'ci' search is attached to F4. Every signal in the inputs is used in some item or listed as deferred in section 5.
Quick wins (under 30 minutes and severity 2 or higher): F1 only. F7 and F16 take 15 minutes but are cosmetic (severity 1), so they rank high on the formula but are not quick wins by the rule. Big bets needing a writer or an engineer: F2, F4, F8, F11, F12.
Formula limits, stated honestly: dividing by effort pushes F2 (severity 3, 3,100 views) to rank 11 because it takes 3 hours. The plan therefore reserves one bigger item per week, and F2 takes the week 1 slot.

## 3. Weekly batches (capacity 10 h per week)
| Week | Items | Hours | Bigger item |
|------|-------|-------|-------------|
| 1 | F1 0.25, F7 0.25, F16 0.25, F6 1, F9 1, F15 0.5, F3 1.5, F2 3 | 7.75 | F2 |
| 2 | F10 1.5, F13 2, F5 2, F8 3 | 8.5 | F8 |
| 3 | F14 1, F11 3, F12 4 | 8.0 | F12 |

Week 4 candidate: F4 (4 h). It does not fit week 3 (8 + 4 = 12 h, over 10).
Dependencies on Product: F2 (the supported way to set the connection), F8 (the lock risk threshold), F9 (notification mechanism), F11 (what E1042 means), F6 (unit and value syntax).

## 4. Done criteria
| ID | Observable done criterion |
|----|---------------------------|
| F1 | quickstart text shows `--db` and `lattice.yaml`; no new 'flag does not exist' ratings or tickets about --driver in the 14 days after the edit |
| F7 | rollback page states the fix and version; tickets about leftover indexes stop after 1.0 ships |
| F16 | page title and H1 read 'Shadow run and lock risk'; 'shadow run' search click rate rises above the 21% baseline over 30 days |
| F6 | config reference lists `apply.timeout` with type, unit and default; search 'timeout' click rate rises above 16%; no new 'timeout not documented' ratings |
| F9 | approvals page states how approvers are notified; no new notification questions in 30 days |
| F15 | first paragraph of the SQLite page defines beta; ticket-style questions about SQLite in production stop |
| F3 | install page has an Apple silicon section; no new 'no arm64' ratings or Apple silicon tickets |
| F10 | search 'audit log export' returns the page (zero results falls from 47 to 0); page has the export section |
| F13 | search 'mysql 8 support' click rate rises above 12%; page labels MySQL 8.0 stable |
| F8 | lock risk page explains the figure; /docs/lock-risk exit rate falls below 41% and no new 'what number' ratings |
| F2 | quickstart step 3 has the exact connection step; one canonical page for the connection string; no new 'where do I set DATABASE_URL' tickets; time to first run re-measured |
| F5 | search 'docker image' returns the new page (zero results falls from 73 to 0) |
| F14 | search 'dry run' returns the deprecation page (zero results falls from 61 to 0) |
| F11 | search 'error E1042' returns the page as the first result (zero results falls from 33 to 0) |
| F12 | search 'flyway migrate' and 'baseline existing database' return the page (39 zero results fall to 0); ticket-style baseline questions fall |
| F4 | search 'github actions' returns the page (77 zero results fall to 0) |

## 5. Deferred or not fixed
| Signal | Why not now |
|--------|-------------|
| F4 GitHub Actions page | does not fit the 3-week capacity (see section 3); first in week 4 |
| /docs/write-migration: 44% exit rate, 1,180 views, no ratings, no tickets | cause unknown, single signal; investigate with session recordings or a user test first |
| /docs/changelog: 71% exit rate | expected behaviour for a changelog page |
| /docs/concepts/shadow-copy rating up ("great diagram") | praise, nothing to fix |
| Time to first success (25 to 30 minutes) | an outcome of F1, F2 and F3, tracked through them rather than as a separate item |

Review date (proposed, owner to confirm): two weeks after week 1 starts.

## 6. Assumptions
- 10 hours per week capacity (not given).
- Effort values are estimates, not measurements.
- 1.0 launch in six weeks is taken from the brief; the 3 weeks of batches finish before it.
- Exit rate above 40% was chosen as the drop-off signal threshold by this queue's author.
- All data is FICTIONAL sample data.
