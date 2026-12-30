# Example run: Nav Review

A recorded run of `/docs-nav-review` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Review our docs navigation. docs/_sidebar.md is the sidebar tree; usage data is in data/docs-analytics.csv and data/docs-search-queries.csv; tickets and feedback are in data/.

## The result

# Nav review - Lattice docs (2026-12-30)

Lattice, its docs and all data here are made up sample data. Nothing below describes a real product. Counts were computed from `docs/` and `data/`.

## 1. Current tree summary

Source: `docs/_sidebar.md` plus the `docs/` files. 31 pages (18 top-level files, 13 in `cloud/`, `concepts/`, `reference/`).

| Measure | Value | Flag |
| --- | --- | --- |
| Sidebar items, one flat level | 20 | **Over 12 children** |
| Depth | 2 (sidebar, then section index, then child page) | OK (limit 3) |
| Section indexes | Concepts (3 children), Reference (4), Lattice Cloud (3) | OK |
| Pages reachable only through an index page, not the sidebar | 10 (3 concepts, 4 reference, 3 cloud) | Hidden children |
| Orphans | `/docs/migrating` (not in sidebar; linked only from the FAQ) | **Orphan** |
| Internal page in public nav | `/docs/internal-notes` ("Do not share outside the company") | **Remove** |

Sidebar order (position = items scanned when reading top to bottom): 1 Welcome, 2 Quickstart, 3 Install, 4 Init, 5 Write a migration, 6 Run, 7 Rollback, 8 Concepts, 9 Lock risk, 10 Reference, 11 PostgreSQL notes, 12 MySQL notes, 13 SQLite (beta), 14 Tips and tricks, 15 FAQ, 16 Lattice Cloud, 17 Team structure notes, 18 Changelog, 19 Roadmap, 20 Community.

Page titles by section: Concepts: Shadow copy, Migration graph, Drivers. Reference: CLI reference, Config reference, Environment, Exit codes. Cloud: Approvals, Audit log, Cloud API.

## 2. Task test

