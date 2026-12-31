# Example run: Code Runner

A recorded run of `/content-code-runner` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Run all the snippets in this post and tell me which ones actually work. Give me corrected blocks I can paste.

## The result

# Code runner report - code-heavy-post.md

Date: 2026-12-29. Source: `code-heavy-post.md` (FICTIONAL sample; results are based on sample data). Blocks were extracted with awk into `a temporary folder` and run in that clean temp dir.

## Environment record

| Item | Actual |
|---|---|
| OS | macOS (darwin arm64) |
| Python | 3.12.7 (post states no version) |
| Go | go1.27.1 darwin/arm64 (post states no version) |
| sqlite3 | 3.45.3 2024-04-15 |
| jq | present (used only for JSON parse check) |
| PostgreSQL | NOT available: `docker ps` returned "Cannot connect to the Docker daemon", no local server |
| Substitution | The SQL block was run against SQLite as a stand-in for PostgreSQL. This is a substitution, not the post's target. |

## Results

| Block | Heading | Class | Status | Exit | Evidence |
|---|---|---|---|---|---|
| B1 | Step 1 install (bash) | needs-service (fetches a script from lattice-sample.example, a fictional host) | syntax only (`bash -n`) | 0 | `bash -n` printed nothing. Not executed: fictional URL, and piping a remote script to sh must not be run blind. |
| B2 | Step 2 seed (python) | standalone | run, PASS | 0 | stdout: `rows: 1000`. Rerun on a leftover `app.db` fails: `sqlite3.OperationalError: table users already exists` (script is not idempotent). After `rm app.db` it passes again. |
| B3 | Step 3 migration (sql) | needs-service (PostgreSQL syntax) | run on SQLite stand-in, FAIL | 1 | `Parse error near line 1: near "idx_users_email": syntax error` |
| B4 | Step 4 check (go) | standalone | run, FAIL | 1 | `./main.go:5:6: declared and not used: unused` |
| B5 | Step 5 config (json) | illustrative (config fragment) | parsed with jq, FAIL | 5 | `jq: parse error: Expected another key-value pair at line 4, column 1` (trailing comma) |
| B6 | Expected output of Python step (text) | illustrative | compared with real B2 output | n/a | Real output `rows: 1000` matches the block. |
| B7 | Expected output of Go step (text) | illustrative | compared with corrected B4 output | n/a | Real output `index ready`; the block says `index ready!`, which differs. |

## Failures, causes and fixes

**B3 (SQL).** Cause: the SQLite parser does not know `CONCURRENTLY`; that keyword is PostgreSQL-only, so this failure is partly caused by my stand-in and does not prove the PostgreSQL statement wrong. The official PostgreSQL docs (https://www.postgresql.org/docs/current/sql-createindex.html, opened) show the syntax `CREATE [ UNIQUE ] INDEX [ CONCURRENTLY ] ...` and state: "a regular CREATE INDEX command can be performed within a transaction block, but CREATE INDEX CONCURRENTLY cannot." So B3 is valid on PostgreSQL by the docs but could not be run against it here: status "not run on PostgreSQL" (no server available). To test the idea on the stand-in I ran the non-concurrent form, which passed (exit 0, `.indexes users` printed `idx_users_email`). The post must warn that the concurrent form cannot sit inside a transaction.

**B4 (Go).** Cause: unused local variable `unused`, a compile error in Go. Fix: remove it (and run gofmt). Rerun of the corrected block: exit 0, output `index ready`.

**B5 (JSON).** Cause: trailing comma after `"port": 5432`. Fix: remove it. Rerun: `jq -c .` printed `{"database":"app","port":5432}`, exit 0.

**B7 (expected output).** Cause: a typed `!` that the program never prints. Fix: change to `index ready`.

**B2 (idempotency).** Not a failure on a clean machine, but readers who run it twice will see the error above. Suggested fix: `CREATE TABLE IF NOT EXISTS users (...)`. This one was not rerun because behaviour changes slightly; author decision.

## Corrected blocks (ready to paste)

```go
package main

import "fmt"

func main() {
	fmt.Println("index ready")
}
```

```json
{
  "database": "app",
  "port": 5432
}
```

```text
index ready
```

B3 stays as `CREATE INDEX CONCURRENTLY idx_users_email ON users (email);` for PostgreSQL, with a note "run outside a transaction block". Not verified on a live PostgreSQL server.

## Not run

- B1: syntax only; the install URL is fictional, so nothing was downloaded or executed.
- B3 against PostgreSQL: no server (Docker daemon down), see substitution above.

## Sources opened

- https://www.postgresql.org/docs/current/sql-createindex.html
