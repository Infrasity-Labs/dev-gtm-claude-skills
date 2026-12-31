# Example run: Version Updates

A recorded run of `/content-version-updates` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 is about to ship and Postgres has moved on. Update our old zero-downtime migration post for the new versions and show me what changed and what you actually ran.

## The result

# Version updates: "How to run a zero-downtime Postgres migration"

Date: 2026-12-29. Post: draft-post.md (FICTIONAL). Lattice facts are based on sample data and are planned, not released. PostgreSQL and Go facts come from real official pages opened today.

## 1. Release sources
| Source | URL or path | Status |
|---|---|---|
| PostgreSQL versioning policy (latest stable found: 19, current minor 19.0, released 2026-11-19; 14 unsupported, final release 2026-11-12; 15 to 19 supported) | https://www.postgresql.org/support/versioning/ | opened |
| PostgreSQL 19.0 release notes (checked incompatibility list: nothing there changes CREATE INDEX CONCURRENTLY or lock_timeout) | https://www.postgresql.org/docs/release/19.0/ | opened (first 300 of 1384 lines, covering overview and the incompatibilities section) |
| CREATE INDEX docs, current (PostgreSQL 19) | https://www.postgresql.org/docs/current/sql-createindex.html | opened |
| lock_timeout docs, current | https://www.postgresql.org/docs/current/runtime-config-client.html | opened |
| Go: go get no longer installs executables | https://go.dev/doc/go-get-install-deprecation | opened |
| Lattice 1.0 release notes | lattice-release-notes.md (cites https://lattice-sample.example/docs/releases/1.0) | FICTIONAL and planned release 2027-01-12; the URL does not exist and was not opened |

Not relied on: any blog or social post for breaking changes.

## 2. Occurrence table (grep -n on draft-post.md)
| # | Line | Old text | Decision |
|---|---|---|---|
| 1 | 5 | `Published: 2024-02-10. Updated: never.` | Replace with the update note (section 3) after edits are live. |
| 2 | 7 | `Postgres 14 is the newest version, so this guide targets it.` | Replace: 14 is unsupported, supported majors are 15 to 19. Add a version note: readers still on 14 can use the same SQL, but get no fixes. (Many teams still run 14 shortly after its 2026-11-12 end of life, so keep a one-line note, not a full section.) |
| 3 | 7 | `Install the tool with go get lattice.` | Replace with `go install github.com/lattice-sample/lattice/cmd/lattice@v1.0.0` (sample notes; also correct per the Go page). Add a version note: before Lattice 1.0 use the install steps in the 0.x docs. |
| 4 | 11 | `lattice plan add_index.sql` | Replace with `lattice plan --db postgres://localhost/app add_index.sql`. |
| 5 | 12 | `lattice apply add_index.sql --safe` | Replace with `lattice apply add_index.sql` (the flag is removed in 1.0). Add: `--unsafe-skip-checks` disables safe mode. |
| 6 | 15 | `The --safe flag is on by default.` | Replace: "Safe mode is the default in Lattice 1.0.0." (Contradiction in the old text removed.) |
| 7 | 15 | `A plain CREATE INDEX blocks writes, so use CREATE INDEX CONCURRENTLY instead.` | Keep (correct per the PostgreSQL docs). Add the three caveats from the docs (two scans, not in a transaction block, INVALID index on failure). |
| 8 | 15 | `Lattice is the fastest migration tool available.` | No change. It is unrelated to the version, so this skill leaves it. Flagged to the editor: unsourced superlative, handled in the refresh plan (item 7). |
| 9 | 17 | `https://lattice-sample.example/docs/old-cli` | Replace with `https://lattice-sample.example/docs/cli` (sample notes, planned). |
| 10 | 10 | `lattice init --db postgres://localhost/app` | No change found in the notes. Leave. |

## 3. Change log with before and after text
Update note to add at the top, directly under the title (date is the draft date; replace with the publish date on release day):
> Update 2026-12-29: now written for PostgreSQL 15 to 19 (checked against the PostgreSQL 19.0 documentation) and Lattice v1.0.0. Changed: install command, plan and apply syntax, safe-mode default, PostgreSQL version support, and CREATE INDEX CONCURRENTLY caveats.

| # | Before | After |
|---|---|---|
| 2 | `Postgres 14 is the newest version, so this guide targets it.` | `This guide targets PostgreSQL 15 to 19 (19.0 is the newest major as of 2026-12-29; 14 reached end of life on 2026-11-12). The SQL also works on 14, but 14 no longer receives fixes.` |
| 3 | `Install the tool with go get lattice.` | `Install Lattice v1.0.0 with go install github.com/lattice-sample/lattice/cmd/lattice@v1.0.0. (go get no longer installs executables.) For versions before 1.0, see the 0.x docs.` |
| 4 to 5 | `lattice plan add_index.sql` / `lattice apply add_index.sql --safe` | `lattice plan --db postgres://localhost/app add_index.sql` / `lattice apply add_index.sql` |
| 6 | `The --safe flag is on by default.` | `In v1.0.0 safe mode is always on unless you pass --unsafe-skip-checks.` |
| 7 | `A plain CREATE INDEX blocks writes, so use CREATE INDEX CONCURRENTLY instead.` | `A plain CREATE INDEX blocks writes (reads continue), so use CREATE INDEX CONCURRENTLY. It scans the table twice, cannot run inside a transaction block, and a failed build leaves an INVALID index you must drop and retry.` |
| 9 | docs link `/docs/old-cli` | `/docs/cli` |

Pinning: Lattice is pinned as `@v1.0.0`; PostgreSQL is described as "15 to 19" with 19.0 named as the newest at the check date. No instruction says "latest".

## 4. Run evidence
| Item | Result |
|---|---|
| Lattice commands (install, plan, apply, shadow-run) | UNRUN. Lattice is fictional and 1.0 is unreleased. The new commands come only from the sample notes. |
| CREATE INDEX CONCURRENTLY caveats (row 7) | RUN on PostgreSQL 14.19 (Homebrew, local temp cluster, `select version()` printed 14.19). NOT run on PostgreSQL 19 (no Docker daemon, no 19 binary): UNRUN on 19. The statements below are documented identically on the 19 page, but that is documentation, not a run. |

Real output on 14.19 (table `app_items`, 200,000 rows):
```
BEGIN
ERROR:  CREATE INDEX CONCURRENTLY cannot run inside a transaction block
ROLLBACK
CREATE INDEX                      -- CONCURRENTLY outside a transaction: ok
 app_items_pkey   | t
 idx_items_status | t
ERROR:  could not create unique index "idx_items_status_uniq"
DETAIL:  Key (status)=(new) is duplicated.
 idx_items_status_uniq | f        -- INVALID index left behind
DROP INDEX                        -- DROP INDEX CONCURRENTLY removed it
```
A lock-wait test also ran: with another session holding a read transaction, `SET lock_timeout='1s'; ALTER TABLE app_items ADD COLUMN note text;` returned `ERROR: canceling statement due to lock timeout`, and after the other session finished the same statement succeeded. This backs the lock_timeout item in the refresh plan, not a text change in this update.

## 5. Pages left unchanged
| Page | Reason |
|---|---|
| All other Lattice posts (alembic-autogenerate-pitfalls, mysql-online-schema-change, flyway-vs-liquibase, migration-rollback-guide, lattice-quickstart, sqlite-migrations-go) | Not supplied to this run and not opened; whether they mention Lattice 0.x commands or PostgreSQL 14 is not checked. A follow-up grep on the repo is needed. lattice-quickstart most likely contains the `go get` install line. |
| Prose outside the version scope in draft-post.md, including the line 15 superlative | Unchanged on purpose; the superlative is flagged for the refresh plan. |

Hand-off flag: Phase B edits (rows 3 to 6 and 9 of the table) must wait for the Lattice 1.0 release (planned 2027-01-12, sample) and a real re-run; until then they are drafted but unrun.
