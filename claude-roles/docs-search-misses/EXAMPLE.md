# Example run: Search Misses

A recorded run of `/docs-search-misses` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Compare search misses across two periods: data/docs-search-queries.csv is the current period, signals/search-queries-previous-30-days.csv the previous one, signals/search-fixes-shipped.md says what changed. Pages are in docs/.

## The result

# Search misses report, 2026-12-30

> Lattice and all data here are made up (sample project). Queries, counts and the Algolia setup come from the sample files, not a real product.

Run type: comparison (a previous period exists: `signals/search-queries-previous-30-days.csv`). Inputs: `data/docs-search-queries.csv` (current), `signals/search-queries-previous-30-days.csv` (previous), `signals/search-fixes-shipped.md` (changes), `docs/` pages, `docs-site.md` (search is Algolia DocSearch, default ranking, no synonyms).

## 1. Metric definitions
- **Miss rate** = zero-result searches / total searches. The export has a `zero_results` count per query, used as is.
- **No-click rate** = no-click searches / total searches. The export has click counts, not per-search flags, so I assume at most one click per search and compute no-click searches = searches - clicks (not below zero). **The rate is approximate** (real clicks per search can exceed one, which would understate no-click searches).
- **Top 20 miss queries** = queries ranked by zero-result searches (volume). Only 12 current queries have zero results, so the list has fewer than 20 rows.
- **Normalisation (same for both periods):** lowercase; trim and collapse spaces; hyphens and punctuation compared as written, no merging across them; no stemming or synonyms. In practice the export is already per normalised query; I matched the two files by exact lowercase string after trimming. The query `DATABASE_URL` is matched as `database_url`. Variants such as `dry run` and `dry-run` would count as different queries (none appear in either file).
- **Bots and internal searches:** unknown. The exports do not say whether they were filtered. Numbers include whatever the export includes.
- **Coverage caveat:** the files list 25 (current) and 17 (previous) queries. It is unknown whether they are complete or top-N lists. A query absent from the previous file is called "new" only in that sense: not in the export.

## 2. Current vs previous period
Period dates are not stated in the files (the previous file is named "previous 30 days"; the current period length is unknown, so volumes may not be directly comparable; rates are).

| Metric | Previous | Current | Change |
|---|---|---|---|
| Total searches | 1283 | 1813 | +530 (41.3%) |
| Zero-result searches | 184 | 428 | +244 (132.6%) |
| Miss rate | 184/1283 = 14.34% | 428/1813 = 23.61% | +9.27 points (relative +64.6%) |
| No-click searches (approx) | 736 | 1084 | +348 |
| No-click rate (approx) | 736/1283 = 57.37% | 1084/1813 = 59.79% | +2.42 points |
| Distinct zero-result queries | 5 | 12 | +7 |

Sums: current searches = 412 + 188 + 160 + 121 + 97 + 90 + 84 + 77 + 73 + 64 + 61 + 52 + 47 + 45 + 39 + 33 + 31 + 28 + 24 + 22 + 19 + 14 + 12 + 11 + 9 = 1813; current zero-results = 77 + 73 + 61 + 47 + 39 + 33 + 28 + 24 + 14 + 12 + 11 + 9 = 428. Previous searches = 380 + 140 + 60 + 104 + 70 + 85 + 79 + 51 + 40 + 58 + 44 + 49 + 22 + 41 + 27 + 29 + 4 = 1283; previous zero-results = 51 + 40 + 44 + 22 + 27 = 184.

Check on the click data: every previous-period query has clicks of exactly half its searches (e.g. 190/380). That looks rounded or modelled, so treat the previous no-click rate as weak evidence.

### Top miss queries (zero results), current period
| # | Query | Searches now | Searches before | Change |
|---|---|---|---|---|
| 1 | github actions | 77 | 51 | +26 |
| 2 | docker image | 73 | 40 | +33 |
| 3 | dry run | 61 | 44 | +17 |
| 4 | audit log export | 47 | 22 | +25 |
| 5 | flyway migrate | 39 | 27 | +12 |
| 6 | error E1042 | 33 | not in previous export | new |
| 7 | arm64 mac | 28 | not in previous export | new |
| 8 | upgrade 0.9 to 1.0 | 24 | not in previous export | new |
| 9 | partial index rollback | 14 | not in previous export | new |
| 10 | mysql rds | 12 | not in previous export | new |
| 11 | soc 2 audit log | 11 | not in previous export | new |
| 12 | approver notification | 9 | not in previous export | new |

