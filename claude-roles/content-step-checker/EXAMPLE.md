# Example run: Step Checker

A recorded run of `/content-step-checker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Check this tutorial draft step by step. Can a beginner follow it? Give me the defects with exact fixes and tell me whether we can publish.

## The result

# Step checker report: "How to run a zero-downtime Postgres migration"

Date: 2026-12-29. Draft audited: `draft-post.md` (FICTIONAL sample, 17 lines). Reader level assumed: mid-level backend engineer (default; none was given). This is a reading and reasoning audit. The tutorial itself was not run end to end; where a single claim was tried it is marked "run".

## 1. Assumed start state

What the draft silently assumes the reader already has (these are the implicit prerequisites):

1. A terminal open in a working directory the reader can write to.
2. The Go toolchain installed (the install command is a `go` command). No version is given.
3. The Go binary directory on `PATH`, so `lattice` can be found after install.
4. A running PostgreSQL server reachable at `localhost` on the default port, with a database named `app` already created.
5. A login that works with no username and no password (the connection string `postgres://localhost/app` has neither), so the OS user name must be a Postgres role with access to `app`.
6. A table that the index will be added to. No table or column is named anywhere.
7. A file `add_index.sql` already on disk.
8. Knowledge of what "migration", "plan" and "apply" mean in this tool.
9. A Postgres version the reader can pick. The draft says "14".

## 2. Action inventory

| # | Action the reader must take | Source line | Stated? | Exact command? | Expected result shown? | Needs earlier step? | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | Open a terminal | implicit | no | n/a | n/a | none | defect D5 |
| A2 | Install Go | implicit | no | no | no | none | defect D5 |
| A3 | Run `go get lattice` | 7 | yes | no (module path invalid) | no | A2 | defect D2 (blocker) |
| A4 | Put the Go bin directory on `PATH` | implicit | no | no | no | A3 | defect D5 |
| A5 | Install and start PostgreSQL | implicit; line 7 says "Postgres 14" | partly | no | no | none | defects D1, D5 |
| A6 | Create database `app` and a login that needs no password | implicit; line 10 uses it | no | no | no | A5 | defect D5 |
| A7 | Run `lattice init --db postgres://localhost/app` | 10 | yes | not verified | no | A3, A4, A6 | defect D3 |
| A8 | Create `add_index.sql` | implicit; line 11 uses it | no | no content given | no | A7 | defect D4 (blocker) |
| A9 | Run `lattice plan add_index.sql` | 11 | yes | not verified | no | A8 | defect D3 |
| A10 | Run `lattice apply add_index.sql --safe` | 12 | yes | not verified | no | A9 | defect D3, D6 |
| A11 | Decide to use CREATE INDEX CONCURRENTLY and put it in the file | 15 | prose only | no statement shown | no | A8 | defect D6 (major) |
| A12 | Read the option list at the docs link | 17 | yes | n/a | n/a | none | defect D7 (major) |

Pass count: 0 of 12 actions pass cleanly. A1 and A4 to A6 are missing actions rather than wrong ones.

## 3. Documentation verification table

| Claim in draft (line) | Official page opened | Status | Evidence |
| --- | --- | --- | --- |
| "Postgres 14 is the newest version" (7) | https://www.postgresql.org/support/versioning/ | contradicted | Page (read 2026-12-29) lists 19 as the current release (19.0, released 2026-11-19); 14 is marked "Supported: No", final release 2026-11-12. |
| "Install the tool with `go get lattice`" (7) | https://go.dev/doc/go-get-install-deprecation | contradicted | "Starting in Go 1.17, installing executables with `go get` is deprecated" and from Go 1.18 `go get` no longer builds packages; use `go install path@version`. |
| `go get lattice` is a valid module path (7) | local run, Go 1.27.1 | contradicted (run) | `go: malformed module path "lattice": missing dot in first path element`. `go install lattice@latest` gave the same error. |
| Where installed commands land (affects `PATH`) | https://go.dev/ref/mod | confirmed | Installed commands go to `GOPATH/bin` unless `GOBIN` is set. The draft never says this. |
| "A plain CREATE INDEX blocks writes" (15) | https://www.postgresql.org/docs/current/sql-createindex.html | confirmed | "a standard index build locks out writes (but not reads) on the table until it's done". |
| "use CREATE INDEX CONCURRENTLY instead" (15) | same page | confirmed, with a caveat the draft omits | Builds without blocking inserts, updates or deletes, but a regular CREATE INDEX "can be performed within a transaction block, but CREATE INDEX CONCURRENTLY cannot", it takes two table scans and is slower, and a failure leaves an INVALID index. |
| `lattice init --db`, `lattice plan`, `lattice apply`, `--safe` (10 to 12) | https://github.com/lattice-sample/lattice and https://lattice-sample.example/docs/old-cli | not found | Repo returned HTTP 404; docs host did not resolve. Flag names cannot be confirmed. Not verified. |
| "`--safe` is on by default" (15) | none openable | not found | Not verified. It also contradicts line 12, which passes the flag explicitly. |
| "Lattice is the fastest migration tool available" (15) | none | not found | No benchmark or source is cited or exists in the draft. Not verified. |
| Docs link works and is current (17) | https://lattice-sample.example/docs/old-cli | not found | Did not resolve; the URL path says "old-cli", which suggests a retired page. |

