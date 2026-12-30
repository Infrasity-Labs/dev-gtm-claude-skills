# Example run: Ticket Deflection

A recorded run of `/docs-ticket-deflection` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Do our docs reduce support load? Estimate how many tickets docs could prevent and which pages to fix first. We have no cost per ticket.

## The result

# Ticket deflection analysis (FICTIONAL sample data)

Date: 2026-12-29. Source: 14 tickets and chat questions from the last 30 days (sample). The export has no ticket dates and no categories, so categories below are assigned by this analysis. No cost per ticket was provided, so there is no money figure.

## 1. Classification (14 of 14 tickets)
Classes: A = an existing page is, or after repair would be, the answer ("repair" means the page exists but is wrong or incomplete). B = a page that should exist. C = not a docs matter.
| Ticket | Question (short) | Class | Page |
|--------|------------------|-------|------|
| 1 | no such flag --driver | A, repair | /docs/quickstart |
| 2 | run in GitHub Actions | B | missing CI page |
| 3 | shadow copy with MySQL 8.0 on RDS | A, repair | /docs/mysql |
| 4 | change the 30s timeout | A, repair | /docs/reference/config |
| 5 | error E1042 | B | missing errors page |
| 6 | baseline 200 Flyway migrations | B | /docs/migrating exists as an orphan page; its content is not in the sample files, so no verified answer exists |
| 7 | init made yaml, quickstart says toml | A, repair | /docs/quickstart |
| 8 | Docker image | B | missing Docker page |
| 9 | export audit log for SOC 2 | A, repair | /docs/cloud/audit-log |
| 10 | rollback left a partial index | C | product bug, fixed in 1.0.0-rc1 (#505); a docs note helps but does not answer it |
| 11 | quickstart step 3 fails on Apple silicon | A, repair | /docs/install |
| 12 | where to set DATABASE_URL | A, repair | /docs/quickstart and /docs/reference/env |
| 13 | how approvers are notified | A, repair | /docs/cloud/approvals |
| 14 | SQLite in production, beta wording | A, repair | /docs/sqlite |

Counts: A = 9 (all need repair), B = 4, C = 1. 9 + 4 + 1 = 14, which equals the total.
Important reading: no ticket is answerable today by an existing page as it stands. Tickets answerable by docs after repair or creation: 13 of 14.

## 2. Deflection indicators
- Tickets per category per month before and after each fix (the main measure).
- Sessions on the repaired page followed by no ticket (needs docs and support analytics linked; not available here).
- Share of tickets where the agent replied with a docs link (not available in the sample).

## 3. Before and after per fix
No comparison possible. No docs fix has shipped (no change list was provided) and the tickets have no dates.
How to run it later: for each shipped fix, take the tickets in its category for the 30 days before the ship date and the 30 days after (equal windows), using the same category tags as section 1. Record the counts and the window lengths side by side. Example row to fill: "Quickstart flag and file name (tickets 1 and 7): before 2 in 30 days (sample), after [count] in 30 days".

## 4. Confounders (apply to any future comparison)
- Product release: Lattice 1.0 is due in six weeks and changes behaviour (new config file, renamed flag, Docker image); it creates new questions and removes others (the rollback bug, ticket 10).
- User growth: 310 signups in the month (sample), so ticket volume can rise with users even when docs improve.
- Seasonality: not known; one month of data.
- Support process changes (new macros, chat hours): not known.
No causal claim is made. Falling ticket volume alone would not prove deflection.

## 5. Potential deflection (estimate)
Tickets answerable by docs after repair or creation: 13 per 30 days (A + B).
Assumption (chosen by the author, not measured, owner should replace it): between 20% and 50% of readers who would otherwise ask will find and use a fixed page instead of writing in.
Estimate: 13 x 0.20 = 2.6 and 13 x 0.50 = 6.5 tickets per 30 days. Range: about 3 to 7 tickets per 30 days, labelled an estimate. The upper end is not a target or a result. Money and hours: not computed (no cost per ticket given).

## 6. Top 5 repeat questions and the page action
Only one ticket topic repeats in this export (the quickstart flag and file name, tickets 1 and 7). So repeats are ranked by tickets plus related zero-result searches from the search export (labelled, because search counts are not tickets).
| Rank | Question | Evidence | Page action |
|------|----------|----------|-------------|
| 1 | Quickstart flag and file name | tickets 1 and 7, 3 of 4 quickstart ratings negative | repair /docs/quickstart step 2 (`--db`, `lattice.yaml`) |
| 2 | Baselining an existing database | ticket 6, searches "baseline existing database" 45 and "flyway migrate" 39 | write or repair /docs/migrating and link it in the sidebar |
| 3 | GitHub Actions | ticket 2, 77 zero-result searches | write /docs/ci/github-actions |
| 4 | Docker image | ticket 8, 73 zero-result searches | write /docs/docker |
| 5 | Error E1042 | ticket 5, 33 zero-result searches | write the errors page with exact codes (the meaning must come from engineering) |

## 7. Ongoing tracker
- Categories: the A and B topics above plus C. Tag every ticket on creation.
- Monthly counts per category, with the docs fixes shipped that month and their dates.
- Docs link usage: share of tickets where the agent replied with a docs page.
- Review monthly; compare equal windows only.

## 8. Caveats
- 14 tickets is a tiny sample; one ticket changes the shares a lot.
- Categories were assigned by reading ticket text, not by the support team.
- Ticket 6's class depends on the content of an orphan page that was not available.
- All data is fictional sample data.
