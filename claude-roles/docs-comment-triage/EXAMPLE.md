# Example run: Comment Triage

A recorded run of `/docs-comment-triage` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Triage the feedback comments in data/page-feedback.csv against the page text in docs/ and release/commits.md. Draft replies. Owners are Docs, Product and Support.

## The result

# Docs comment triage, 2026-12-30

Lattice and all its data (comments, pages, release notes) are made up sample data. Nothing here describes a real product.

## Sources and limits
- Comments: `data/page-feedback.csv`, 12 rows. Comment id = row order (C01 = first data row, CSV line 2). No names or contact details in the export, so none are shown.
- Page text: `docs/*.md` (the live site `docs.lattice-demo.example` is not a real site, so page files were used). Release evidence: `release/commits.md` (v0.9.2 to v1.0.0-rc1, `commits.md:N` = line N). Supporting: `product-brief.md`, `signals/github-issues.csv`, `signals/docs-changes-shipped.csv`.
- Reply channel and public/private status unknown, so replies are drafts only. Ownership map not given beyond Docs, Product, Support.
- Caveat: release notes are for v1.0.0-rc1, a release candidate. Replies that say "fixed in 1.0" must be held until the docs team confirms the release state.
- Not reproduced: no product run was done; "verified" means checked against page text and commit notes only.

## Counts by class (12 comments)
| Class | Count | Ids |
| --- | --- | --- |
| Error in docs | 3 | C01, C02, C11 |
| Missing content | 4 | C04, C06, C07, C08 |
| Confusing content | 1 | C09 |
| Product bug | 1 | C05 |
| Support question | 1 | C12 |
| Praise / no action (noise) | 1 | C10 |
| Rating only, no text (not triaged) | 1 | C03 |

Triaged: 11. Duplicate group: **Quickstart is out of date** = C01, C02, C09 (3 comments, 1 fix; all on `/docs/quickstart`).
By action: fix now 3 (C06, C08, C11), queue 5 (C01, C02, C09 as one ticket; C04; C05 doc note), route 2 (C07 Product, C12 Product), reply only 1 (C10), ignore 1 (C03). Per-comment counts: fix now 3 + queue 5 + route 2 + reply only 1 + ignore 1 = 12.

