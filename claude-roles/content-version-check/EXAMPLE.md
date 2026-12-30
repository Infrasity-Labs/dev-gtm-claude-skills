# Example run: Version Check

A recorded run of `/content-version-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Before we republish this 2024 post, are the versions in it current? Check for deprecated commands and dead links.

## The result

# Version check - draft-post.md

Checked on 2026-12-29 (access date for every URL below). Post published 2024-02-10, never updated. Post is a FICTIONAL sample; PostgreSQL and Go facts come from official pages opened in this run.

## Claim table

| Line | Claim | Source URL | Source quote | Verdict | Replacement |
|---|---|---|---|---|---|
| 7 | "Postgres 14 is the newest version" | https://www.postgresql.org/support/versioning/ | Table row for 19: current minor 19.0, supported Yes, first release November 19, 2026. Row for 14: current minor 14.25, supported No, final release November 12, 2026. | Outdated AND end of life. A newer stable exists (the page lists 19, 18.7, 17.12, 16.16, 15.20 as supported) and 14 reached its final release date on 2026-11-12. | "This guide was tested on PostgreSQL <pinned version, for example 18.x, to be chosen and re-tested by the author>. PostgreSQL 14 is no longer supported (final release 2026-11-12)." |
| 5 | "Published 2024-02-10. Updated: never." | same page | "supports a major version for 5 years and the software will then be unsupported (end-of-life)." | Stale metadata: the post is nearly three years old. | Set "Updated: <date of republish>" after changes are verified. |
| 7 | "Install the tool with `go get lattice`" | https://go.dev/doc/go-get-install-deprecation | "Starting in Go 1.17, installing executables with go get is deprecated." and "To install an executable while ignoring the current module, use go install with a version suffix like @v1.2.3 or @latest" | Deprecated command pattern. (Also `lattice` is not a full module path.) | `go install github.com/lattice-sample/lattice@v<pinned release>` (fictional repo from the product brief; real release number not verified, the repo does not exist). Behaviour note for the author: go install needs a Go toolchain of the version stated on the Go download page; add a prerequisite line. |
| 10-12 | `lattice init --db`, `lattice plan`, `lattice apply ... --safe` | https://lattice-sample.example/docs/old-cli | none (host does not resolve) | Not verifiable | Keep unchanged until the author supplies the current CLI reference. |
| 15 | "The `--safe` flag is on by default" | none | none | Not verifiable (no docs reachable). If true, `--safe` in line 12 is redundant, flag to the author. | None proposed. |
| 15 | "use CREATE INDEX CONCURRENTLY" | https://www.postgresql.org/docs/current/sql-createindex.html | "a standard index build locks out writes (but not reads) on the table until it's done"; the CONCURRENTLY option builds "without taking any locks that prevent concurrent inserts, updates, or deletes". | Current (syntax still valid in the current docs, which now show version 19). Add caveat from the same page: CONCURRENTLY "cannot" run inside a transaction block. | Add: "Run it outside a transaction block." |
| 15 | "Lattice is the fastest migration tool available" | none | none | Not verifiable; relative claim with no benchmark. | See evergreen traps. |

## Link check

| Line | URL | Result |
|---|---|---|
| 17 | https://lattice-sample.example/docs/old-cli | DEAD. `curl` exit 6 (could not resolve host), HTTP code 000. The host is a fictional example domain; the path name "old-cli" also suggests a retired page. |

## Evergreen traps

- Line 7 "is the newest version": ages the day a new major ships (PostgreSQL 19 appeared 2026-11-19 on the official table). Pinned wording: "tested on PostgreSQL 18.x on <date>".
- Line 15 "the fastest migration tool available": unprovable and instantly stale. Pinned wording: "In our benchmark on <date>, <numbers and method>" or delete the claim.
- Line 5 "Updated: never": replace with a real update date.

## Prioritised fix list

1. Replace line 7 version claim (EOL version) with a pinned, re-tested version. Author must re-run the migration on that version (behaviour change risk).
2. Replace `go get lattice` with `go install <module path>@<pinned version>`.
3. Fix or remove the dead docs link (line 17).
4. Add the transaction-block caveat to the CONCURRENTLY sentence.
5. Remove or evidence "fastest"; ask author whether `--safe` is still the default.
6. Update the "Updated" date.

## Sources opened

- https://www.postgresql.org/support/versioning/
- https://go.dev/doc/go-get-install-deprecation
- https://www.postgresql.org/docs/current/sql-createindex.html
- https://lattice-sample.example/docs/old-cli (failed: host did not resolve)
