# Example run: Issue Triage

A recorded run of `/github-issue-triage` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Triage our open Lattice issues. Sort the backlog and tell me what needs an answer first. Today is 2026-12-29.

## The result

# Issue triage for lattice-sample/lattice (based on sample data, FICTIONAL)

Run date: 2026-12-29. Source: `sample-issues.md` (12 issues, all provided issues are in the table). Issue URLs were not opened because the repo is fictional and does not exist; the export is the only source. Comments not read (the export has only a comment count), so every class is from title and body alone. Age = days from opened date to 2026-12-29. Maintainer response: "not shown" for all issues because the export carries no reply data. Nothing here has been labelled or closed; all labels are recommendations needing maintainer approval.

## Triage table

| Issue | Class (reason) | Priority | Recommended label | Owner | Age (days) | Action |
|---|---|---|---|---|---|---|
| #412 Cockroach support | feature ask (asks for a new database engine) | P2 | enhancement, database-support | maintainer | 57 | Reply with what is known, ask for use case, keep open as the tracker for DB asks |
| #418 plan hangs on large tables | bug (plan never finishes on 80M row Postgres 15 table) | P1 | bug, performance | maintainer | 54 | Changelog says "Fixes #418" (PR #510, in v1.0.0-rc1): note "fix merged, verify before closing"; ask reporter to retest on rc1 |
| #421 shadow run in CI | docs gap (shadow flag is undocumented per reporter) | P1 | docs, ci | docs | 50 | Write the CI page for `lattice plan --shadow`, then answer; shadow run is the 1.0 headline feature |
| #425 typo `lattice inti` | docs gap (typo in quickstart step 2) | P3 | docs, good first issue | docs | 49 | Quickstart was rewritten in rc1 (PR #512): check whether the typo is gone, close if so |
| #430 quickstart 25 min | docs gap (missing DB URL format, confusing Docker step) | P1 | docs, onboarding | docs | 47 | Verify rc1 rewrite with `--db` flag covers the URL format; ask reporter to retest |
| #433 Slack notification | feature ask (webhook after apply) | P2 | enhancement, integrations | maintainer | 45 | Reply, ask use case, track |
| #437 rollback lost default | bug (MySQL 8 column default lost after automatic rollback) | P0 (suspected data bug, pending maintainer check) | bug, data-integrity | maintainer | 44 | Changelog says "Fixes #437" (PR #507, in rc1): keep P0 until a maintainer confirms the fix; do not guess a repro |
| #440 Terraform provider | feature ask (new integration) | P3 | enhancement, integrations | maintainer | 41 | Reply, ask use case, track |
| #441 shadow run in CI (dup) | duplicate (self-declared copy of #421) | P3 | duplicate | DevRel | 40 | Close as duplicate of #421 with polite note |
| #445 Windows binary missing | bug (v0.9.3 release has no windows_amd64 asset) | P1 | bug, release | maintainer | 38 | Changelog: "chore: Windows amd64 asset restored ... Fixes #445": confirm the asset is on the release page and tell reporter |
| #447 SQLite status | docs gap (docs say beta, reporter cannot see what is missing) | P2 | docs, sqlite | docs | 37 | Write a "SQLite beta: known gaps" section; maintainer must supply the gap list |
| #450 Django example | feature ask (example request, Alembic style flows) | P3 | enhancement, examples | DevRel | 35 | Reply, ask what flow is wanted; the examples repo is unmaintained per brief |

Class totals from the table: bug 3, docs gap 4, feature ask 4, duplicate 1 (total 12).

## Duplicates

- #441 duplicates canonical #421 (same title, body says "Same as 421"). Close #441, keep #421. Suggested message: "Thanks for asking. This is the same question as #421, so we are tracking the answer there. Please follow that issue; we will post the CI steps and docs link in it."

## P0 candidates

- #437 (flagged): column default lost after automatic rollback on MySQL 8 is a possible data bug. Reason: rollback is Lattice's safety promise. The changelog line "fix: MySQL rollback now restores column defaults. Fixes #437" (PR #507) suggests it is fixed in v1.0.0-rc1, but I did not reproduce anything and the fix is unconfirmed, so the P0 flag stays until a maintainer verifies.

## Top signals (counts from the data)

Top 3 docs gaps:
1. Quickstart (#425, #430): 2 issues, 9 thumbs, 4 comments in total.
2. SQLite beta status (#447): 1 issue, 7 thumbs.
3. Shadow run in CI (#421, #441): 2 issues, 1 thumb (low thumbs but the topic is the 1.0 headline feature).

Top 3 feature asks by thumbs:
1. #412 CockroachDB support: 14 thumbs.
2. #433 Slack notification: 11 thumbs.
3. #450 Django example: 8 thumbs (next: #440 Terraform, 6).

## Needs answer in 24 hours

Maintainer response is not shown for any issue, so this list is by risk and age:
1. #437 (P0, 7 comments, 44 days).
2. #418 (P1, 6 comments, 54 days, longest-waiting bug).
3. #445 (P1, release asset, 38 days).
4. #421 (P1, 50 days, with duplicate #441).
5. #412 (oldest issue at 57 days, 14 thumbs, 3 comments).

## Stale sweep proposal

None stale: the oldest issue (#412) is 57 days old, under the 60-day rule, and the export has no last-activity date, so the opened date was used. #412 crosses 60 days on 2027-01-01, but it has the most thumbs and should not be swept. Re-run the sweep after the next export. Polite message for later use: "Thanks for opening this. We have not heard back in a while. If this still affects you on the latest release, comment with your version and we will reopen. Otherwise we will close it in 14 days."
