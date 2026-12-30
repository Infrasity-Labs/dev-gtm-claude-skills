# Example run: Nav Review

A recorded run of `/docs-nav-review` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People keep saying they cannot find pages in our docs. Is our nav confusing? Restructure the sidebar and give me redirects.

## The result

# Docs navigation review, Lattice (based on FICTIONAL sample data)

Date: 2026-12-29. Every number below comes from the sample files named in the input. Nothing was crawled from a live site because lattice-sample.example is fictional (not verified against any real site).

## 1. Current tree summary
- Sidebar: 24 top-level items, flat. Only 2 items have children (Concepts: 3, Reference: 4). Deepest level: 2. No section exceeds 12 children, but the top level does (24 items, flag).
- Orphan page: /docs/migrating ("Migrating from other tools") is not in the sidebar. It is reachable only from the FAQ.
- Non-reader page in the sidebar: /docs/internal-notes ("Team structure notes", written for the support team).
- Pages missing entirely (search zero results or tickets): GitHub Actions (77 zero-result searches, ticket 2), Docker image (73, ticket 8), error E1042 (33, ticket 5), timeout setting (ticket 4), baseline an existing database (45 searches, 9 clicks).

## 2. Task test, before and after
Counting rule: one click is one link or menu expand, starting at the docs home (/docs). Items scanned = worst-case labels a reader reads before the right one. "Dead end" means no page exists or the page lacks the answer (evidence in the last column).

| # | Task | Before: path, clicks, scanned | After: path, clicks, scanned | Evidence |
|---|------|-------------------------------|------------------------------|----------|
| 1 | Install on Apple silicon | Install, 1, 8 | Start > Install, 1 (Start expanded by default), 6 | feedback: "no arm64 mac instructions" (/docs/install). Content gap, page fixed separately |
| 2 | Get a first migration running | Quickstart, 1, 2 | Start > Quickstart, 1, 6 | quickstart gets 3,100 views |
| 3 | Run Lattice in GitHub Actions | DEAD END, page does not exist, 24 scanned | Operate > GitHub Actions (new page), 2, 7 then 5 | search "github actions": 77 searches, 0 clicks; ticket 2 |
| 4 | Change the apply timeout | Reference > Config, 2, 24 then 4, DEAD END (timeout not documented) | Operate > Timeouts and retries (new page), 2, 7 then 5 | feedback "timeout not documented"; ticket 4; search "timeout" 31 searches, 5 clicks |
| 5 | Understand lock risk numbers | Lock risk, 1, 9 | Build > Shadow run and lock risk, 2, 7 then 7 | analytics: /docs/lock-risk exit rate 41%; feedback "what number is too high?" |
| 6 | Use MySQL 8.0 on RDS | MySQL notes, 1, 12 | Build > MySQL, 2, 7 then 7 | ticket 3; search "mysql 8 support" 97 searches, 12 clicks |
| 7 | Baseline 200 Flyway migrations | FAQ then link to Migrating, 2, 24 scanned, works only if the reader guesses FAQ (orphan page) | Start > Baseline an existing database, 1 (Start expanded by default), 6 | ticket 6; search "flyway migrate": 39 searches, 39 zero results; "baseline existing database": 45 searches, 9 clicks |
| 8 | Export the audit log | Audit log, 1, 18 | Cloud > Audit log, 2, 7 then 4 | search "audit log export": 47 zero results |
| 9 | Find out how approvers are notified | Approvals, 1, 17 | Cloud > Approvals, 2, 7 then 4 | feedback "how are approvers notified"; analytics: approvals exit rate 52% |
| 10 | Look up error E1042 | Reference > Exit codes, 2, 24 then 4, DEAD END (code not listed) | Troubleshooting > Errors (new page), 2, 7 then 3 | ticket 5; search "error E1042": 33 zero results |

Reading the table honestly:
- Dead ends: 3 before (tasks 3, 4, 10), 0 after, but that is only true once four pages are created. The tree alone does not fix them.
- Clicks: tasks 1, 2 and 7 stay at or fall to 1 click. Tasks 5, 6, 8, 9 go from 1 click to 2 (a category expand is added). This is a cost of grouping.
- Scanning: the worst-case labels scanned drops from up to 24 to at most 7 + 7. This is the real gain claimed, and it is a reasoning claim, not a measurement with users (not verified with a user test).
- Task 7 goes from an orphan page (2 clicks only for readers who guess the FAQ) to a visible sidebar entry (1 click).

## 3. Findings
1. The sidebar is organised by the order pages were written (Install, Init, Write migration, Run, Rollback are the quickstart split into 5 items), not by journey.
2. Labels: "Init", "Drivers", "Tips and tricks", "Team structure notes" are internal words. Search wording is "shadow run" (188 searches), "lock risk" (121), "github actions" (77), "docker image" (73), "dry run" (61), "approval workflow" (52), "audit log export" (47), "baseline existing database" (45). The page title "Shadow copy" does not match the 188 searches for "shadow run".
3. Balance: Quickstart is split over 5 sidebar items and also exists as one page (/docs/quickstart, top next page /docs/install). That is two competing homes for getting started. Reference has a home. Guides (CI, Docker, timeouts, baseline) have no home at all.
4. Analytics: /docs/reference/config has 640 views and its top next page is /docs/quickstart, which suggests readers go back to the quickstart after failing to find connection string guidance (inference, not verified). /docs/changelog has a 71% exit rate (expected for a changelog, so not treated as a problem).