## 4. Defects, sorted by severity

### Blockers (reader cannot continue)

**D2. Line 7, install command fails.** Defect: `go get lattice` is deprecated for installing programs and, run here, fails with `malformed module path "lattice": missing dot in first path element`. Replace line 7's install sentence with:

> Install the CLI with `go install github.com/lattice-sample/lattice/cmd/lattice@latest` and make sure `$(go env GOPATH)/bin` is on your `PATH`. Check it worked with `lattice --version`.

Note: the module path and the `--version` flag are copied from the brief's repo name and are not verified; the SME must confirm both before publishing.

**D4. Lines 11 and 12, `add_index.sql` is never created.** Defect: a file is used that does not exist, and no table is defined. Insert before line 11:

> Create a throwaway table and the migration file:
> ```sql
> -- add_index.sql
> CREATE INDEX CONCURRENTLY orders_customer_idx ON orders (customer_id);
> ```
> Not run. Replace `orders` and `customer_id` with a real table and column in your sandbox database.

### Major (reader may get a wrong result)

**D1. Line 7, "Postgres 14 is the newest version, so this guide targets it."** Defect: false. 14 reached end of life on 2026-11-12 and 19 is current. Replace with:

> This guide was written against PostgreSQL 17 and applies to any supported release (currently 15 to 19; see https://www.postgresql.org/support/versioning/).

**D3. Lines 10 to 12, Lattice commands and flags unverified.** Defect: no official page could be opened, so every flag is unconfirmed, and no output is shown after any command. Replace the code block with the version below, where the SME fills the output from a real run:

> ```bash
> lattice init --db "postgres://USER:PASSWORD@localhost:5432/app"   # flags not verified
> lattice plan add_index.sql                                        # not verified
> lattice apply add_index.sql                                       # not verified
> ```
> Expected output after each command: SME to paste from a real run. Check: `lattice plan` prints the statement it will run.

**D6. Lines 12 and 15, contradictory and incomplete safety guidance.** Defect: line 12 passes `--safe`, line 15 says it is the default, and the real safety issue (CONCURRENTLY cannot run inside a transaction block, and `apply` may wrap migrations in one) is not mentioned. Replace line 15's first two sentences with:

> A plain `CREATE INDEX` blocks writes to the table until it finishes, so use `CREATE INDEX CONCURRENTLY`. That statement cannot run inside a transaction block, so confirm that Lattice does not wrap this file in one (SME to confirm, not verified).

Also delete `--safe` from line 12 if the SME confirms it is the default; otherwise delete the "on by default" sentence.

**D7. Line 17, dead and apparently outdated docs link.** Defect: the link did not resolve and its path says "old-cli". Replace line 17 with:

> For the full list of options, run `lattice --help` (not verified) or see the current docs at [SME to supply the live URL].

Do not publish a link that did not resolve.

**D9. Line 15, "Lattice is the fastest migration tool available."** Defect: an unsupported superlative with no source. Delete it, or replace with a measured, dated claim that links to a benchmark the team ran.

**D5. Line 7, missing environment steps (A2, A4, A5, A6).** Severity: major, because a beginner without a database stops here. Insert after line 7:

> Before you start you need Go (any current release), PostgreSQL 15 or newer running on localhost, and an empty database called `app` that your OS user can log in to without a password. Create it with `createdb app`.

`createdb app` is a standard PostgreSQL client program; its flags were not looked up for this report, so mark it not verified.

### Minor (confusing)

**D8. Line 5, "Updated: never."** Defect: the draft admits it has never been refreshed and is now about three years old. Replace with the real update date after the fixes above are applied.

## 5. Verdict

Verdict: **ready after fixes**. All 9 defects have targeted replacement text, so a full rewrite is not needed, but the post must not be published as is, and the Lattice-specific replacements still need an SME.

Single most damaging defect: **D2**, the install command fails outright, so a beginner never reaches line 10.

## 6. What was not done

- The tutorial was not run end to end (that belongs to the code runner skill). The only code tried: `go get lattice` and `go install lattice@latest` (both failed, output above).
- No Lattice claim could be verified because the product repo and docs are not reachable (fictional sample).

## Sources opened

- https://www.postgresql.org/support/versioning/
- https://go.dev/doc/go-get-install-deprecation
- https://go.dev/ref/mod
- https://www.postgresql.org/docs/current/sql-createindex.html
- https://github.com/lattice-sample/lattice (HTTP 404)
- https://lattice-sample.example/docs/old-cli (did not resolve)