## Triage table (sorted by action, then urgency)
| Id | Page | Class | Verified | Action | Owner |
| --- | --- | --- | --- | --- | --- |
| C11 | /docs/mysql | Error in docs | Yes: `docs/mysql.md:9` says 5.7 only; `docs/mysql.md:11` says `MYSQL_URL`; `commits.md:4` MySQL 8.0 stable, `commits.md:11` `MYSQL_URL` no longer read | Fix now | Docs |
| C06 | /docs/reference/config | Missing content | Yes: `docs/reference/config.md:14` "How long to wait", no unit, default or scope; `commits.md:10` default 30s, applies to every statement | Fix now | Docs |
| C08 | /docs/cloud/approvals | Missing content | Yes: `docs/cloud/approvals.md:9-11` has no notification info; `commits.md:16` email and Slack; also open issue #447 | Fix now | Docs |
| C01 | /docs/quickstart | Error in docs | Yes: `docs/quickstart.md:12` uses `--driver`; `commits.md:7` flag removed | Queue (ticket FT-1) | Docs |
| C02 | /docs/quickstart | Error in docs | Yes: `docs/quickstart.md:12-13` says `lattice.toml`; `commits.md:6` now `lattice.yaml` | Queue (FT-1) | Docs |
| C09 | /docs/quickstart | Confusing content | Partly: `docs/quickstart.md:13` sends reader to `[db]` in a toml file that is no longer created; `docs/init.md:11` says `DATABASE_URL` or `db` in yaml. The 30 minute timing is not checkable from text; `signals/first-run-timings.csv` row p1 also names the connection string step (not opened beyond that row) | Queue (FT-1) | Docs |
| C04 | /docs/install | Missing content | Yes: `docs/install.md:11` lists macOS (Intel) only; `product-brief.md:9` says Apple silicon and arm64 supported; issue #430 open | Queue (FT-2) | Docs |
| C05 | /docs/rollback | Product bug | Not reproduced: `docs/rollback.md` says nothing about indexes; `commits.md:5` says rollback now drops partially created indexes (#505), so likely fixed in rc1. Reader's version unknown | Reply + queue doc note (FT-3) | Support (reply), Docs (note) |
| C07 | /docs/lock-risk | Missing content | Yes the gap exists: `docs/lock-risk.md:9` gives 0 to 100 but no guidance; `signals/docs-changes-shipped.csv:4` says "thresholds not added". No source gives a safe number, so docs cannot answer | Route to Product | Product |
| C12 | /docs/sqlite | Support question | Yes the gap exists: `docs/sqlite.md:9` only says "some features may change". No source defines beta support terms | Route to Product | Product |
| C10 | /docs/concepts/shadow-copy | Noise (praise) | n/a, no claim | Reply only (optional) | Docs |
| C03 | /docs/quickstart | Rating only | n/a | Ignore | none |

## Reply drafts (no dates, no promises; hold until channel and visibility are known)
**C01 / C02 / C09 (one reply per commenter, same text)**
Thanks for flagging this. You are right: the Quickstart still shows an older setup. In current releases `lattice init` has no `--driver` flag (the driver is read from your `DATABASE_URL`), and the config file is `lattice.yaml`, not `lattice.toml`. That mismatch also explains the connection string confusion. We are correcting the page: /docs/quickstart. Until then, set `DATABASE_URL` and see /docs/init.

**C04**
Thanks, you are right that /docs/install only lists Intel Macs. Lattice is intended to run on Apple silicon and arm64 Linux, and we will add arm64 instructions to /docs/install.

**C05** (Support, public or private TBD)
Thanks for the report. A fix for rollback leaving partially created indexes is included in the 1.0 release candidate. Which Lattice version and database were you using? If it still happens on the latest build, please send the output of the failing migration so we can look at it. Page: /docs/rollback.

**C06**
Thanks. You are right that `apply.timeout` is not explained on /docs/reference/config. In current releases it applies to every statement and defaults to 30 seconds. We are adding that to the page.

**C07**
Thanks for asking. The page explains what the 0 to 100 score means but not what to do with a given number, and we do not yet have a recommended cut-off to give you. We have passed the question to the product team. Page: /docs/lock-risk.

**C08**
Thanks. Approvers are notified by email and Slack. /docs/cloud/approvals does not say that yet; we are adding it.

**C10**
Thank you, glad the diagram helps. Page: /docs/concepts/shadow-copy.

**C11**
Thanks, you are right and the page is out of date. MySQL 8.0 support is now stable, and `MYSQL_URL` is no longer read; use `DATABASE_URL`. We are updating /docs/mysql.

**C12**
Thanks for asking. /docs/sqlite does not say what beta means for production use, and we have passed the question to the product team so the page can answer it. Page: /docs/sqlite.

## Fix tickets
| Ticket | Page | Line | Expected change | Closes | Size |
| --- | --- | --- | --- | --- | --- |
| FT-1 | /docs/quickstart | `docs/quickstart.md:9, 12, 13` | Remove `--driver postgres` (driver comes from `DATABASE_URL`); say `lattice.yaml` not `lattice.toml`; give connection string as `DATABASE_URL` (or `db` in yaml); update stale "Version: 0.9.2"; cross-check with `docs/init.md`. Sources: `commits.md:6-7` | C01, C02, C09 (3 comments) | Queue |
| FT-2 | /docs/install | `docs/install.md:11` | Add Apple silicon macOS and arm64 Linux to supported list with download name. Needs the asset names from Product/Eng; also mention Docker image `commits.md:9` only if confirmed. Issue #430 | C04 | Queue |
| FT-3 | /docs/rollback | after `docs/rollback.md:9` | Add note on partially created indexes being dropped on rollback, with the version it applies to (`commits.md:5`). Needs Support/Eng to confirm C05 behaviour | C05 | Queue |
| FT-4 | /docs/mysql | `docs/mysql.md:9, 11` | "MySQL 5.7" to "MySQL 5.7 and 8.0 (8.0 stable)"; replace `MYSQL_URL` with `DATABASE_URL` (`commits.md:4, 11`). Check transactional DDL sentence still right | C11 | Fix now (<15 min) |
| FT-5 | /docs/reference/config | `docs/reference/config.md:14` | Change to: timeout per statement, default 30s; give unit and format (unit and format not in sources, confirm). `commits.md:10` | C06 | Fix now |
| FT-6 | /docs/cloud/approvals | after `docs/cloud/approvals.md:9` | Add: approvers are notified by email and Slack (`commits.md:16`). Also closes issue #447 | C08 | Fix now |

Product routes (not docs tickets yet): **R-1** C07 recommended lock-risk thresholds (needs a number from Product before `docs/lock-risk.md:9` can change). **R-2** C12 what beta means for production (needs support policy before `docs/sqlite.md:9` can change).

## Ignored items
- C03 (`/docs/quickstart`, 2026-11-09, CSV line 4): thumbs up with no text; counted, not triaged.
- C10 is praise with no needed change; only an optional thank-you reply.
