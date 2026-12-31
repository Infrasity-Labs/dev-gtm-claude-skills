# Example run: Search Logs

A recorded run of `/docs-search-logs` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What are people searching for in our docs? Which searches return nothing, and what should we write or rename? The search export is data/docs-search-queries.csv and the pages are in docs/.

## The result

# Search logs report, 2026-12-30

Lattice and all its data (search export, docs, product facts) are made up sample data. Nothing here describes a real product.

## 1. Data summary
- Source: `data/docs-search-queries.csv`; 25 rows (26 lines with header), columns: query, searches, result_clicks, zero_results.
- Totals (computed from the file): **1,813 searches, 729 result clicks (40% overall click-through), 428 zero-result searches (24%)**.
- Search platform per `docs-site.md`: Algolia DocSearch, default ranking, **no synonyms configured**.
- Caveats:
  - **Period covered is not stated** in the export, and **total sessions are unknown**, so there are only counts and per-query ratios, no per-session rates and no trend.
  - `zero_results` is a count of searches with no results. Where it is 0, I treat the query as returning results.
  - Clicks are per query only; I cannot tell which page was clicked. Where a query has results but a low click-through, the cause (wrong page, weak snippet) is inferred from the page text, not observed.
  - Page list: the live site is not real, so I used `docs/` and `docs/_sidebar.md`. "Migrating from other tools" is not in the sidebar, only linked from the FAQ.
  - No emails or IDs appear in the export; nothing masked.

## 2. Intent clusters
| Cluster | Queries | Searches | Share | Click-through | Zero-result searches |
|---|---|---|---|---|---|
| Install (install, CI, Docker, platforms, upgrade) | 6 | 678 | 37.4% | 58% | 202 |
| Concepts & commands (shadow run, rollback, lock risk, dry run) | 5 | 544 | 30.0% | 30% | 75 |
| Config & env | 5 | 201 | 11.1% | 51% | 0 |
| Databases & integrations | 3 | 199 | 11.0% | 27% | 12 |
| Cloud (approvals, audit log) | 4 | 119 | 6.6% | 15% | 67 |
| Comparisons with other tools | 1 | 39 | 2.2% | 0% | 39 |
| Error codes | 1 | 33 | 1.8% | 0% | 33 |
| **Total** | 25 | 1,813 | 100% | 40% | 428 |

Install dominates by volume, but 412 of its 678 searches are the healthy "lattice install" query (92% click-through). The **failing** volume is in the install-adjacent gaps (CI, Docker, arm64, upgrade: 266 searches, mostly zero results) and in concepts (shadow run / lock risk / dry run).

## 3. The four lists
### 3a. Zero-result queries (12 queries, 428 searches)
| Query | Searches | Page found |
|---|---|---|
| github actions | 77 | none |
| docker image | 73 | none |
| dry run | 61 | none titled this; `/docs/reference/cli` (`lattice plan` prints what would run) and `/docs/concepts/shadow-copy` cover it without the words "dry run" |
| audit log export | 47 | `/docs/cloud/audit-log` exists but only says "view it in the dashboard"; no export |
| flyway migrate | 39 | `/docs/migrating` exists, thin, does not name Flyway or any tool |
| error E1042 | 33 | none; `/docs/reference/exit-codes` lists only exit codes 0, 1, 2, no error codes |
| arm64 mac | 28 | `/docs/install` says "macOS (Intel)" only; no arm64 statement |
| upgrade 0.9 to 1.0 | 24 | none; `/docs/changelog` has 1.0.0-rc1 notes (renames and removals) but no upgrade steps |
| partial index rollback | 14 | none; `/docs/rollback` is generic, `/docs/mysql` mentions partial changes only |
| mysql rds | 12 | none |
| soc 2 audit log | 11 | `/docs/cloud/audit-log` (no compliance wording) |
| approver notification | 9 | `/docs/cloud/approvals` (no notification info) |

### 3b. High volume, low click-through (over 100 searches, under 40% clicks)
| Query | Searches | CTR | Page found |
|---|---|---|---|
| shadow run | 188 | 21% | `/docs/concepts/shadow-copy` titled "Shadow copy", not "shadow run" (the 1.0.0-rc1 changelog calls the feature "shadow run"); not in sidebar except under Concepts |
| lock risk | 121 | 25% | `/docs/lock-risk` title matches; page is short (score definition only), so users likely do not find what to do about a score |

Just under the guide (watch list, below 100 searches, CTR under 40%): mysql 8 support (97, 12%), ci (64, 16%), approval workflow (52, 35%), baseline existing database (45, 20%), timeout (31, 16%), lattice.toml (19, 21%).
- mysql 8 support: `/docs/mysql` says "Lattice supports MySQL 5.7"; `product-brief.md` says 5.7 and 8.0 (8.0 added in 0.9). The docs contradict the brief.
- ci: no page.
- approval workflow: `/docs/cloud/approvals` found, title differs ("Approvals").
- baseline existing database: `/docs/migrating` (title does not use "baseline" or "existing database"; not in sidebar).
- timeout: `/docs/reference/config` has `apply.timeout` described only as "How long to wait".
- lattice.toml: old name; renamed to `lattice.yaml` in 1.0.0-rc1 (changelog). `/docs/quickstart` still tells users to create `lattice.toml` and use `init --driver`, which the changelog says is removed.

### 3c. Queries naming a competitor
| Query | Searches | Page found |
|---|---|---|
| flyway migrate | 39 | `/docs/migrating` (does not name Flyway); no Flyway-specific page |

Other tools in `competitors.md` (Atlas, Liquibase) do not appear in the export.