### Low-click queries that returned results (no-click problems), current period
Queries with results, at least 20 searches, and an approximate no-click rate of 60% or more.

| Query | Searches | Clicks | No-click (approx) | Previous no-click |
|---|---|---|---|---|
| shadow run | 188 | 40 | 148/188 = 79% | 30/60 = 50% |
| lock risk | 121 | 30 | 91/121 = 75% | 52/104 = 50% |
| mysql 8 support | 97 | 12 | 85/97 = 88% | 35/70 = 50% |
| ci | 64 | 10 | 54/64 = 84% | 29/58 = 50% |
| baseline existing database | 45 | 9 | 36/45 = 80% | 21/41 = 51% |
| approval workflow | 52 | 18 | 34/52 = 65% | 25/49 = 51% |
| timeout | 31 | 5 | 26/31 = 84% | 15/29 = 52% |

## 3. Resolved, new and recurring (zero-result queries)
**Resolved (0):** none. All 5 previously missing queries are still missing.

**Recurring (5):** audit log export, docker image, dry run, flyway migrate, github actions. Their zero-result searches rose from 184 to 297.

**New (7):** approver notification, arm64 mac, error E1042, mysql rds, partial index rollback, soc 2 audit log, upgrade 0.9 to 1.0. Together 131 searches (131/428 = 31% of current misses). Check: recurring 297 + new 131 = 428.

## 4. Fix verification
Fixes shipped (from `signals/search-fixes-shipped.md`) and what the numbers show. "Landed in the index" cannot be checked: I have no access to the Algolia index, only the page front matter dates, so index status is **not verified**.

| Target query | Fix shipped | Page date in repo | Result | Worked? |
|---|---|---|---|---|
| shadow run | 2026-10-05 rewrote `/docs/concepts/shadow-copy` | `last_updated: 2026-10-05` | Searches 60 to 188; no-click 50% to 79%. Not a zero-result query. The page text says "shadow copy" and never uses the phrase "shadow run" (only the changelog does). | **No** (demand grew, clicks fell) |
| lock risk | 2026-10-05 rewrote `/docs/lock-risk` | `last_updated: 2026-10-05` | Searches 104 to 121; no-click 50% to 75%. Page is short (one paragraph). | **No** (no-click rose) |
| approval workflow | 2026-09-20 added Cloud approvals page | `last_updated: 2026-09-20` | Query has results (not zero). Searches 49 to 52; no-click 51% to 65%. Related new misses: `approver notification` (9). | **Partly**: it no longer returns zero results, but clicks are weak |
| github actions, docker image, dry run, audit log export, flyway migrate | Nothing done (per the file) | n/a | All five still zero-result, volumes up | **No fix, still missing** |

Caveat: the 10-05 fixes may have been live for only part of the current period (period dates unknown), so a before/after on those queries is indicative only.

## 5. New misses: classification, owner and fix
Owners follow `signals/team.md` (Docs writes, Product answers behaviour, Support tickets, Engineering reviews code samples). Capacity: 12 writing hours per week, 4 review hours.

| Query | Searches | Class | Evidence in `docs/` | Owner | Fix |
|---|---|---|---|---|---|
| error E1042 | 33 | content gap | No page lists error codes | Product (meaning), then Docs | Confirm what E1042 is; add an error reference page |
| arm64 mac | 28 | content gap | `install.md` has no platform table (to confirm) | Product, then Docs | Add supported platforms to install |
| upgrade 0.9 to 1.0 | 24 | content gap | No upgrade page; Lattice 1.0 ships in six weeks | Docs (Product for breaking changes) | Write an upgrade guide before 1.0 |
| partial index rollback | 14 | content gap | `rollback.md` exists, nothing on indexes | Product, then Docs | Add behaviour note to rollback |
| mysql rds | 12 | content gap | `mysql.md` is brief; no hosting notes | Docs with Engineering review | Add managed MySQL (RDS) section |
| soc 2 audit log | 11 | wording gap | `cloud/audit-log.md` exists, no "SOC 2" wording | Docs (Product to confirm claims) | Add compliance wording only if Product confirms; link with `audit log export` fix |
| approver notification | 9 | content gap | `cloud/approvals.md` does not mention notifications | Product, then Docs | Document notification behaviour |

