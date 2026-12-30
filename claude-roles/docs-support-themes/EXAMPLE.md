# Example run: Support Themes

A recorded run of `/docs-support-themes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What do users keep asking? Turn these tickets into docs fixes and tell me which ones are really product bugs.

## The result

# Support themes: Lattice (docs-audit/support-themes-2026-12-29.md)

Based on sample data (FICTIONAL). The sample is 14 tickets, so counts only and no percentages (fewer than 30). Docs were checked against the supplied page text, the analytics page list, the search export and the release notes (no live site exists).

## Sample summary
14 tickets and chat questions, last 30 days. Names, emails and companies: none appeared in the supplied text, so nothing needed removal.

## Tagged ticket table
| # | Original wording | Primary cause | Theme |
|---|---|---|---|
| 1 | Quickstart says run lattice init but I get 'no such flag --driver' on 0.9.2. | wrong doc | A |
| 2 | How do I run this in GitHub Actions? Could not find a page. | missing doc | D |
| 3 | Does shadow copy work with MySQL 8.0 on RDS? Docs only mention Postgres. | missing doc | C |
| 4 | Migration timed out after 30s, where do I change the timeout? | missing doc | B |
| 5 | Error E1042 on apply. What does it mean? | missing doc | B |
| 6 | I already have 200 Flyway migrations. How do I baseline? | missing doc | E |
| 7 | init created lattice.yaml but the quickstart shows lattice.toml. | wrong doc | A |
| 8 | Is there a docker image? Docs say download binary only. | wrong doc | F |
| 9 | How do I export the audit log for SOC 2? | missing doc | G |
| 10 | Rollback ran but left a partial index. Is that expected? | product bug | H |
| 11 | Quickstart step 3 fails on Apple silicon, wrong binary linked. | product bug | I |
| 12 | Where do I set DATABASE_URL? Three pages say different things. | wrong doc | J |
| 13 | How do approvers get notified in Lattice Cloud? | missing doc | K |
| 14 | Can I run lattice against SQLite in production? Beta wording is unclear. | unclear doc | C |

Tag counts: wrong doc 4, missing doc 7, unclear doc 1, product bug 2, feature request 0, user error 0, hard-to-find doc 0. Total 14.

## Theme table (docs themes)
Theme letters match the tagged table. Severity: 3 blocks first success, 2 slows, 1 minor. Rank = count x severity.
| Theme | Name (user's problem) | Count | Answer page | Cause tag | Rank score |
|---|---|---|---|---|---|
| A | Quickstart commands fail on the current release | 2 | /docs/quickstart (exists, wrong for the current release: shows --driver and lattice.toml; sample files commits #490, #491) | wrong doc | 6 |
| B | Apply failed and I cannot find why or how to fix it | 2 | none (error E1042 and apply.timeout are not documented; /docs/reference/config exists without the timeout) | missing doc | 6 |
| C | Cannot tell which databases are production ready (MySQL 8.0 on RDS, SQLite beta) | 2 | none (no MySQL or SQLite page in the analytics page list) | missing doc and unclear doc | 4 |
| J | Cannot tell where to set DATABASE_URL | 1 | contradicted (the three pages are not identified in the ticket) | wrong doc | 3 |
| D | Cannot run Lattice in CI (GitHub Actions) | 1 | none (/docs/ci/github-actions does not exist) | missing doc | 2 |
| E | Cannot move an existing Flyway history to Lattice | 1 | none | missing doc | 2 |
| F | Cannot find the Docker image | 1 | none (docs say binary only; image exists per #515) | wrong doc | 2 |
| G | Cannot export the audit log for SOC 2 | 1 | not verified (/docs/cloud/audit-log is named as a next page in analytics, content not seen) | missing doc | 2 |
| K | Do not know how approvers are notified in Cloud | 1 | /docs/cloud/approvals exists, no answer (feedback 2026-11-15 asks the same) | missing doc | 1 |

Counts check: A 2 + B 2 + C 2 + D 1 + E 1 + F 1 + G 1 + J 1 + K 1 = 12 docs tickets; H 1 + I 1 = 2 product tickets; 12 + 2 = 14, the ticket total.

## Fix list
| Theme | Fix | Owner role | Effort |
|---|---|---|---|
| A | Correct quickstart step 2 to the flag and file name the 1.0 binary uses (--db, lattice.yaml per commits #491, #490) and add a version banner. The quickstart sample note says 0.9.x already behaves this way while the commit list places the change after 0.9.2: confirm before publishing. | Docs lead, with maintainer to confirm | S |
| B | New error reference with E1042 (cause not known from the sample files: ask maintainers) and document apply.timeout (default 5m since #509, was 30s) in the config reference. Also improve the E1042 message to link to its page. | Docs lead and CLI engineer | M |
| C | New database support page: MySQL 8.0 stable (#498), whether shadow copy works on RDS (not known, ask), SQLite beta definition. | Docs lead and product | M |
| J | One page that owns DATABASE_URL, other pages link to it. Identify the three contradicting pages first (not in the ticket). | Docs lead | S |
| D | New GitHub Actions page. Search export shows 77 zero-result searches for "github actions". | Docs lead | M |
| E | Flyway baseline guide (see Flyway and Atlas docs for baselining patterns). Open question: does Lattice have a baseline command? | Docs lead and product | M |
| F | Add Docker image section to install (image exists per #515; arm64 tag unconfirmed). | Docs lead | S |
| G | Add audit log export section (feature in #518); confirm the page exists first. | Docs lead | S |
| K | Add notification behaviour to the approvals page after maintainers confirm it. | Docs lead and Cloud engineer | S |

First five fixes recommended: A, B, C, J, D.

## Items routed out as product work (not docs fixes)
- Ticket 10, rollback left a partial index: product bug. Commit #505 (rollback now drops partially created indexes) suggests it is already fixed in 1.0.0-rc1; docs follow-up: mention the fix in release notes. Owner: CLI engineer. Effort S.
- Ticket 11, wrong binary on Apple silicon: product bug in release packaging as reported; the install page should also gain arm64 instructions (feedback 2026-11-10 "no arm64 mac instructions"). Owner: release engineer. Effort S. Which of docs or release is at fault is not verified.
- Feature requests: none in this sample.

## Confidence notes
- Only 14 tickets: counts are shown without percentages; one ticket can swing a theme.
- Tags are judgments from one-line wording; no ticket threads or replies were available.
- The 0.9 versus 1.0 behaviour of init is contradictory across sample files (see fix A).
- Ticket 6 (Flyway baseline) could be a feature request if no baseline feature exists; tagged missing doc pending a maintainer answer.
