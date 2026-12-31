# Example run: Bug Digest

A recorded run of `/devrel-bug-digest` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Make this week's bug digest for engineering from our feedback items and the Discord export. Tell me what is a real bug and what is just docs.

## The result

# Bug digest, week of 2026-11-24 style sample (sample run, based on sample data)

All items are FICTIONAL sample data (feedback-items.md, community-export.md). The Lattice repo (github.com/lattice-sample/lattice) does not exist, so no issue page was opened; issue numbers come from the sample text. Product version is unknown in every item.

## Summary
1. 4 distinct bugs after merging 6 bug-like items and 3 Discord messages; 2 more reports were reclassified as docs problems.
2. Highest: CRLF panic (S2, a paying team is blocked, no workaround stated).
3. Cloud approvals email going to spam (S2 provisional, paying team, cause unknown).
4. Shadow run disk exhaustion (S3, paying team hit it, workaround reported by a community member and unconfirmed by engineering).
5. Lock risk HIGH for a nullable ADD COLUMN (S3 provisional, needs info). Reply status is unknown for all bugs because the sample files carry no reply data.

## Triage decisions (bug, expected behaviour or docs problem)
- F01 / F15 / D02 / D03: `lattice init` does not find lattice.yaml in the repo root. The default path is ./config/lattice.yaml (stated by D03). Docs problem, not a product bug, unless the product intends to read ./lattice.yaml, which engineering must decide. Handed to the docs side; not in the bug table.
- F07 / D04 / D14 / F05: shadow run needs 2x disk (D14). This is expected behaviour that is undocumented, but "no space left on device" with no preflight check is a product-quality issue, so kept as a bug (B3) with a docs fix noted.
- F03 / D06 / D07: rollback after checks passed: documentation or feature question, not a bug.

## Bug table
| id | title | severity | affected | workaround | status | sources |
|---|---|---|---|---|---|---|
| B1 | Panic on migration files with CRLF line endings | S2 | 2 distinct reporters (1 external user, 1 paying team); Windows developers blocked (F14) | none stated | issue #231 exists (sample, not opened); reply status unknown | F10, F14 |
| B2 | Cloud dashboard approval emails land in spam | S2 (provisional) | 1 paying team | none stated | no issue known; reply status unknown | F09 |
| B3 | Shadow run fails with "no space left on device" (needs 2x disk, no preflight check) | S3 | 2 distinct: 1 paying team, sam_b (external); F07 and D04 are likely the same sam_b report, counted once | free disk space, reported by sam_b in D14 (unconfirmed by engineering) | no issue known; Discord D04 has no visible reply in the export | F05, F07, D04, D14 |
| B4 | Lock risk HIGH for ADD COLUMN NULL on Postgres 15 | S3 (provisional) | 2 distinct: 1 external user, omar_r | none stated | issue #224 exists (sample, not opened); D10 has no visible reply in the export | F06, D10 |

Severity evidence: B1 S2 because F14 says "blocked our Windows developers" and a paying team is affected, no workaround stated. B2 S2 provisional because a paying team loses approval notifications and no workaround is stated; downgrade to S3 if an allowlist workaround is confirmed. B3 S3 because D14 says freeing space fixed it, even though F05 is a paying team (rubric: a workaround lowers S2 to S3). B4 S3 provisional: no item says the HIGH rating blocks applying a migration, so S2 is not supported; if HIGH fails checks automatically, raise to S2.

## Repro details
**B1 CRLF panic.** Version: unknown. OS: Windows developers (F14); F10 OS not stated, needs info. Database: not stated. Steps: run Lattice on a migration file saved with Windows line endings (F10). Expected: plan or apply the migration. Actual: panic with a stack trace (attached to #231; trace text not included in the sample, so not reproduced here). Needs info: version, database, whether plan or apply fails.
**B2 Approval email in spam.** Version, mail provider and sender domain unknown. Steps: trigger a dashboard approval request; the message arrives in the spam folder (F09). Expected: inbox. Reporter suspects SPF. Needs info: SPF, DKIM and DMARC state of the sending domain, recipient mail provider.
**B3 Shadow run disk.** Database and version unknown. Steps: run shadow run on a 90 GB table (F05, D04). Expected: completes. Actual: "no space left on device" (F05); never finishes (F07, D04). Cause per D14: shadow run needs 2x disk. Needs info: version, free disk at failure, whether F07 failed with the same error.
**B4 Lock risk false HIGH.** Postgres 15 (F06). Steps: plan a migration adding a nullable column. Expected: lock risk LOW (reporter's claim). Actual: HIGH. Needs info: Lattice version, exact SQL, table size, whether MySQL also shows it (D10 does not name the database).

## Needs info
| bug | missing | who can supply |
|---|---|---|
| B1 | version, database, command, OS for F10 | reporter of #231; support contact for F14 |
| B2 | sending domain DNS records, recipient provider | engineering |
| B3 | version, error text for F07 | sam_b; support contact for F05 |
| B4 | version, SQL, table size | reporter of #224, omar_r |

## Unacknowledged list (more than 3 days)
Reply data is not in the sample files, so the status of B1, B2 and B4 (issue side) is unknown. From the Discord export only: D04 (sam_b) and D10 (omar_r) show no reply in the week; D04 was later closed by sam_b himself (D14). Ask the user for the issue tracker timeline and the support inbox to complete this list.

## Suggested replies (no fix dates promised)
- B1 (issue #231 and the paying team): "Thanks for the stack trace. We can reproduce the report on our side next, and we will update this thread when we know more. Could you tell us the Lattice version and which command panics? If you can, tell us whether converting the file to LF changes the result, so we learn more."
- B2: "Sorry the approval emails are landing in spam. We are checking how the messages are sent. Can you tell us which mail provider you use and whether the message headers show an SPF failure?"
- B3 (D14): "Thanks for closing the loop, sam_b. We will add the 2x disk requirement to the docs and look at warning earlier."
- B4 (D10, #224): "Not sure yet if this is a bug. Could you share the SQL and your Lattice version? We will check the lock risk rule for nullable columns."