Recurring misses (planned fix, status "not shipped"):

| Query | Searches | Class | Evidence | Owner | Planned fix | Status |
|---|---|---|---|---|---|---|
| github actions | 77 | content gap | No CI page; `docs/` has no mention | Docs + Engineering (sample) | Write a "Run in GitHub Actions" how-to | not shipped |
| docker image | 73 | content gap | No mention in `docs/` (also whether an image exists is for Product to confirm) | Product, then Docs | Confirm image exists; add page or state it is not offered | not shipped |
| dry run | 61 | wording gap | Feature is called shadow copy / plan; `signals/ai-questions.md` asks about `lattice dry-run` | Docs | Add "dry run" to shadow-copy title/intro and a synonym | not shipped |
| audit log export | 47 | wording gap or content gap | `cloud/audit-log.md` says "view in the dashboard"; export is not described | Product (does export exist?), then Docs | Confirm; add export section or note | not shipped |
| flyway migrate | 39 | content gap | `migrating.md` has two sentences, no Flyway | Docs | Add Flyway section to migrating guide | not shipped |

Search-config fixes (Docs, no content writing): add Algolia synonyms for `dry run` = shadow copy, `shadow run` = shadow copy, `ci` = github actions, `lattice.toml` = lattice.yaml. Note `quickstart.md` still says `lattice.toml` (the changelog says it was renamed to `lattice.yaml`), which likely explains the click problem on `lattice.toml` (19 searches, 4 clicks) and is an indexing/page accuracy problem for Docs to fix.

Other no-click flags: `mysql 8 support` (97 searches, 12 clicks); `mysql.md` says MySQL 5.7 only, so the page likely answers "no". Product to confirm MySQL 8 support, then Docs updates the page.

## 6. Thresholds (guidance; the owner confirms)
- Review when the miss rate rises by a third or more relative to the last period (previous 14.34%, so a review at 19.12% or higher). **Now 23.61%, a relative rise of 65%: threshold crossed.**
- Review when any single query has 50+ zero-result searches in a period, or any recurring miss grows by more than half.
- Review when the no-click rate rises by 5 points or more (now +2.4).
- Target: miss rate under 10% (guidance, not derived from data).

## 7. Next-week actions (fits 12 writing hours, 4 review hours; 1.0 ships in six weeks, quickstart first)
1. Docs (1 h): fix `lattice.toml` to `lattice.yaml` in `quickstart.md` and add Algolia synonyms listed above. Re-check the quickstart is findable.
2. Docs (3 h): "Run in GitHub Actions" how-to (77 misses plus `ci` low-click). Engineering review 1 h on the sample.
3. Docs (1 h): add "dry run" wording to the shadow-copy page; settle with Product whether `lattice dry-run` exists in 1.0.
4. Product (30 min): answer on E1042, arm64, MySQL 8, docker image, audit log export, approver notification.
5. Docs (3 h): draft the 0.9 to 1.0 upgrade guide skeleton.
6. Docs (2 h): Flyway section in `migrating.md`, MySQL RDS notes (with Engineering review 1 h).
7. Defer: audit log export and SOC 2 wording until Product confirms; Cloud approvals comes after the quickstart.

## 8. Tracking row for the next period
| Period | Total searches | Zero-result | Miss rate | No-click (approx) | No-click rate | Resolved | New | Recurring | Fixes shipped |
|---|---|---|---|---|---|---|---|---|---|
| Previous | 1283 | 184 | 14.34% | 736 | 57.37% | n/a | n/a | n/a | shadow-copy, lock-risk, approvals |
| Current | 1813 | 428 | 23.61% | 1084 | 59.79% | 0 | 7 | 5 | none listed |
| Next (fill in) | | | | | | | | | |

Schedule: run this report weekly (or every 30 days to match the exports), with the same normalisation and the same approximate no-click method.

## Not verified
- Period dates, bot/internal filtering, and whether the exports are complete are unknown.
- Whether fixes reached the Algolia index (no index access).
- Classification of content gaps relies on grepping `docs/`; product facts (E1042, arm64, docker, export, MySQL 8) are not confirmed.
