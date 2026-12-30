# Example run: Search Misses

A recorded run of `/docs-search-misses` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Start tracking docs search misses so we can see whether search gets better. Give me the first report and a routine.

## The result

# Search misses report: baseline (FICTIONAL sample data)

Date: 2026-12-29. Period: the 30-day sample export. No previous period exists, so this is the baseline and no previous period was created.

## 1. Metric definitions
- Miss rate = zero-result searches / total searches.
- No-click rate = searches with no click / total searches. The export gives click counts per query, not per-search flags, so the assumption is at most one click per search, and no-click searches = searches minus clicks (not below zero). The no-click rate is therefore approximate. It includes zero-result searches, which cannot get a click.
- Top miss queries by volume: every query below, sorted by no-click searches (the export has only 17 queries, fewer than 20).

## 2. Normalisation method (use the same every period)
Lowercase; trim; collapse repeated spaces; treat hyphens and underscores as spaces ("dry-run" and "dry run" are one query); keep digits and dots ("lattice.yaml", "E1042" becomes "e1042"); no stemming; no spelling correction. The sample export is already normalised this way (every query is lowercase except "error E1042", which the next run should lower-case). Bots and internal searches: the export has no flag, so whether they are filtered is unknown. Counts may include team searches.

## 3. Current period, computed
- Total searches: 1,674. Total clicks: 710. Zero-result searches: 330.
- Miss rate: 330 / 1,674 = 0.1971 = **19.71%**.
- No-click searches: sum over queries of (searches - clicks) = 964. No-click rate: 964 / 1,674 = 0.5759 = **57.59% (approximate)**.
| # | Query | Searches | Clicks | Zero results | No-click searches (approx) | No-click rate (approx) |
|---|-------|----------|--------|--------------|----------------------------|------------------------|
| 1 | shadow run | 188 | 40 | 0 | 148 = 188 - 40 | 78.7% |
| 2 | lock risk | 121 | 30 | 0 | 91 = 121 - 30 | 75.2% |
| 3 | mysql 8 support | 97 | 12 | 0 | 85 = 97 - 12 | 87.6% |
| 4 | github actions | 77 | 0 | 77 | 77 = 77 - 0 (zero results) | 100.0% |
| 5 | docker image | 73 | 0 | 73 | 73 = 73 - 0 (zero results) | 100.0% |
| 6 | rollback | 160 | 95 | 0 | 65 = 160 - 95 | 40.6% |
| 7 | dry run | 61 | 0 | 61 | 61 = 61 - 0 (zero results) | 100.0% |
| 8 | ci | 64 | 10 | 0 | 54 = 64 - 10 | 84.4% |
| 9 | sqlite | 90 | 41 | 0 | 49 = 90 - 41 | 54.4% |
| 10 | audit log export | 47 | 0 | 47 | 47 = 47 - 0 (zero results) | 100.0% |
| 11 | flyway migrate | 39 | 0 | 39 | 39 = 39 - 0 (zero results) | 100.0% |
| 12 | baseline existing database | 45 | 9 | 0 | 36 = 45 - 9 | 80.0% |
| 13 | approval workflow | 52 | 18 | 0 | 34 = 52 - 18 | 65.4% |
| 14 | error E1042 | 33 | 0 | 33 | 33 = 33 - 0 (zero results) | 100.0% |
| 15 | lattice install | 412 | 380 | 0 | 32 = 412 - 380 | 7.8% |
| 16 | timeout | 31 | 5 | 0 | 26 = 31 - 5 | 83.9% |
| 17 | lattice.yaml reference | 84 | 70 | 0 | 14 = 84 - 70 | 16.7% |

## 4. Comparison with the previous period
Not available: there is no previous period, so there are no resolved, new or recurring lists. All 14 queries with zero results or a no-click rate above 50% are labelled **baseline misses**: the 6 zero-result queries (github actions, docker image, dry run, audit log export, flyway migrate, error E1042) and the high no-click ones (shadow run, lock risk, mysql 8 support, ci, sqlite, baseline existing database, approval workflow, timeout). Rate change: not available.

## 5. Fix status and classification (each baseline miss has a planned fix; none shipped)
| Query | Class | Owner | Planned fix | Status |
|-------|-------|-------|-------------|--------|
| shadow run | wording gap | Docs lead | retitle concept page 'Shadow run and lock risk'; synonym shadow run to shadow copy | not shipped |
| lock risk | content gap (page exists, no answer on how to read it) | Docs lead + Product | add guidance on reading the figure | not shipped |
| mysql 8 support | wording gap + content gap | Docs lead | label MySQL 8.0 stable (#498); add RDS note after verification | not shipped |
| github actions | content gap | Docs lead | create /docs/ci/github-actions | not shipped |
| docker image | content gap | Docs lead | create /docs/docker (image from #515) | not shipped |
| dry run | wording gap (command is deprecated, no page mentions it) | Docs lead | deprecations page; synonym dry run to plan | not shipped |
| ci | wording gap (ambiguous short query) | Docs lead | one-way synonym ci to github actions after the page exists | not shipped |
| sqlite | wording gap | Docs lead | define 'beta' in the first paragraph | not shipped |
| audit log export | content gap (page lacks export text; #518) | Docs lead | add export section | not shipped |
| flyway migrate | wording gap (competitor name) | Docs lead | add keywords flyway, liquibase, alembic to the baseline page | not shipped |
| baseline existing database | indexing/navigation problem (orphan page) | Docs lead | retitle and link from sidebar | not shipped |
| approval workflow | content gap | Docs lead + Product | document notifications | not shipped |
| error E1042 | content gap + indexing (exact code string) | Docs lead + Product | create errors page; index codes as exact strings | not shipped |
| timeout | content gap | Docs lead | document apply.timeout (#509) | not shipped |

Fix verification: not applicable until a fix ships. After each fix, check that the query returns the page in the top 3 in the live index and that its zero count falls.

## 6. Thresholds (guidance; owner confirms)
- Review when the miss rate rises by a third from the last period (above 26.28% if the next period starts from 19.71%).
- Review any query with 30 or more zero-result searches in a month.
- Success goal (a goal, not a forecast): miss rate below the 19.71% baseline next period.

## 7. Actions for next week
1. Docs lead: publish or ship the planned fixes for the 6 zero-result queries first (they have 330 zero-result searches in total).
2. Ask engineering whether bots or team searches are filtered in the export.
3. Take the next 30-day export with the same columns and the same normalisation and fill the comparison.
4. Confirm the thresholds with the owner.

## 8. Tracking row for the next period
| Period | Searches | Zero-result | Miss rate | No-click (approx) | Top 3 misses | Fixes shipped |
|--------|----------|-------------|-----------|-------------------|--------------|---------------|
| sample 30 days (baseline) | 1,674 | 330 | 19.71% | 57.59% | github actions 77, docker image 73, dry run 61 | none |
| next 30 days | | | | | | |
