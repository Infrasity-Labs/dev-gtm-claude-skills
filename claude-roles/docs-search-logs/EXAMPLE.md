# Example run: Search Logs

A recorded run of `/docs-search-logs` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What are people searching for in our docs? Which searches return nothing, and what should we write or rename?

## The result

# Search logs report: Lattice docs (docs-audit/search-logs-2026-12-29.md)

Based on sample data (FICTIONAL, last 30 days). No live site, so page existence is checked against the analytics page list only.

## Data summary
- Rows: 17 distinct queries. Total searches 1,674; result clicks 710 (42.4% of searches); zero-result searches 330 (19.7%). Counts add up from the file.
- Period: 30 days (from the file header). Total sessions: not supplied, so no per-session rates are given.
- Caveats: the zero_results column is a count equal to searches in every non-zero row (the six zero-result queries returned nothing every time). Query text is as exported; no emails or IDs appear in the file, so nothing was masked.

## Per-query metrics
| Query | Searches | Clicks | Click-through | Zero results | Zero-result rate | Cluster |
|---|---|---|---|---|---|---|
| lattice install | 412 | 380 | 92.2% | 0 | 0.0% | install |
| shadow run | 188 | 40 | 21.3% | 0 | 0.0% | concepts and features |
| rollback | 160 | 95 | 59.4% | 0 | 0.0% | concepts and features |
| lock risk | 121 | 30 | 24.8% | 0 | 0.0% | concepts and features |
| mysql 8 support | 97 | 12 | 12.4% | 0 | 0.0% | databases |
| sqlite | 90 | 41 | 45.6% | 0 | 0.0% | databases |
| lattice.yaml reference | 84 | 70 | 83.3% | 0 | 0.0% | config |
| github actions | 77 | 0 | 0.0% | 77 | 100.0% | integrations / CI |
| docker image | 73 | 0 | 0.0% | 73 | 100.0% | install |
| ci | 64 | 10 | 15.6% | 0 | 0.0% | integrations / CI |
| dry run | 61 | 0 | 0.0% | 61 | 100.0% | concepts and features |
| approval workflow | 52 | 18 | 34.6% | 0 | 0.0% | cloud |
| audit log export | 47 | 0 | 0.0% | 47 | 100.0% | cloud |
| baseline existing database | 45 | 9 | 20.0% | 0 | 0.0% | migration from other tools |
| flyway migrate | 39 | 0 | 0.0% | 39 | 100.0% | migration from other tools |
| error E1042 | 33 | 0 | 0.0% | 33 | 100.0% | error codes |
| timeout | 31 | 5 | 16.1% | 0 | 0.0% | config |

## Intent clusters
| Cluster | Queries | Searches | Share of all searches |
|---|---|---|---|
| concepts and features | shadow run, rollback, lock risk, dry run | 530 | 31.7% |
| install | lattice install, docker image | 485 | 29.0% |
| databases | mysql 8 support, sqlite | 187 | 11.2% |
| integrations / CI | github actions, ci | 141 | 8.4% |
| config | lattice.yaml reference, timeout | 115 | 6.9% |
| cloud | approval workflow, audit log export | 99 | 5.9% |
| migration from other tools | baseline existing database, flyway migrate | 84 | 5.0% |
| error codes | error E1042 | 33 | 2.0% |

Concepts and features dominate by volume (530 of 1,674). By failure, the zero-result queries sit in integrations/CI, install (docker), concepts (dry run), cloud, migration and error codes.

## The four lists
**1. Zero-result queries (page found: none for all six).**
| Query | Searches | Page found |
|---|---|---|
| github actions | 77 | none (analytics lists /docs/ci/github-actions with 0 views, the page does not exist) |
| docker image | 73 | none |
| dry run | 61 | none |
| audit log export | 47 | none for export; /docs/cloud/audit-log appears as a next page in analytics, not verified |
| flyway migrate | 39 | none |
| error E1042 | 33 | none |

