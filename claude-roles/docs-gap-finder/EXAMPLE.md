# Example run: Gap Finder

A recorded run of `/docs-gap-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We ship Lattice 1.0 in six weeks. What is missing from our docs? Audit them and tell me why people stall before hello world.

## The result

# Gap finder report: Lattice docs (docs-audit/gap-finder-2026-12-29.md)

Based on sample data (FICTIONAL Lattice, last 30 days) plus competitor pages actually opened on 2026-12-29.

## Scope and sources opened
- Product facts: product-brief.md. Demand: 14 support tickets, 17 search queries, 10 feedback rows, 12 analytics pages, commit list v0.9.2 to v1.0.0-rc1 (all sample files).
- No live Lattice docs site exists. The page inventory is built from the analytics page list, so it is partial. Quickstart text was read from quickstart-current.md.
- Competitor pages opened are in "Competitor URLs opened".

## Page inventory (partial: from analytics page list)
| URL | Title | Type (inferred from URL) | Last updated | Views, 30 days |
|---|---|---|---|---|
| /docs/quickstart | Quickstart | quickstart | not available | 3100 views |
| /docs/install | Install | how-to | not available | 2400 |
| /docs/init | Initialise a project | how-to | not available | 1650 |
| /docs/write-migration | Write a migration | how-to | not available | 1180 |
| /docs/run | Run (apply) | how-to | not available | 760 |
| /docs/rollback | Rollback | how-to | not available | 402 |
| /docs/concepts/shadow-copy | Shadow copy | concept | not available | 330 |
| /docs/lock-risk | Lock risk | concept | not available | 205 |
| /docs/ci/github-actions | GitHub Actions (does not exist) | how-to | not available | 0 |
| /docs/reference/config | Config reference | reference | not available | 640 |
| /docs/cloud/approvals | Cloud approvals | how-to | not available | 180 |
| /docs/changelog | Changelog | reference | not available | 210 |

## Job-to-page coverage (20 jobs, order of a new user's journey)
| # | Job | Status | Page |
|---|---|---|---|
| 1 | Run the quickstart commands exactly as written (init flag and config file name) | contradicted | /docs/quickstart vs /docs/init |
| 2 | Install on Apple silicon | thin | /docs/install |
| 3 | Set the connection string / DATABASE_URL | contradicted | /docs/quickstart step 3 and /docs/reference/config (other pages not identified) |
| 4 | Look up error E1042 | missing | none |
| 5 | Run Lattice in GitHub Actions / CI | missing | none (/docs/ci/github-actions has 0 views, page does not exist) |
| 6 | Use the official Docker image | missing | none |
| 7 | Baseline an existing database and import Flyway migrations | missing | none |
| 8 | Understand what a shadow run reports (new in 1.0) | thin | /docs/concepts/shadow-copy (titled shadow copy, not shadow run) |
| 9 | Judge whether a lock risk number is acceptable | thin | /docs/lock-risk |
| 10 | Use MySQL 8.0 (stable since #498), including on RDS | missing | none |
| 11 | Replace the deprecated dry-run command | missing | none |
| 12 | Change the apply timeout | thin | /docs/reference/config |
| 13 | Roll back and know what state is left (partial index) | thin | /docs/rollback |
| 14 | Use SQLite and understand what beta means | missing | none |
| 15 | Know how approvers are notified in Cloud | thin | /docs/cloud/approvals |
| 16 | Export the audit log for SOC 2 | thin | /docs/cloud/audit-log (named as next page in analytics, content not seen, not verified) |
| 17 | Upgrade from 0.9.x to 1.0 (config file and flag changes) | missing | none |
| 18 | Write the first migration file | thin | /docs/write-migration |
| 19 | Plan a migration and read its output | thin | /docs/quickstart step 5 (one line) |
| 20 | Apply a migration (first success) | thin | /docs/run |

Status counts: contradicted 2, missing 8, thin 10. Covered 0 (no job is fully covered: the best-rated page is /docs/concepts/shadow-copy, which still gets 188 "shadow run" searches with 40 clicks).

## Ranked gap table
Scoring rule used (stated so it can be audited): impact 3 = five or more tickets and feedback comments, or 60 or more failed searches (zero results, or searches minus clicks); impact 2 = two to four comments, or 20 to 59 failed searches; impact 1 = anything less, and always 1 for judgment-only gaps. Severity: 3 blocks first success, 2 slows, 1 cosmetic. Score = impact x severity. Ties are ordered by severity then by evidence count.

| Rank | Gap | Status | Evidence | Impact | Severity | Score |
|---|---|---|---|---|---|---|
| 1 | Look up error E1042 | missing | ticket 5; search "error E1042" 33 searches, 33 zero results | 2 | 3 | 6 |
| 2 | Run the quickstart commands exactly as written (init flag and config file name) | contradicted | tickets 1 and 7; feedback 2026-11-02 "step 2 flag does not exist", 2026-11-05 "lattice.toml never created, it made a yaml" | 2 | 3 | 6 |
| 3 | Install on Apple silicon | thin | ticket 11 "Quickstart step 3 fails on Apple silicon, wrong binary linked."; feedback 2026-11-10 "no arm64 mac instructions"; Atlas lists macOS ARM 64 builds with checksums | 2 | 3 | 6 |
| 4 | Set the connection string / DATABASE_URL | contradicted | ticket 12 "Three pages say different things."; feedback 2026-11-18 "got lost at connection string" | 2 | 3 | 6 |
| 5 | Understand what a shadow run reports (new in 1.0) | thin | search "shadow run" 188 searches, 40 clicks (148 not clicked); commit #512 adds the command | 3 | 2 | 6 |
| 6 | Run Lattice in GitHub Actions / CI | missing | ticket 2; search "github actions" 77 searches, 77 zero results; search "ci" 64 searches, 10 clicks (54 not clicked); Atlas covers it on its getting-started page | 3 | 2 | 6 |
| 7 | Judge whether a lock risk number is acceptable | thin | feedback 2026-11-14 "what number is too high?"; search "lock risk" 121 searches, 30 clicks (91 not clicked); exit rate 41% | 3 | 2 | 6 |
| 8 | Use MySQL 8.0 (stable since #498), including on RDS | missing | ticket 3 "Docs only mention Postgres."; search "mysql 8 support" 97 searches, 12 clicks (85 not clicked) | 3 | 2 | 6 |
| 9 | Baseline an existing database and import Flyway migrations | missing | ticket 6 "I already have 200 Flyway migrations. How do I baseline?"; search "baseline existing database" 45 searches, 9 clicks (36 not clicked); "flyway migrate" 39 searches, 39 zero results; Flyway and Atlas both document baselining | 3 | 2 | 6 |
| 10 | Use the official Docker image | missing | ticket 8; search "docker image" 73 searches, 73 zero results; Atlas documents docker pull arigaio/atlas | 3 | 2 | 6 |
| 11 | Replace the deprecated dry-run command | missing | search "dry run" 61 searches, 61 zero results; commit #502 deprecates dry-run in favour of plan | 3 | 2 | 6 |
| 12 | Use SQLite and understand what beta means | missing | ticket 14; search "sqlite" 90 searches, 41 clicks (49 not clicked) | 2 | 2 | 4 |
| 13 | Export the audit log for SOC 2 | thin | ticket 9; search "audit log export" 47 searches, 47 zero results; feature in commit #518 | 2 | 2 | 4 |
| 14 | Know how approvers are notified in Cloud | thin | ticket 13; feedback 2026-11-15 "how are approvers notified"; search "approval workflow" 52 searches, 18 clicks (34 not clicked); exit rate 52% | 2 | 2 | 4 |
| 15 | Change the apply timeout | thin | ticket 4; feedback 2026-11-13 "timeout not documented"; search "timeout" 31 searches, 5 clicks (26 not clicked); default raised to 5m in #509 | 2 | 2 | 4 |
| 16 | Roll back and know what state is left (partial index) | thin | ticket 10; feedback 2026-11-11 "left an index behind"; fix shipped in #505 | 2 | 2 | 4 |
| 17 | Upgrade from 0.9.x to 1.0 (config file and flag changes) | missing | judgment only: commits #490 and #491 are marked BREAKING; no ticket asks for an upgrade page by name (JUDGMENT ONLY) | 1 | 3 | 3 |
| 18 | Write the first migration file | thin | judgment only: exit rate 44%, 310 s on page; no direct ticket (JUDGMENT ONLY) | 1 | 2 | 2 |
| 19 | Plan a migration and read its output | thin | judgment only: step 5 text is "Run lattice plan to see what will happen." (JUDGMENT ONLY) | 1 | 2 | 2 |
| 20 | Apply a migration (first success) | thin | judgment only: page not seen; exit 29%; step 6 text is "Run lattice apply." (JUDGMENT ONLY) | 1 | 2 | 2 |

## Top 5 gap briefs
1. **Fix the quickstart init flag and config file name**
   - Page: /docs/quickstart and /docs/init
   - Reader: new reader: someone on 1.0 following the quickstart cold
   - The one task it teaches: run `lattice init` with the flag and file the binary really uses
   - Evidence: tickets 1 and 7, feedback 2026-11-02 and 2026-11-05; commits #490 (toml to yaml), #491 (--driver to --db)
   - Effort: S
2. **Add install instructions for every OS and CPU, including Apple silicon**
   - Page: /docs/install
   - Reader: new reader on an M-series Mac
   - The one task it teaches: download the right binary and check its checksum
   - Evidence: ticket 11, feedback 2026-11-10; Atlas lists macOS ARM 64, Linux and Windows builds with sha256
   - Effort: S
3. **One page that says where the connection string is set**
   - Page: /docs/reference/config, linked from quickstart step 3
   - Reader: new reader after init
   - The one task it teaches: set the connection string once and see a successful connection
   - Evidence: ticket 12 (three pages disagree), feedback 2026-11-18
   - Effort: S
4. **Create an error reference starting with E1042**
   - Page: /docs/reference/errors (new)
   - Reader: reader who hit an error on apply
   - The one task it teaches: identify what E1042 means and fix it
   - Evidence: ticket 5, search "error E1042" 33 searches, 33 zero results
   - Effort: M (cause of E1042 must come from maintainers: not verified)
5. **Explain the shadow run output and the lock risk number**
   - Page: /docs/concepts/shadow-copy (rename or add shadow run) and /docs/lock-risk
   - Reader: reader evaluating the new 1.0 feature
   - The one task it teaches: read a shadow run report and decide whether to apply
   - Evidence: search "shadow run" 188 searches with 40 clicks, "lock risk" 121 with 30 clicks, feedback 2026-11-14 "what number is too high?"
   - Effort: M

## Competitor URLs opened
- https://atlasgo.io/getting-started : documents install for macOS (AMD 64 and ARM 64) with md5 and sha256 links, Linux, Windows, a Docker image (`docker pull arigaio/atlas`), and a GitHub Actions setup step (`ariga/setup-atlas@v0`). Lattice docs have none of these (per sample tickets 2, 8, 11).
- https://atlasgo.io/versioned/import : documents baselining an existing database and `atlas migrate import` for Flyway, Liquibase and other formats. Lattice has no equivalent page (ticket 6).
- https://documentation.red-gate.com/flyway/flyway-concepts/baselines and https://documentation.red-gate.com/flyway/reference/commands/baseline : Flyway documents a `baseline` command and a baselines concept page. Same gap.
- https://docs.liquibase.com/ : the landing page links an upgrade guide ("Coming from 5.x?"), a Troubleshoot section, CI/CD pipeline docs and a roll back page. Lattice has no upgrade, troubleshooting or CI page in the inventory.
- Only the landing or top pages named above were read; deeper competitor claims are not made.

## Not verified
- Whether /docs/cloud/audit-log exists and what it says (named only as a next page in analytics).
- Which three pages disagree about DATABASE_URL (ticket 12 does not say).
- The real cause of E1042 and the correct behaviour of init on 0.9.x versus 1.0 (the quickstart sample note and the commit list disagree about which release changed the flag).
- Whether Lattice has a native baseline or import command; the sample files never say.
- Alembic and its docs were not opened; no claims are made about it.