## 4. Proposed tree (7 top-level items, no level over 7)
1. Start (expanded by default, 6): Quickstart, Install, Initialise a project, Write a migration, Run it, Baseline an existing database
2. Build (6): Shadow run and lock risk, Migration graph, Database drivers, PostgreSQL, MySQL, SQLite (beta)
3. Operate (5): Rollback, GitHub Actions (new), Docker (new), Timeouts and retries (new), Tips
4. Reference (4): CLI, Config, Environment variables, Exit codes
5. Cloud (4): Overview, Approvals, Audit log export, Cloud API
6. Troubleshooting (2): Errors and E-codes (new), FAQ
7. Community and releases (3): Changelog, Roadmap, Community

Label evidence: "Shadow run and lock risk" (188 and 121 searches), "GitHub Actions" (77), "Docker" (73), "Baseline an existing database" (45), "Audit log export" (47), "Timeouts and retries" (31 searches for "timeout"), "Errors and E-codes" (33 for "error E1042").

## 5. Move and redirect map
URLs stay the same wherever possible, because only the sidebar grouping changes. That keeps inbound links alive.

| Old URL | New URL | Action | Redirect |
|---------|---------|--------|----------|
| /docs | /docs | keep (home) | no |
| /docs/quickstart | /docs/quickstart | keep, move to Start | no |
| /docs/install | /docs/install | keep, move to Start | no |
| /docs/init | /docs/init | keep, retitle "Initialise a project" | no |
| /docs/write-migration | /docs/write-migration | keep, move to Start | no |
| /docs/run | /docs/run | keep, move to Start | no |
| /docs/rollback | /docs/rollback | move to Operate | no |
| /docs/concepts (parent) | none | merge: parent page dissolved into Build | yes, to /docs/concepts/shadow-copy |
| /docs/concepts/shadow-copy | /docs/concepts/shadow-copy | keep URL, retitle "Shadow run and lock risk" | no |
| /docs/lock-risk | /docs/concepts/shadow-copy#lock-risk | merge into shadow-copy page | yes (301) |
| /docs/concepts/graph | /docs/concepts/graph | move to Build | no |
| /docs/concepts/drivers | /docs/concepts/drivers | move to Build | no |
| /docs/reference | /docs/reference | keep | no |
| /docs/reference/cli | same | keep | no |
| /docs/reference/config | same | keep, add timeout section | no |
| /docs/reference/exit-codes | same | keep | no |
| /docs/reference/env | same | keep | no |
| /docs/postgres | same | move to Build | no |
| /docs/mysql | same | move to Build | no |
| /docs/sqlite | same | move to Build | no |
| /docs/tips | same | move to Operate | no |
| /docs/faq | same | move to Troubleshooting | no |
| /docs/cloud | same | keep | no |
| /docs/cloud/approvals | same | keep | no |
| /docs/cloud/audit-log | same | keep, retitle "Audit log export" | no |
| /docs/cloud/api | same | keep | no |
| /docs/internal-notes | none | delete from public docs (move to internal wiki, owner confirms it has no reader value) | yes, to /docs/faq |
| /docs/changelog | same | move to Community and releases | no |
| /docs/roadmap | same | move to Community and releases | no |
| /docs/migrating | /docs/migrating | move into Start as "Baseline an existing database" (fix orphan) | no |
| /docs/community | same | keep | no |
| (none) | /docs/ci/github-actions | create | n/a |
| (none) | /docs/docker | create | n/a |
| (none) | /docs/operate/timeouts | create | n/a |
| (none) | /docs/reference/errors | create | n/a |

Coverage: all 31 existing URLs in the sample tree (24 top-level items plus 7 children, with the Concepts and Reference parents included) have a row. The 4 new pages are rows marked create.

## 6. Risks and rollout sequence
- Inbound links: three URLs stop resolving (/docs/lock-risk, /docs/internal-notes and the dissolved /docs/concepts parent). Add 301 redirects before the sidebar ships.
- Search ranking: merging lock-risk into shadow-copy may drop the "lock risk" ranking (121 searches). Keep a heading "Lock risk" and an alias in search synonyms.
- Translated pages: none known (not verified; ask the owner).
- Rollout: week 1 create the four missing pages; week 2 ship redirects and the new sidebar behind a preview URL; week 3 switch over and watch zero-result searches and page exit rates for two weeks.

## 7. Evidence limits
- Usage data was available (sample analytics and search, 30 days). It is fictional and not a measurement of a real site.
- Click and scan counts are traced by reasoning from the sample tree. No reader was observed doing these tasks (no user sample run).
- Whether pages have deeper subsections, versions, or translations is not in the sample files and not verified.
