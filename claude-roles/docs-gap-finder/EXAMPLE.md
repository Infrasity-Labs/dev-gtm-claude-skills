# Example run: Gap Finder

A recorded run of `/docs-gap-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We ship Lattice 1.0 in six weeks. Audit the docs in ./docs against product-brief.md, using the files in ./data and the competitors in competitors.md. Tell me what is missing and why people stall before hello world.

## The result

# Docs Gap Finder: Lattice 1.0 pre-launch audit

Sample run on the lattice-docs-demo project. Lattice, its docs, tickets, searches and numbers are made up. The three competitor pages were opened live.

Date: 2026-12-30. Lattice 1.0 ships in six weeks. Request: find what is missing in `./docs` and why people stall before hello world.

## 1. Scope and sources opened

Opened and read in full (local):
- `docs/` (31 content pages plus `_sidebar.md`), `product-brief.md`, `competitors.md`, `README.md`
- `data/support-tickets.csv` (18 tickets), `data/docs-search-queries.csv` (25 queries, 1,813 searches), `data/docs-analytics.csv` (17 pages), `data/page-feedback.csv` (12 votes)

Opened live (web): the three competitor URLs in section 6.

Method notes:
- The inventory comes from the docs repo front matter (title, URL, last_updated). It is complete for the repo, but analytics cover only 17 of the 31 pages.
- Scoring rule (mine, stated so it can be challenged). Impact is 3 if the gap has 2 or more tickets/feedback items, or 50 or more searches. Impact is 2 if it has 1 ticket/feedback item, or 20 to 49 searches. Otherwise impact is 1. Severity is 3 if it blocks first success, 2 if it slows, 1 if cosmetic. Score = impact x severity. Ties break on ticket+feedback count, then search count.
- All counts below are computed from the CSVs. "Searches" are the `searches` column. "Zero" means `zero_results`.

Headline numbers (computed):
- 428 of 1,813 searches returned zero results (23.6%). Those come from 12 distinct queries, and every one of them is a topic with no page: github actions 77, docker image 73, dry run 61, audit log export 47, flyway migrate 39, error E1042 33, arm64 mac 28, upgrade 0.9 to 1.0 24, partial index rollback 14, mysql rds 12, soc 2 audit log 11, approver notification 9.
- 10 of 12 feedback votes are "down" (83.3%). 4 of the 5 quickstart votes are down.
- 18 of 18 tickets map to a gap below. 2 tickets say `(none found)` for the page visited.
- Funnel from analytics: quickstart 3,100 views, install 2,400, init 1,650, write-migration 1,180, run 760. Only 24.5% of quickstart views (760/3,100) reach `/docs/run`. Exit rates: quickstart 38%, init 31%, write-migration 44%. The write-migration page has the highest exit rate on the first-run path.

Why people stall before hello world (from the evidence):
1. The quickstart is for 0.9.2 and contradicts the `init` page and the actual tool (`--driver`, `lattice.toml`).
2. The connection string is described four different ways (`lattice.toml [db]`, `DATABASE_URL`, `MYSQL_URL`, `LATTICE_DB`), and the FAQ says "in the config file".
3. The install page lists Intel Mac and x86_64 Linux only, with a binary download only.
4. There is no CI or Docker path.

## 2. Page inventory

Built from repo front matter. Types are my classification. "In nav" is from `_sidebar.md`. Views are from `docs-analytics.csv` (n/a = page not in the file).

| URL | Title | Type | Last updated | In nav | Views |
| --- | --- | --- | --- | --- | --- |
| /docs | Welcome to Lattice | concept (landing) | 2026-09-02 | yes | n/a |
| /docs/quickstart | Quickstart | quickstart | 2026-08-14 | yes | 3100 |
| /docs/install | Install | how-to | 2026-07-21 | yes | 2400 |
| /docs/init | Init | how-to | 2026-09-02 | yes | 1650 |
| /docs/write-migration | Write a migration | how-to | 2026-06-30 | yes | 1180 |
| /docs/run | Run | how-to | 2026-09-02 | yes | 760 |
| /docs/rollback | Rollback | how-to | 2026-05-11 | yes | 402 |
| /docs/concepts | Concepts | concept (index) | 2026-09-02 | yes | n/a |
| /docs/concepts/shadow-copy | Shadow copy | concept | 2026-10-05 | no (via Concepts) | 330 |
| /docs/concepts/graph | Migration graph | concept | 2026-03-18 | no (via Concepts) | n/a |
| /docs/concepts/drivers | Drivers | concept | 2026-04-02 | no (via Concepts) | n/a |
| /docs/lock-risk | Lock risk | concept | 2026-10-05 | yes | 205 |
| /docs/reference | Reference | reference (index) | 2026-09-02 | yes | n/a |
| /docs/reference/cli | CLI reference | reference | 2026-09-02 | no (via Reference) | n/a |
| /docs/reference/config | Config reference | reference | 2026-06-12 | no (via Reference) | 640 |
| /docs/reference/env | Environment | reference | 2026-01-15 | no (via Reference) | n/a |
| /docs/reference/exit-codes | Exit codes | reference / troubleshooting | 2026-02-20 | no (via Reference) | 120 |
| /docs/postgres | PostgreSQL notes | how-to / reference | 2026-08-01 | yes | n/a |
| /docs/mysql | MySQL notes | how-to / reference | 2026-02-03 | yes | 210 |
| /docs/sqlite | SQLite (beta) | concept / reference | 2026-07-09 | yes | 150 |
| /docs/tips | Tips and tricks | how-to | 2025-11-30 | yes | n/a |
| /docs/faq | FAQ | troubleshooting | 2026-03-05 | yes | 260 |
| /docs/cloud | Lattice Cloud | concept (index) | 2026-09-20 | yes | n/a |
| /docs/cloud/approvals | Approvals | how-to | 2026-09-20 | no (via Cloud) | 180 |
| /docs/cloud/audit-log | Audit log | how-to | 2026-09-20 | no (via Cloud) | 95 |
| /docs/cloud/api | Cloud API | reference | 2026-08-28 | no (via Cloud) | n/a |
| /docs/internal-notes | Team structure notes | internal (not user docs) | 2026-01-08 | yes | n/a |
| /docs/changelog | Changelog | reference | 2026-10-30 | yes | 210 |
| /docs/roadmap | Roadmap | concept | 2026-05-01 | yes | n/a |
| /docs/community | Community | other | 2026-04-20 | yes | n/a |
| /docs/migrating | Migrating from other tools | how-to | 2026-03-05 | **no** (linked only from FAQ) | 48 |

There is no troubleshooting section, no CI page and no upgrade page. All pages are one to six lines long, so "thin" below means the page lacks steps, code or errors the job needs.

## 3. Job-to-page coverage

Jobs come from the brief (platforms, drivers, CI, errors, timeout, config, cloud, 1.0 changes), not from the nav.

| # | Job (in order) | Page | Status | Why |
| --- | --- | --- | --- | --- |
| 1 | Understand what Lattice does | /docs, /docs/concepts/shadow-copy | covered | Landing says plan, shadow copy, apply. |
| 2 | Install on macOS (Intel and Apple silicon), Linux x86_64 and arm64, Windows | /docs/install | thin | Lists macOS Intel, Linux x86_64, Windows only. Brief adds Apple silicon and Linux arm64. No download link or command. |
| 3 | Install via Docker image | none | missing | Brief: `ghcr.io/lattice-demo/lattice`. No page mentions it. |
| 4 | Create a project (`lattice init`) | /docs/quickstart vs /docs/init | contradicted | Quickstart: `init --driver postgres` creates `lattice.toml`. Init: writes `lattice.yaml`. |
| 5 | Set the connection string (PostgreSQL) | /docs/postgres, /docs/reference/env, /docs/quickstart, /docs/faq | contradicted | DATABASE_URL vs `LATTICE_DB` vs `lattice.toml [db]` vs "in the config file". |
| 6 | Connect MySQL 8.0 | /docs/mysql | contradicted | Page says 5.7 and `MYSQL_URL`. Brief: 8.0 since 0.9, `MYSQL_URL` removed. |
| 7 | Use SQLite beta | /docs/sqlite | thin | One sentence, no definition of beta. |
| 8 | Write the first migration | /docs/write-migration | thin | One PostgreSQL example, no multi-statement or MySQL note, no verification step. |
| 9 | Preview: plan, shadow copy, lock risk, estimated duration | /docs/concepts/shadow-copy, /docs/lock-risk, /docs/reference/cli | thin | Lock risk is "0 to 100" with no guidance. Duration estimate is not documented. |
| 10 | Shadow run and dry run (new in 1.0) | none (changelog one line) | missing | Brief: 1.0 adds "shadow run". |
| 11 | First apply and see success | /docs/run, /docs/quickstart | thin | No output sample beyond "1 migration applied", no failure output. |
| 12 | Change `apply.timeout` | /docs/reference/config | thin | Row says "How long to wait", no default (30s) or unit (seconds). |
| 13 | Run in CI, including GitHub Actions | none | missing | `lattice-demo/setup-lattice@v1` is not documented. |
| 14 | Roll back | /docs/rollback | thin | Says to write a reversing migration. Does not cover partial leftovers (index). |
| 15 | Adopt an existing database or Flyway history | /docs/migrating | thin | Two sentences, no baseline steps, not in nav. |
| 16 | Upgrade 0.9 to 1.0 (toml to yaml, `--driver` removed) | /docs/changelog | thin | 3 lines, no migration steps, no `lattice.toml` conversion. |
| 17 | Troubleshoot errors (E1042 and others) | /docs/reference/exit-codes | missing | Table has codes 0, 1 and 2 only. E1042 appears nowhere. |
| 18 | Secure and govern with Cloud: approvals, notifications, audit export | /docs/cloud/approvals, /docs/cloud/audit-log | thin | No notification (email, Slack) info, no CSV export. |

Status counts (computed from the table): covered 1, thin 10, contradicted 3, missing 4. That is 18 jobs.

## 4. Ranked gap table

Evidence quotes are raw wording from the files. Ticket IDs are from `support-tickets.csv`. FB = `page-feedback.csv`. Q = `docs-search-queries.csv` as searches/clicks/zero.

| Rank | Gap | Status | Evidence | Impact | Severity | Score |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Quickstart is for 0.9.2 and contradicts init (`--driver`, `lattice.toml`) | contradicted | Tickets 1 "no such flag --driver on 0.9.2"; 7 "init created lattice.yaml but the quickstart shows lattice.toml." FB (down) "step 2 flag does not exist" and "lattice.toml never created, it made a yaml". Q "lattice.toml" 19/4/0. Analytics: quickstart exit 38%. Atlas page (6) shows a numbered install, schema, apply flow. | 3 | 3 | 9 |
| 2 | MySQL page says 5.7 and `MYSQL_URL`; 8.0 is supported | contradicted | Tickets 3 "Does shadow copy work with MySQL 8.0 on RDS? Docs only mention Postgres."; 18 "Is MySQL 8 supported? MySQL page says 5.7." FB "is 8.0 supported? this says 5.7". Q "mysql 8 support" 97/12/0, "mysql rds" 12/0/12. Analytics: mysql exit 48%. | 3 | 3 | 9 |
| 3 | No Apple silicon / Linux arm64 install path | thin | Ticket 11 "Quickstart step 3 fails on Apple silicon, wrong binary linked." FB "no arm64 mac instructions". Q "arm64 mac" 28/0/28. Atlas page lists macOS and Linux ARM 64 downloads. Linux arm64: judgment only (no data). | 3 | 3 | 9 |
| 4 | Connection string documented four ways | contradicted | Ticket 12 "Where do I set DATABASE_URL? Three pages say different things." FB "took 30 minutes, got lost at connection string". Q "DATABASE_URL" 22/15/0. Pages: postgres, env (`LATTICE_DB`, deprecated), mysql (`MYSQL_URL`, removed), quickstart (`lattice.toml`). | 3 | 3 | 9 |
| 5 | No GitHub Actions / CI page | missing | Tickets 2 "How do I run this in GitHub Actions? Could not find a page."; 16 "GitHub Actions example please. We use setup actions for everything else." Q "github actions" 77/0/77, "ci" 64/10/0. Atlas page documents `ariga/setup-atlas`. | 3 | 2 | 6 |
| 6 | SQLite "beta" undefined | thin | Ticket 14 "Beta wording is unclear."; FB "what does beta mean for production?". Q "sqlite" 90/41/0. Analytics: 25s average, 66% exit. | 3 | 2 | 6 |
| 7 | Approver notification (email and Slack) not documented | thin | Ticket 13 "How do approvers get notified in Lattice Cloud?"; FB "how are approvers notified". Q "approval workflow" 52/18/0, "approver notification" 9/0/9. Analytics: approvals exit 52%. | 3 | 2 | 6 |
| 8 | E1042 (lock held) not documented | missing | Tickets 5 "Error E1042 on apply. What does it mean?"; 17 "E1042 again. Searched the docs, nothing." Q "error E1042" 33/0/33. Analytics: exit-codes exit 70%. Liquibase landing has a Troubleshoot link. | 3 | 2 | 6 |
| 9 | `apply.timeout` default and unit not documented | thin | Ticket 4 "Migration timed out after 30s, where do I change the timeout?"; FB "timeout not documented". Q "timeout" 31/5/0. | 3 | 2 | 6 |
| 10 | Rollback leaves partial index; no guidance | thin | Ticket 10 "Rollback ran but left a partial index. Is that expected?"; FB "left an index behind". Q "partial index rollback" 14/0/14. | 3 | 2 | 6 |
| 11 | Lock risk: no thresholds, no duration estimate | thin | FB "what number is too high?". Q "lock risk" 121/30/0. Analytics: lock-risk exit 41%, the page is the end of the first-run path. | 3 | 2 | 6 |
| 12 | Baseline an existing DB / Flyway; page hidden from nav | thin | Ticket 6 "I already have 200 Flyway migrations. How do I baseline?" Q "baseline existing database" 45/9/0, "flyway migrate" 39/0/39. Analytics: migrating 48 views, 58% exit. Atlas page links "Import an Existing Database"; Flyway landing lists a Baseline command. | 3 | 2 | 6 |
| 13 | No Docker image docs | missing | Ticket 8 "Is there a docker image? Docs say download binary only." Q "docker image" 73/0/73. Atlas and Flyway landing pages both mention Docker. | 3 | 2 | 6 |
| 14 | No audit log CSV export / SOC 2 | thin | Ticket 9 "How do I export the audit log for SOC 2?" Q "audit log export" 47/0/47, "soc 2 audit log" 11/0/11. Analytics: audit-log 61% exit, 40s. | 3 | 2 | 6 |
| 15 | No 0.9 to 1.0 upgrade guide | thin | Ticket 15 "Upgraded to the 1.0 release candidate and lattice.toml is ignored. Is there an upgrade guide?" Q "upgrade 0.9 to 1.0" 24/0/24, "lattice.toml" 19/4/0. Analytics: changelog 71% exit. Liquibase landing has an "Upgrade guide" for 5.x users. | 2 | 3 | 6 |
| 16 | Shadow run and dry run undocumented | missing | Q "shadow run" 188/40/0, "dry run" 61/0/61. No ticket or feedback. Changelog has one line. | 3 | 2 | 6 |
| 17 | Cloud API has 2 endpoints and no examples | thin | Judgment only. No supporting signal in the data. | 1 | 1 | 1 |
| 18 | `internal-notes` ("Do not share outside the company") is in the public sidebar | n/a | Judgment only. The page says "Internal... Do not share outside the company." and `_sidebar.md` links it. Remove it from the live site. | 1 | 1 | 1 |

Impact 1 for rows 17 and 18 is by the rule, but row 18 is cheap and should be fixed regardless of rank.

## 5. Top 5 gap briefs

**1. Rewrite `/docs/quickstart` for 1.0**
- Page: fix `/docs/quickstart` (it says Version 0.9.2). Align it with `/docs/init`.
- Reader: a backend engineer on a new machine running their first migration.
- Single task: go from install to "1 migration applied" on PostgreSQL with `lattice init`, `lattice.yaml` and `DATABASE_URL`, with no `--driver` flag.
- Evidence: tickets 1 and 7; two down votes ("step 2 flag does not exist", "lattice.toml never created, it made a yaml"); "lattice.toml" 19 searches; quickstart is the top page at 3,100 views and 38% exit. Note: 1.0 removes `--driver` and renames the config, so write for 1.0 and say which version each step applies to.
- Effort: S.

**2. Fix `/docs/mysql` and cover MySQL 8.0**
- Page: fix `/docs/mysql` (and mention 8.0 and RDS in `/docs/concepts/shadow-copy`).
- Reader: a backend engineer or platform lead on MySQL 5.7 or 8.0, including RDS.
- Single task: connect Lattice to MySQL 8.0 with `DATABASE_URL`, and know the limits (no transactional DDL, shadow copy behaviour).
- Evidence: tickets 3 and 18; one down vote; "mysql 8 support" 97 searches with 12 clicks; "mysql rds" 12 zero results; page exit 48%.
- Effort: S.

**3. Add Apple silicon and Linux arm64 to `/docs/install`**
- Page: fix `/docs/install` (replace the "download from the releases page" line with per-platform downloads and the Docker command, see gap 13).
- Reader: an engineer on an M-series Mac or an arm64 Linux host or CI runner.
- Single task: install the correct binary and confirm with `lattice version`.
- Evidence: ticket 11, one down vote, "arm64 mac" 28 searches with 28 zero. The Atlas page lists macOS and Linux ARM 64 and AMD 64 downloads separately.
- Effort: S.

**4. One page for the connection string**
- Page: fix `/docs/reference/env`, `/docs/postgres`, `/docs/mysql`, `/docs/faq` and `/docs/quickstart`, or create a single canonical section in `/docs/reference/config` and link to it from the others.
- Reader: a first-time user wiring a database.
- Single task: set `DATABASE_URL` for any driver, and know that `LATTICE_DB` is deprecated and `MYSQL_URL` is removed.
- Evidence: ticket 12; one down vote ("took 30 minutes, got lost at connection string"); "DATABASE_URL" 22 searches; contradictions across 5 pages. The Atlas page uses `export DATABASE_URL=...` per database.
- Effort: M.

**5. Create `/docs/ci/github-actions`**
- Page: create a CI how-to (GitHub Actions first), linked from the quickstart and sidebar.
- Reader: a backend or platform engineer adding Lattice to a pipeline.
- Single task: run plan and apply in a GitHub Actions workflow using `lattice-demo/setup-lattice@v1`, with `DATABASE_URL` from a secret.
- Evidence: tickets 2 and 16; "github actions" 77 searches with 77 zero; "ci" 64 searches with 10 clicks. The Atlas page documents `ariga/setup-atlas@v0` in its install step.
- Effort: M.

## 6. Competitor URLs opened

All three were opened during this run. Claims here come only from the page text I read.

- https://atlasgo.io/getting-started: opened in full. I read the first 300 lines of 1,574 in detail and scanned the headings for the rest (steps 1 to 6, "Next Step: Set Up CI/CD", "What's Next?"). It has install via script, Homebrew, Docker and Windows. It has separate macOS and Linux AMD 64 and ARM 64 downloads. It documents a GitHub Actions setup action (`ariga/setup-atlas@v0`) and `DATABASE_URL`. It has a "Lint the migration" step and links to "Import an Existing Database".
- https://documentation.red-gate.com/flyway: opened. This is a landing page (page last updated 26 June 2026). It lists commands including Baseline, Undo, Validate, Repair and Check. It says the command line runs on Windows, macOS and Linux and is available on docker and in CI/CD. It links to a supported-databases page.
- https://docs.liquibase.com/: opened. This is a landing page ("Liquibase Secure 6.0 documentation"). It has "Coming from 5.x?" with an Upgrade guide link, plus "Roll back a change", CI/CD pipeline, Troubleshoot, Release notes and Command reference links, and an llms.txt link.

## 7. Not verified

- Only the top-level page was read on each competitor site. I did not open the Flyway baseline or undo pages, the Liquibase upgrade, rollback or troubleshoot pages, or the Atlas pages linked from "What's Next?". I did not check how their baseline or rollback pages teach those jobs, only that the landing pages link to them. Linux ARM and Windows install details at Atlas are from the download list on that page and were not tested.
- For the Atlas page I read lines 1-300 in detail. Lines 301-1574 I saw only as headings and keyword matches (baseline, lint, rollback). I did not read the CI/CD section text.
- Product-brief facts (Docker image on ghcr.io, `setup-lattice@v1`, E1042 meaning, 30s default timeout, `lattice.yaml` rename) were taken from the brief and not checked against a binary or registry. Lattice is a sample product.
- Ticket 1 says the `--driver` error appears on 0.9.2, while the brief says 1.0 removes the flag. I did not resolve which version removed it. Gap 1 holds either way, since the quickstart and init pages disagree.
- Analytics cover 17 of 31 pages, so "n/a" views do not mean zero traffic.
- Linux arm64 as a gap (gap 3), the Cloud API gap and the `internal-notes` gap are judgment only. No data covers them.
- The impact and severity scores follow the rule in section 1. They are my judgment and not a measured value.