**Counting rule (fixed before tracing):** start at docs home. One click is one link or one menu expand. Items scanned = sidebar or index entries read, top to bottom, until the target entry is found (an index page's links count from its first link). Status: **Found** = the page has the answer; **Partial** = right page, answer incomplete or contradicted elsewhere; **Dead end** = no page, or the page lacks the answer. A dead end has no click count that means "answered".

Evidence for the tasks: `data/support-tickets.csv`, `data/docs-search-queries.csv`, `data/page-feedback.csv`. Page contents were read in `docs/`.

### Before (current flat sidebar; the sidebar is always visible, so top-level pages cost 1 click)

| # | Task | Path | Clicks | Scanned | Result |
| --- | --- | --- | --- | --- | --- |
| 1 | Install Lattice | Install | 1 | 3 | Found |
| 2 | Install on Apple silicon (arm64 Mac) | Install | 1 | 3 | **Dead end**: page lists macOS (Intel) only |
| 3 | Run Lattice in GitHub Actions | no page | - | 20 | **Dead end**: no page exists |
| 4 | Set the connection string `DATABASE_URL` | PostgreSQL notes | 1 | 11 | Partial: found, but `reference/env` says `LATTICE_DB`, FAQ says "in the config file", `init` says either |
| 5 | Change the apply timeout | Reference > Config reference | 2 | 12 | Partial: `apply.timeout` listed, "How long to wait" - no unit or default |
| 6 | Look up error E1042 | Reference > Exit codes | 2 | 13 | **Dead end**: page has exit codes only, no E-codes |
| 7 | Baseline an existing database (Flyway) | FAQ > Migrating from other tools | 2 | 16 | Partial: generic text, no baseline steps, no Flyway |
| 8 | Find out how approvers are notified | Lattice Cloud > Approvals | 2 | 17 | **Dead end**: not described |
| 9 | Export the audit log for SOC 2 | Lattice Cloud > Audit log | 2 | 18 | **Dead end**: says "view in the dashboard", no export |
| 10 | Upgrade 0.9 to 1.0 | Changelog | 1 | 18 | Partial: rename note only, no upgrade guide |

Before totals: 14 clicks across the 9 tasks that have a page; 131 items scanned; 5 dead ends, 3 partial, 2 found.

### After (proposed tree in section 4; groups are collapsed on arrival, so every task costs 1 expand + 1 link)

| # | Task | Path | Clicks | Scanned | Result on the new tree |
| --- | --- | --- | --- | --- | --- |
| 1 | Install Lattice | Get started > Install | 2 | 2 | Found |
| 2 | Install on Apple silicon | Get started > Install | 2 | 2 | **Still a dead end**: content gap, navigation cannot fix it |
| 3 | Run in GitHub Actions | Operate > Run in GitHub Actions | 2 | 8 | Slot created. Dead end until the page is written |
| 4 | Set `DATABASE_URL` | Operate > Set the connection string | 2 | 7 | Slot created. Needs the new single-answer page |
| 5 | Change the apply timeout | Reference > Config file (lattice.yaml) | 2 | 7 | **Still partial**: same page, same missing unit/default |
| 6 | Look up E1042 | Troubleshooting > Error codes | 2 | 7 | Slot created. Dead end until the page is written |
| 7 | Baseline an existing database | Build > Baseline an existing database | 2 | 5 | Same clicks; page rewrite needed for a full answer |
| 8 | Approver notifications | Lattice Cloud > Approvals | 2 | 6 | **Still a dead end**: content gap |
| 9 | Export audit log | Lattice Cloud > Audit log | 2 | 7 | **Still a dead end**: content gap |
| 10 | Upgrade 0.9 to 1.0 | Get started > Upgrade 0.9 to 1.0 | 2 | 5 | Slot created. Dead end until written |

After totals: 20 clicks over 10 tasks; 56 items scanned (131 before).

**What this trace does and does not show**
- Items scanned fall from 131 to 56 (every task scans fewer entries, task 3 from 20 to 8).
- **Clicks rise for 4 tasks**: tasks 1, 2, 4 and 10 go from 1 to 2. Tasks 5-9 are unchanged at 2 (task 3 had no page before). This is the cost of grouping a flat list; grouping makes the list shorter, not the path shorter.
- The nav change alone resolves **no** dead end. Tasks 2, 8 and 9 stay dead ends until their pages are fixed. Tasks 3, 6 and 10 become findable only after the new pages exist. I make no claim of improvement on answers, only on where a reader looks.
- Possible click recovery (not traced, not claimed): expand "Get started" by default.

## 3. Findings

1. **Flat, 20-item sidebar mixes journeys.** Setup steps, concepts, database notes, Cloud and project pages (Changelog, Roadmap, Community) sit side by side. Section pages (Concepts, Reference, Lattice Cloud) hide 10 children behind index pages.
2. **Internal page is public.** `/docs/internal-notes` ("Team structure notes") is in the sidebar and tells readers not to share it. Remove from the site, redirect to `/docs`.
3. **Orphan.** `/docs/migrating` is only linked from the FAQ. 58% exit rate, 48 views against 260 on the FAQ (`top_next_page` of FAQ is Migrating). Search shows demand: "baseline existing database" 45 searches, 9 clicks; "flyway migrate" 39 searches, 0 results.
4. **Search says the nav is missing homes.** 1,813 searches across 25 queries; 428 (23.6%) are zero-result queries, from 12 queries. Zero-result queries: github actions (77), docker image (73), dry run (61), audit log export (47), flyway migrate (39), error E1042 (33), arm64 mac (28), upgrade 0.9 to 1.0 (24), partial index rollback (14), mysql rds (12), soc 2 audit log (11), approver notification (9). Eight of these are tasks with no page or an incomplete page.
5. **Labels in internal wording.**
   - "Init", "Run", "Concepts" and "Lock risk" versus search wording "baseline existing database", "dry run", "ci", "github actions", "approval workflow", "audit log export", "upgrade 0.9 to 1.0". Query volume for "lock risk" is 121 with 30 clicks (25%) - the label is searched, but readers still do not land on a satisfying answer (feedback: "what number is too high?"; that is content).
   - "shadow run" is searched 188 times with 40 clicks (21%) while the page is titled "Shadow copy" (`changelog` calls the feature "shadow run"). Alias the label until the product term is settled by the docs owner.
   - "lattice install" has 412 searches and 380 clicks (92%): the label "Install" works. Keep it.
6. **Duplicate and competing homes.**
   - Connection string: `postgres.md` (`DATABASE_URL`), `reference/env.md` (`LATTICE_DB`), `init.md` (both) and the FAQ ("in the config file"). Ticket 12: "Three pages say different things." Needs one home.
   - Config file name: `quickstart.md` says `lattice.toml`, `init.md`/`config.md` say `lattice.yaml`; the changelog says it was renamed in 1.0.0-rc1. Tickets 1, 7, 15 and feedback hit this. Content fix, flagged for the owner of those pages.
   - Database support is split across PostgreSQL, MySQL and SQLite pages with no parent group; MySQL page says 5.7 while tickets ask about 8.0.
   - "Tips and tricks" (26 words, last updated 2025-11-30) overlaps "Write a migration"; it has no analytics row.
7. **Balance.** Quickstart: yes. Guides: only the five task pages (Install ... Rollback). Concepts: one index plus Lock risk elsewhere in the sidebar. Reference: yes. Troubleshooting: no home (FAQ holds two entries). Operate/CI: no home.
8. **Drop-off along the path.** Journey in `docs-analytics.csv`: quickstart 3,100 views, install 2,400, init 1,650, write-migration 1,180, run 760, rollback 402. The path is sound; the sharpest losses are on pages with content problems (quickstart exit rate 38%, write-migration 44%, SQLite 66%, audit log 61%, changelog 71%, exit codes 70%). Navigation is not the cause of those exits; I do not attribute them to nav.

## 4. Proposed tree

7 top-level items; no group over 7; depth 3. Labels are user wording; evidence in brackets (query, searches). Journey order: start, build, operate, reference, troubleshooting. URLs of existing pages stay unchanged (see map) so the regroup does not break links.

1. **Get started**
   - Install [lattice install, 412]
   - Quickstart
   - Create a project (`/docs/init`)
   - Upgrade 0.9 to 1.0 *(new)* [upgrade 0.9 to 1.0, 24]
2. **Build**
   - Write a migration
   - Preview with dry run *(new)* [dry run, 61]
   - Baseline an existing database (replaces Migrating from other tools) [baseline existing database, 45; flyway migrate, 39]
   - Databases
     - PostgreSQL
     - MySQL [mysql 8 support, 97; mysql rds, 12]
     - SQLite (beta) [sqlite, 90]
   - How Lattice works
     - Shadow run (shadow copy) [shadow run, 188]
     - Migration graph
     - Drivers
3. **Operate**
   - Run (`lattice apply`)
   - Roll back [rollback, 160]
   - Lock risk [lock risk, 121]
   - Set the connection string *(new)* [DATABASE_URL, 22; ticket 12]
   - Run in GitHub Actions and CI *(new)* [github actions, 77; ci, 64]
   - Use the Docker image *(new)* [docker image, 73]
4. **Lattice Cloud**
   - Overview
   - Approvals [approval workflow, 52]
   - Audit log [audit log export, 47; soc 2 audit log, 11]
   - Cloud API
5. **Reference**
   - CLI
   - Config file (lattice.yaml) [lattice.yaml reference, 84]
   - Environment variables
   - Exit codes
6. **Troubleshooting**
   - Error codes *(new)* [error E1042, 33]
   - FAQ
7. **What's new**
   - Changelog
   - Roadmap
   - Community

Counts per level: top 7; Get started 4; Build 5 (Databases 3, How Lattice works 3); Operate 6; Cloud 4; Reference 4; Troubleshooting 2; What's new 3.

Notes: "Tips and tricks" is merged into "Write a migration"; "Team structure notes" is removed from the public site. The top level is by journey, not by internal team. "Dry run", "ci", "github actions" and "docker image" are not in the current product docs or CLI reference (`cli.md` lists init, plan, apply, status, version), so the owner must confirm each exists in the product before the new pages are written. Labels are provisional until then.

## 5. Move and redirect map

All 31 current pages are listed. Hostnames omitted; paths are under `https://docs.lattice-demo.example`.

| Old URL | New URL | Action | Redirect |
| --- | --- | --- | --- |
| /docs | /docs | keep (add links to the 6 sections) | no |
| /docs/quickstart | /docs/quickstart | keep (sidebar group change; content errors listed in findings) | no |
| /docs/install | /docs/install | keep (add arm64/docker content) | no |
| /docs/init | /docs/init | keep, relabel "Create a project" | no |
| /docs/write-migration | /docs/write-migration | keep; absorbs Tips | no |
| /docs/run | /docs/run | keep (sidebar group change) | no |
| /docs/rollback | /docs/rollback | keep | no |
| /docs/lock-risk | /docs/lock-risk | keep (sidebar group change) | no |
| /docs/postgres | /docs/postgres | keep (sidebar under Databases) | no |
| /docs/mysql | /docs/mysql | keep (sidebar under Databases) | no |
| /docs/sqlite | /docs/sqlite | keep (sidebar under Databases) | no |
| /docs/tips | /docs/write-migration | merge | **yes, 301** |
| /docs/faq | /docs/faq | keep (sidebar under Troubleshooting) | no |
| /docs/migrating | /docs/guides/baseline | move and rewrite | **yes, 301** |
| /docs/internal-notes | /docs | delete from site; move content to internal wiki | **yes, 301 to /docs** |
| /docs/changelog | /docs/changelog | keep | no |
| /docs/roadmap | /docs/roadmap | keep | no |
| /docs/community | /docs/community | keep | no |
| /docs/concepts | /docs/concepts | keep as "How Lattice works" index | no |
| /docs/concepts/shadow-copy | /docs/concepts/shadow-copy | keep (label "Shadow run (shadow copy)") | no |
| /docs/concepts/graph | /docs/concepts/graph | keep | no |
| /docs/concepts/drivers | /docs/concepts/drivers | keep | no |
| /docs/reference | /docs/reference | keep | no |
| /docs/reference/cli | /docs/reference/cli | keep | no |
| /docs/reference/config | /docs/reference/config | keep (add timeout unit/default) | no |
| /docs/reference/env | /docs/reference/env | keep (reconcile with DATABASE_URL page) | no |
| /docs/reference/exit-codes | /docs/reference/exit-codes | keep | no |
| /docs/cloud | /docs/cloud | keep | no |
| /docs/cloud/approvals | /docs/cloud/approvals | keep (add notification answer) | no |
| /docs/cloud/audit-log | /docs/cloud/audit-log | keep (add export answer) | no |
| /docs/cloud/api | /docs/cloud/api | keep | no |

Pages to create (no old URL, no redirect): `/docs/guides/dry-run`, `/docs/guides/connection-string` (merge the DATABASE_URL and LATTICE_DB text; link from `postgres`, `init`, `env`, FAQ), `/docs/guides/github-actions`, `/docs/guides/docker`, `/docs/upgrade` (0.9 to 1.0), `/docs/troubleshooting/errors` (E-codes). Creating is subject to the product-fact check in section 4.

Count: 31 existing pages: 3 redirected (tips, migrating, internal-notes), 28 kept URLs. 6 pages to create.

## 6. Risks and rollout plan

**Risks**
- Broken inbound links: only 3 URLs change (tips, migrating, internal-notes). Check external and in-repo links to these (FAQ links to `/docs/migrating`).
- Search ranking: Algolia DocSearch (`docs-site.md`: index `lattice-docs`, default ranking, no synonyms). The `/docs/migrating` ranking will be lost to the redirect target for a while; re-crawl after launch. Synonym suggestions to configure: "shadow run" and "shadow copy"; "ci" and "github actions"; "baseline" and "flyway".
- Translated pages: no translations found in the project; if any exist outside this repo, they need the same redirects. Not verified.
- Clicks rise by one for four tasks (section 2). Monitor top-level exit rate and "next page" in analytics.
- New pages rely on facts not in the repo (dry run, Docker image, CI, E-codes). Publishing guesses would be worse than an empty slot.

**Sequence**
1. Confirm with the product owner which new pages are real features, and which docs bugs (lattice.toml vs yaml, 5.7 vs 8.0, arm64) block the moved pages.
2. Remove `internal-notes` and add its redirect first (low risk, no rewrite).
3. Fix content gaps that remain dead ends after nav alone (arm64, approvals notification, audit export, timeout unit/default, one connection-string home).
4. Write the new pages with owners' answers; add them to a staging sidebar.
5. Merge Tips into Write a migration; move Migrating to `/docs/guides/baseline`; ship the three redirects.
6. Switch the sidebar to the grouped tree; add synonyms in Algolia.
7. Re-run the same ten tasks on the live site, compare with the table in section 2; re-check search zero-result rate after 30 days against the 23.6% baseline.

## 7. Evidence limits

- Usage data is a small export: `docs-analytics.csv` has 17 pages (no rows for postgres, tips, community, roadmap, faq index paths and others), `docs-search-queries.csv` has 25 queries, 18 tickets, 12 feedback rows. The dates and sample size are too small for ranking decisions; the percentages here are descriptive.
- Search and tickets have no per-user journeys; the click traces are my walk-through of the current and proposed nav, not observed behaviour. "Items scanned" assumes a top-to-bottom read.
- Whether the product has dry run, Docker, CI actions and E-codes is not established by the files; no web pages were opened.
- The "after" counts assume groups start collapsed and the sidebar is visible; a default-expanded group or a search box would change clicks.
- Translation status and inbound external links are unknown.