### 3d. Error codes and exact strings
| Query | Searches | Page found |
|---|---|---|
| error E1042 | 33 | none (no error-code list exists) |
| DATABASE_URL | 22 (68% CTR) | `/docs/reference/env` documents `LATTICE_DB`, not DATABASE_URL; `/docs/mysql` uses `MYSQL_URL`. Users click, but the page does not contain the string |
| lattice.toml | 19 (21%) | see 3b |
| lattice.yaml reference | 84 (83%) | `/docs/reference/config`, healthy |

## 4. Action table
| Query | Searches | Action | Target page | Reason |
|---|---|---|---|---|
| shadow run | 188 | Rename title / add synonyms | `/docs/concepts/shadow-copy`: retitle "Shadow copy (shadow run)", synonyms shadow run, dry run, preview | users use the changelog's term; 21% CTR |
| lock risk | 121 | Write page (expand) | `/docs/lock-risk`: how to read the score, what to change | title already matches; content too thin |
| mysql 8 support | 97 | Fix page + search keyword | `/docs/mysql`: state 5.7 and 8.0 (per brief; confirm with owner) | docs contradict brief; 12% CTR |
| github actions | 77 | Write page | new `/docs/ci/github-actions` | zero results, no page |
| docker image | 73 | Write page | new `/docs/install/docker` | zero results; **needs owner confirmation that an image exists** |
| ci | 64 | Write page | same CI page; add keyword "ci" | 16% CTR |
| dry run | 61 | Add synonyms | `/docs/reference/cli` (`lattice plan`) and shadow copy page | feature exists, words differ |
| approval workflow | 52 | Rename title / add synonyms | `/docs/cloud/approvals`: "Approvals (approval workflow)" | 35% CTR |
| audit log export | 47 | Write page (if feature exists) else add keyword | `/docs/cloud/audit-log` | **not verified that export exists** |
| baseline existing database | 45 | Rename title | `/docs/migrating`: "Migrating from other tools and baselining an existing database"; add to sidebar | 20% CTR; page is hidden |
| flyway migrate | 39 | Write page | new section/page `/docs/migrating/flyway` | competitor query, zero results |
| error E1042 | 33 | Write page | new `/docs/reference/error-codes`; **meaning of E1042 is not in the repo files I read, owner must supply** | exact string, no page |
| timeout | 31 | Add search keyword / expand | `/docs/reference/config` `apply.timeout` (units, default) | 16% CTR |
| arm64 mac | 28 | Add content | `/docs/install`: state arm64 support (**unknown, ask owner**) | zero results |
| upgrade 0.9 to 1.0 | 24 | Write page | new `/docs/upgrade-1-0` (toml to yaml, `--driver`) | zero results; facts exist in changelog |
| DATABASE_URL | 22 | Add search keyword | `/docs/reference/env`: mention DATABASE_URL is not used; use `LATTICE_DB` | users click but find no match |
| lattice.toml | 19 | Add redirect / keyword; fix quickstart | `/docs/reference/config`; `/docs/quickstart` | old name |
| partial index rollback | 14 | Write page / section | `/docs/rollback` | zero results, long tail |
| mysql rds | 12 | Add search keyword | `/docs/mysql` | long tail |
| soc 2 audit log | 11 | Add search keyword | `/docs/cloud/audit-log` | compliance wording absent; do not claim certification |
| approver notification | 9 | Add search keyword / ignore until feature confirmed | `/docs/cloud/approvals` | long tail |
| lattice install | 412 | Ignore | `/docs/install` | 92% CTR, working |
| rollback | 160 | Ignore | `/docs/rollback` | 59% CTR |
| sqlite | 90 | Ignore | `/docs/sqlite` | 46% CTR; page very thin but not failing |
| lattice.yaml reference | 84 | Ignore | `/docs/reference/config` | 83% CTR |

Ignored: the 4 healthy queries above (all are in the export; nothing was dropped). No variants were merged, so there is no long tail dropped.

## 5. Top 10 actions (by searches affected)
1. Shadow run: retitle and add synonyms, 188
2. Lock risk: expand page, 121
3. mysql 8 support: fix MySQL page, 97
4. github actions: new page, 77
5. docker image: new page (confirm image exists), 73
6. ci: new CI page and keyword, 64
7. dry run: synonyms to plan and shadow copy, 61
8. approval workflow: retitle approvals, 52
9. audit log export: confirm feature, write or add keyword, 47
10. baseline existing database: rename and add to sidebar, 45

The "Concepts & commands" cluster dominates failing searches by volume (544 searches, 30% CTR; shadow run, lock risk, dry run), and CI/Docker/Install gaps are second (zero-result 202). If measured by zero results alone, Install-related gaps lead (202 of 428).

## 6. Method notes
- Queries lower-cased and trimmed. The raw-to-merged map is identity for all 25 queries: **no variants found, nothing merged.** "DATABASE_URL" lower-cased is `database_url`; reported as the raw string for readability.
- Deliberately NOT merged: `lattice.toml` vs `lattice.yaml reference` (different intent: old name vs reference); `shadow run` vs `dry run` (users may mean the same thing, but the counts are kept separate; treated as synonyms in actions); `ci` vs `github actions`.
- Rates: CTR = result_clicks / searches; zero-result rate = zero_results / searches. Totals computed with a script over the CSV.
- Intent clusters were assigned by me; "error codes", "comparisons" are one-query clusters.
- Page checks used `docs/` files and the sidebar only; findability in the real search index was not tested (the site is fictional).
- Facts I could not verify: Docker image, arm64 support, audit-log export, approver notifications, meaning of E1042, MySQL 8 support (brief vs docs).
