# Example run: Support Themes

A recorded run of `/docs-support-themes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What do users keep asking? Turn the tickets in data/support-tickets.csv into docs fixes and tell me which ones are really product bugs. Pages are in docs/ and release facts are in release/commits.md.

## The result

# Support themes: what users keep asking

Lattice, its docs, tickets and release notes are made-up sample data. Nothing here describes a real product.

## Sample summary
- Source: `data/support-tickets.csv`, 18 tickets, 2026-11-03 to 2026-11-20 (about 18 days). Under the 30 to 90 day range the skill asks for, so confidence is low.
- Checked against: the page text in `docs/` (no live site; `docs-site.md` says the hosted URL is not real), `docs/_sidebar.md`, and `release/commits.md` (v0.9.2 to v1.0.0-rc1). Not used: analytics, search export.
- With fewer than 30 tickets, counts are shown without percentages.
- Personal data: the tickets contain none. Nothing was removed and no identifiers are reproduced. (`release/engineer-answers.md` has a customer name in it; it was not copied.)
- Result: 16 of 18 tickets are docs problems, 2 are product bugs routed out, 0 are feature requests, 0 are user error.

## Tagged tickets
Wording is shortened but kept close to the original; the full original is in the CSV by id.

| # | Original wording (short) | Theme | Primary cause |
|---|---|---|---|
| 1 | Quickstart says `lattice init`, no such flag `--driver` on 0.9.2 | T1 | wrong doc |
| 2 | How do I run this in GitHub Actions? No page found | T2 | missing doc |
| 3 | Does shadow copy work with MySQL 8.0 on RDS? Docs only mention Postgres | T3 | wrong doc |
| 4 | Migration timed out after 30s, where do I change the timeout? | T4 | unclear doc |
| 5 | Error E1042 on apply. What does it mean? | T5 | missing doc |
| 6 | I already have 200 Flyway migrations. How do I baseline? | T6 | unclear doc |
| 7 | init created lattice.yaml but quickstart shows lattice.toml | T1 | wrong doc |
| 8 | Is there a docker image? Docs say download binary only | T7 | wrong doc |
| 9 | How do I export the audit log for SOC 2? | T8 | missing doc |
| 10 | Rollback ran but left a partial index. Expected? | T9 | product bug |
| 11 | Quickstart step 3 fails on Apple silicon, wrong binary linked | T7 | product bug |
| 12 | Where do I set DATABASE_URL? Three pages say different things | T10 | wrong doc |
| 13 | How do approvers get notified in Lattice Cloud? | T8 | missing doc |
| 14 | Can I run against SQLite in production? Beta wording unclear | T11 | unclear doc |
| 15 | Upgraded to 1.0 RC and lattice.toml is ignored. Upgrade guide? | T1 | missing doc |
| 16 | GitHub Actions example please | T2 | missing doc |
| 17 | E1042 again. Searched the docs, nothing | T5 | missing doc |
| 18 | Is MySQL 8 supported? MySQL page says 5.7 | T3 | wrong doc |

No ticket got "hard-to-find doc". T6 is arguably also that (`/docs/migrating` is not in the sidebar, only linked from the FAQ) but the user reached the FAQ and the linked page lacks baseline steps, so it is tagged unclear.

## Themes
Counts: 3+2+2+1+2+1+2+2+1+1+1 = 18, equal to the ticket total.

| Theme (user's problem) | Count | Answer page | Cause tag |
|---|---|---|---|
| T1 Quickstart and config steps fail after upgrading to 1.0 rc | 3 (#1, 7, 15) | `/docs/quickstart` exists but is wrong; `/docs/changelog` mentions the rename but not `lattice config migrate` | wrong doc (2), missing doc (1) |
| T2 Cannot run in CI / GitHub Actions | 2 (#2, 16) | none | missing doc |
| T3 Not sure MySQL 8 is supported | 2 (#3, 18) | `/docs/mysql` says 5.7 only; wrong since #498 | wrong doc |
| T4 Migration times out and I cannot find the setting | 1 (#4) | `/docs/reference/config`: `apply.timeout` is "How long to wait", no unit or default | unclear doc |
| T5 Error E1042 means nothing to me | 2 (#5, 17) | none; `/docs/reference/exit-codes` lists exit codes only, no E-codes | missing doc |
| T6 Cannot adopt my existing Flyway migrations | 1 (#6) | `/docs/migrating` exists, thin, no baseline steps | unclear doc |
| T7 Cannot install on my platform or via Docker | 2 (#8, 11) | `/docs/install`: binary only, macOS Intel only; docker image (#515) undocumented | wrong doc (1), product bug (1) |
| T8 Cloud audit export and approver notices | 2 (#9, 13) | `/docs/cloud/audit-log` and `/docs/cloud/approvals` exist but omit export (#518) and email/Slack notices (#520) | missing doc |
| T9 Rollback left a partial index | 1 (#10) | `/docs/rollback` silent on it | product bug |
| T10 Which place sets the connection string | 1 (#12) | conflicting: `/docs/postgres` and `/docs/init` say `DATABASE_URL`; `/docs/mysql` says `MYSQL_URL`; `/docs/reference/env` says `LATTICE_DB`; `/docs/faq` says "in the config file". Per #507 only `DATABASE_URL` is read | wrong doc |
| T11 Is SQLite safe for production | 1 (#14) | `/docs/sqlite`: "in beta. Some features may change." with no guidance | unclear doc |

## Fixes
Severity: 3 blocks first run or a decision, 2 slows users, 1 nice to have. Score is count x severity.

| Rank | Theme | Fix | Owner role | Effort | Score |
|---|---|---|---|---|---|
| 1 | T1 | Correct quickstart: drop `--driver` (driver comes from the `DATABASE_URL` scheme, #491), say `lattice.yaml`. Add an "Upgrade to 1.0" page covering `lattice config migrate` (#490) and link it from changelog and quickstart. Note version in the quickstart. | Docs writer | M | 9 |
| 2 | T3 | Update `/docs/mysql` to MySQL 8.0 stable (#498); remove 5.7-only claim; mention `lattice shadow run` (#512) if it applies to MySQL (confirm with engineering). | Docs writer | S | 6 |
| 3 | T5 | Add an error-code reference with E1042. The meaning is not in any supplied file, so an engineer must supply it. Link it from `exit-codes` and print a docs URL in the error message. | Docs writer plus engineer | M | 6 |
| 4 | T7 | Add Docker section to `/docs/install` (`ghcr.io/lattice-demo/lattice`, #515); state the supported architectures once confirmed. | Docs writer | S | 6 |
| 5 | T2 | New "Run in CI" page with a GitHub Actions example, linked from Run and Quickstart. Example needs to be tested by an engineer. | Docs writer | M | 4 |
| 6 | T10 | One page of truth for the connection string: `DATABASE_URL`. Fix `/docs/mysql` (`MYSQL_URL`), `/docs/reference/env` (`LATTICE_DB`) and the FAQ (#507). | Docs writer | S | 3 |
| 7 | T4 | Document `apply.timeout` with unit, default 30s, and that it now applies to every statement (#509). | Docs writer | S | 2 |
| 8 | T6 | Expand `/docs/migrating` with a baseline walk-through for Flyway; add it to the sidebar. Needs engineer input on the baseline command. | Docs writer plus engineer | M | 2 |
| 9 | T8 | Add audit-log CSV/JSON export (#518) and approver email/Slack notification (#520) to the Cloud pages. | Docs writer | S | 2 |
| 10 | T11 | Say what beta means for SQLite and whether production use is supported. Needs a product decision. | Product manager | S | 2 |
| 11 | T9 | Add a note in `/docs/rollback` that partially created indexes are dropped from 1.0.0-rc1 (#505); older versions can leave them. | Docs writer | S | 2 |

### Recommended first five
1. T1 quickstart/upgrade fix (3 tickets).
2. T3 MySQL 8 page.
3. T5 error codes (E1042).
4. T7 Docker and platform install.
5. T2 CI page.

## Product bugs and feature requests routed out
- #10 Rollback left a partial index. Likely fixed by #505 in v1.0.0-rc1, but the ticket does not give the version, so confirm. Route to support/engineering to reply with the upgrade; docs gets only the T9 note.
- #11 Quickstart step 3 fails on Apple silicon with the wrong binary linked. `/docs/install` lists macOS (Intel) only, so the docs partly explain it, but "wrong binary linked" suggests a download or packaging bug. Route to the release engineer; docs fix is to state supported architectures. `release/engineer-answers.md` also says an arm64 docker tag may not exist yet.
- Feature requests: none.
- Not a docs ask, but related: #4 may be a product limit if the user is on a version before #509; the docs fix still stands.

## Confidence notes
- Low overall: 18 tickets over 18 days, one source, so single-ticket themes (T4, T6, T9, T10, T11) may be noise.
- Docs were checked against page text and `release/commits.md` only. There is no live site, so search and nav discoverability were not tested, and no analytics or search export was used.
- Which version each user ran is stated only in #1 (0.9.2) and #15 (1.0 rc). The other "wrong doc" calls assume users are on current builds (1.0.0-rc1); on 0.9.2 some pages would be correct.
- E1042's meaning is not in any file given, so the fix text for T5 is not written.
- Severity scores are my judgment, not measured.
