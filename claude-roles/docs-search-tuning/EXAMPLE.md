# Example run: Search Tuning

A recorded run of `/docs-search-tuning` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our docs search returns nothing for things people ask every day. Improve it, add synonyms, and tell me how to check it worked.

## The result

# Docs search tuning, Lattice (FICTIONAL sample data)

Date: 2026-12-29. Provider is unknown, so changes are generic with one worked Algolia example. The live site does not exist, so no query was run against a search box. "Before" comes from the 30-day export (searches, clicks, zero_results). Top-3 URLs: not captured.

Export totals (computed): 1,674 searches, 330 zero-result searches, zero-result rate 330 / 1,674 = 19.7%. Click rate = result_clicks / searches.

## 1. Test set (30 queries)
Rows 1 to 17 are the full export. Rows 18 to 30 are ticket phrases not in the export, so "before: not recorded".

| # | Query | Before (searches, clicks, zero) | Diagnosis | Change | Expected after |
|---|-------|------------------------------|-----------|--------|----------------|
| 1 | lattice install | 412, 380, 0 (92% click) | works | none | unchanged |
| 2 | shadow run | 188, 40, 0 (21%) | wording differs: concept page is titled "Shadow copy", command is `lattice shadow run` | retitle page "Shadow run and lock risk"; one-way synonym shadow run to shadow copy | click rate above 21% (target, not a promise) |
| 3 | rollback | 160, 95, 0 (59%) | works | none | unchanged |
| 4 | lock risk | 121, 30, 0 (25%) | page exists but does not answer; feedback "what number is too high?" | add a threshold explanation (content fix) | clicks up after content change |
| 5 | mysql 8 support | 97, 12, 0 (12%) | wording and content: MySQL 8.0 moved to stable in #498 but notes page is Postgres-centred (ticket 3) | add "MySQL 8.0 (stable)" heading and keywords; synonym mysql 8 and mysql 8.0 | click rate up |
| 6 | sqlite | 90, 41, 0 (46%) | page exists; "beta" wording unclear (ticket 14) | title "SQLite (beta)", first paragraph states what beta means | click rate up |
| 7 | lattice.yaml reference | 84, 70, 0 (83%) | works | none | unchanged |
| 8 | github actions | 77, 0, 77 | no matching page | create /docs/ci/github-actions | results appear |
| 9 | docker image | 73, 0, 73 | no matching page (image added in #515) | create /docs/docker | results appear |
| 10 | ci | 64, 10, 0 (16%) | ambiguous short query, no CI hub | one-way synonym ci to github actions, continuous integration (not to GitLab or others) | CI page ranks first |
| 11 | dry run | 61, 0, 61 | no page mentions the old name; `lattice dry-run` is deprecated, use `lattice plan` (#502) | add keyword "dry run" and "dry-run (deprecated)" to the plan page; one-way synonym dry run to plan | plan page appears |
| 12 | approval workflow | 52, 18, 0 (35%) | page titled "Approvals"; notifications unanswered (feedback) | add keyword "approval workflow" and a notification section | click rate up |
| 13 | audit log export | 47, 0, 47 | page "Audit log" has no export text; export (CSV, JSON) added in #518 | add "Audit log export" section, retitle page | results appear |
| 14 | baseline existing database | 45, 9, 0 (20%) | page /docs/migrating is an orphan and not titled in user wording | retitle "Baseline an existing database", add to sidebar | click rate up |
| 15 | flyway migrate | 39, 0, 39 | no page uses the brand name | add keywords flyway, liquibase, alembic to the baseline page (names from the brief; behaviour not claimed) | baseline page appears |
| 16 | error E1042 | 33, 0, 33 | error string not indexed, no page (meaning of E1042 is not in the sample files, owner must supply) | create errors page, index codes as exact strings | exact match first |
| 17 | timeout | 31, 5, 0 (16%) | config page does not document it (feedback); setting is `apply.timeout`, default 5m in rc1 (#509) | document `apply.timeout` in the config page; keyword timeout | click rate up |
| 18 | --driver flag | before: not recorded | stale: flag renamed to --db (#491) | add "--driver (renamed to --db)" to CLI reference keywords | CLI page first |
| 19 | lattice.toml | not recorded | stale: format is now lattice.yaml (#490) | add "lattice.toml" keyword to config page and migration note, `lattice config migrate` | config or upgrade page |
| 20 | apple silicon install | not recorded | page lacks arm64 text (feedback) | add section and keywords apple silicon, arm64, m1 | install page |
| 21 | arm64 mac | not recorded | same as 20 | same synonym group as 20 | install page |
| 22 | DATABASE_URL | not recorded | three pages disagree (ticket 12) | one canonical page /docs/reference/env, demote others | env page first |
| 23 | connection string | not recorded | quickstart step 3 sends reader away (feedback) | add exact string to quickstart; keyword | quickstart |
| 24 | apply timeout | not recorded | same as 17 | same | config page |
| 25 | partial index after rollback | not recorded | fixed in #505, rollback page does not say so | add note to rollback page | rollback page |
| 26 | mysql rds | not recorded | ticket 3 unanswered | add RDS section only after someone verifies it works (not verified) | mysql page |
| 27 | sqlite production | not recorded | beta wording | see row 6 | sqlite page |
| 28 | audit log soc 2 | not recorded | export exists (#518); SOC 2 use is not in sample files | keyword soc 2 only if the owner confirms the claim | audit log page |
| 29 | approvers notified | not recorded | unanswered (feedback) | see row 12 | approvals page |
| 30 | baseline flyway | not recorded | see rows 14 and 15 | same | baseline page |

Failures needing a change: 27 of 30 (rows 1, 3 and 7 work; rows 21, 24, 27, 29 and 30 repeat the change of an earlier row). No failure is left without a diagnosis.

## 2. Synonym list (one-way unless stated)
- dry run to plan (not reversed, because `plan` is a different concept and dry-run is being removed in 1.2, #502).
- shadow run to shadow copy (not reversed: the command and the concept page are different things).
- ci to github actions, continuous integration (not merged with gitlab or other CI products, because those are distinct pages that do not exist).
- mysql 8, mysql 8.0 (two-way, same product version).
- apple silicon, arm64, m1 (two-way, same platform).
- connection string, database url, DATABASE_URL (two-way) only after the single canonical page exists.
Not added: baseline and flyway (distinct concepts: baseline is an action, Flyway is a competitor tool), sqlite and beta.

## 3. Title and front matter changes
| Page | New title | keywords front matter |
|------|-----------|-----------------------|
| /docs/concepts/shadow-copy | Shadow run and lock risk | shadow run, shadow copy, lock risk |
| /docs/cloud/audit-log | Audit log export | audit log export, csv, json |
| /docs/migrating | Baseline an existing database | baseline, flyway, liquibase, alembic |
| /docs/sqlite | SQLite (beta) | sqlite, beta |
| /docs/reference/config | Config reference | lattice.yaml, lattice.toml, apply.timeout, timeout |
| /docs/reference/cli | CLI reference | --db, --driver, dry-run |
| new pages | GitHub Actions, Docker, Errors and E-codes | github actions, docker image, E1042 (exact) |

## 4. Ranking guidance
- Boost titles of quickstart and reference pages; demote /docs/changelog and any old-version pages.
- Index error codes and flag names as exact strings (no stemming or splitting on the dash in --db).
- Prefer the canonical page for env vars.
- Worked example in Algolia format (synonym types and JSON verified at https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/):
```json
[
  {"objectID": "dry-run-to-plan", "type": "oneWaySynonym", "input": "dry run", "synonyms": ["plan"]},
  {"objectID": "shadow-run-to-copy", "type": "oneWaySynonym", "input": "shadow run", "synonyms": ["shadow copy"]},
  {"objectID": "ci-to-gha", "type": "oneWaySynonym", "input": "ci", "synonyms": ["github actions", "continuous integration"]},
  {"objectID": "mysql-8", "type": "synonym", "synonyms": ["mysql 8", "mysql 8.0"]},
  {"objectID": "apple-silicon", "type": "synonym", "synonyms": ["apple silicon", "arm64", "m1"]}
]
```
Algolia caveat from the same page: synonyms do not recognise plurals, and special characters such as hyphens need `separatorsToIndex`. Field names for other providers (Pagefind, Typesense, Mintlify, Lunr) are not verified here; the generic change list above applies to them.

## 5. Monitoring
- Weekly: export zero-result queries, sort by searches, assign an owner to the top 5.
- Review trigger (proposed, owner to confirm): zero-result rate above 19.7% baseline plus one third, or any new zero-result query above 30 searches a week.
- After each release: re-run the 30-query set.

## 6. Verification status
Not run. No live search box exists for the fictional site. After the changes ship, re-run all 30 queries, record the top 3 URLs and the click rate over the next 30 days. The "expected after" column is an expectation and not a ranking promise.