**2. High volume, low click-through (over 100 searches and under 40 percent).**
| Query | Searches | Click-through | Page found |
|---|---|---|---|
| shadow run | 188 | 21.3% | /docs/concepts/shadow-copy (title uses "shadow copy", not the user's words) |
| lock risk | 121 | 24.8% | /docs/lock-risk (exists, answers lacking per feedback) |

Near misses below the 100-search guide: mysql 8 support (97 searches, 12.4%), approval workflow (52, 34.6%), ci (64, 15.6%), baseline existing database (45, 20.0%), timeout (31, 16.1%).

**3. Queries that name a competitor.** flyway migrate (39 searches, zero results). Page found: none. No other competitor (Liquibase, Atlas, Alembic) appears.

**4. Error codes and exact strings.** error E1042 (33, zero results, no page); lattice.yaml reference (84 searches, 83.3% click-through, /docs/reference/config exists).

## Action table (all 17 queries, none dropped)
| Query | Searches | Action | Target page or title | Reason |
|---|---|---|---|---|
| lattice install | 412 | ignore | /docs/install | 92.2% click-through, healthy |
| shadow run | 188 | rename title or add synonyms | /docs/concepts/shadow-copy (retitle) plus a new shadow run section | reader says shadow run, page is titled shadow copy; command is new in 1.0 (#512) |
| rollback | 160 | ignore | /docs/rollback | 59.4% click-through, above guide; partial-index feedback tracked in support themes |
| lock risk | 121 | rename title or add synonyms | /docs/lock-risk (add thresholds) | page exists but 24.8% click; feedback asks 'what number is too high?' |
| mysql 8 support | 97 | write page | /docs/databases/mysql (new) | 12.4% click; no MySQL page in the inventory; MySQL 8.0 stable in #498 |
| sqlite | 90 | ignore | none | 45.6% click-through is above guide; beta wording handled via ticket 14 in support themes |
| lattice.yaml reference | 84 | ignore | /docs/reference/config | 83.3% click-through, healthy |
| github actions | 77 | write page | /docs/ci/github-actions (new) | 77 of 77 zero results |
| docker image | 73 | write page | /docs/install#docker (new section) | 73 of 73 zero results; image exists per #515 |
| ci | 64 | add search keyword | /docs/ci/github-actions | 15.6% click; map 'ci' to the GitHub Actions page once it exists |
| dry run | 61 | add redirect | /docs/plan (new) with 'dry-run' alias and deprecation note | 61 of 61 zero results; command deprecated in favour of plan (#502) |
| approval workflow | 52 | rename title or add synonyms | /docs/cloud/approvals | 34.6% click; page exit 52% |
| audit log export | 47 | write page | /docs/cloud/audit-log#export (page existence not verified) | 47 of 47 zero results; feature in #518 |
| baseline existing database | 45 | write page | /docs/migrate-from-flyway (new) | 20% click; no baseline page |
| flyway migrate | 39 | write page | /docs/migrate-from-flyway (new, same page) | 39 of 39 zero results; names a competitor |
| error E1042 | 33 | add search keyword | /docs/reference/errors#e1042 (new) | 33 of 33 zero results; exact string, needs an error reference entry first |
| timeout | 31 | add search keyword | /docs/reference/config#apply-timeout | 16.1% click; apply.timeout undocumented (feedback 2026-11-13) |

## Top 10 actions, ranked by searches affected
1. shadow run (188 searches): rename title or add synonyms at /docs/concepts/shadow-copy (retitle) plus a new shadow run section
2. lock risk (121 searches): rename title or add synonyms at /docs/lock-risk (add thresholds)
3. mysql 8 support (97 searches): write page at /docs/databases/mysql (new)
4. github actions (77 searches): write page at /docs/ci/github-actions (new)
5. docker image (73 searches): write page at /docs/install#docker (new section)
6. ci (64 searches): add search keyword at /docs/ci/github-actions
7. dry run (61 searches): add redirect at /docs/plan (new) with 'dry-run' alias and deprecation note
8. approval workflow (52 searches): rename title or add synonyms at /docs/cloud/approvals
9. audit log export (47 searches): write page at /docs/cloud/audit-log#export (page existence not verified)
10. baseline existing database (45 searches): write page at /docs/migrate-from-flyway (new)

Next in line, not in the top 10: flyway migrate (39), error E1042 (33), timeout (31). Dominant cluster by volume: concepts and features (530 searches, 31.7%). If the CI queries are read together, "github actions" plus "ci" is 141 searches with 10 clicks in total.

## Method notes on merges
- No variants found, nothing merged. The lower-cased, trimmed export has 17 queries and 17 distinct merged queries. "github actions" and "ci" were kept separate because they are different strings; they share a target page.
- Ignored on purpose (four, with reason in the action table): lattice install, rollback, sqlite, lattice.yaml reference. All have click-through above the 40 percent guide.
