# Example run: Output Capture

A recorded run of `/content-output-capture` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Get the real terminal output for the commands in this post and replace the typed output in the draft. Redact anything identifying.

## The result

# Output capture - code-heavy-post.md

Date: 2026-12-29. Based on sample data (FICTIONAL post). Raw files: `a temporary folder`, `run2-out-NN.txt`, exit codes in `run*-exit-NN.txt`.

## Environment record

- OS: Darwin arm64 (macOS 27.2.1 per `sw_vers`)
- Python 3.12.7, go1.27.1 darwin/arm64, SQLite 3.45.3 (command-line shell `sqlite3`)
- Clean state: fresh `app.db` deleted and recreated before each command; commands run in a clean temp dir `a temporary folder`.
- Fixed environment: `NO_COLOR=1 LC_ALL=C TZ=UTC`.
- Deviation from the post prerequisites: the post targets PostgreSQL; this run used SQLite because no PostgreSQL server was available (Docker daemon not running). Output of any PostgreSQL-specific command is therefore NOT representative.
- The Go block was run in its corrected form (unused variable removed), since the original fails to compile.

## Capture table

| NN | Command | Exit code | Tool version | Deterministic (2 runs) | Normalisations |
|---|---|---|---|---|---|
| 01 | `python3 seed.py` (the post's Python block) | 0 | Python 3.12.7 | yes | none |
| 02 | `go run .` (corrected Go block) | 0 | go1.27.1 | yes | none |
| 03 | `sqlite3 app.db ".schema users"` | 0 | SQLite 3.45.3 | yes | none |
| 04 | `ls -l app.db` | 0 | macOS ls | NO. Runs 1 and 2 matched only because they fell in the same minute; a third run 62 s later showed `20:05` instead of `20:04`. | timestamp replaced by `<date>`; owner and group replaced by `<user> <group>` (redaction) |
| 05 | `python3 --version; go version` | 0 | as listed | yes | none |
| 06 | `sqlite3 app.db "CREATE INDEX CONCURRENTLY idx ON users (email);"` | 1 | SQLite 3.45.3 | yes | none; not usable as the post's output (see not captured) |

## Final output blocks

Captured with Python 3.12.7 on 2026-12-29 (SQLite stand-in not involved in the printed text):

```text
$ python3 seed.py
rows: 1000
```

Captured with go1.27.1:

```text
$ go run .
index ready
```

Captured with SQLite 3.45.3:

```text
$ sqlite3 app.db ".schema users"
CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, created_at TEXT);
```

Captured with macOS ls. Note: owner, group and modification time vary between runs and are replaced by markers; file size is 49152 bytes in all runs on this machine but depends on SQLite page size.

```text
$ ls -l app.db
-rw-r--r-- 1 <user> <group> 49152 <date> app.db
```

Redaction declared: the real owner name (our account) and group were removed; the real mtime replaced by `<date>`. No tokens, hostnames or emails appear. The `user%d@example.com` addresses in the Python block are the post's own sample data and are not printed.

## Draft versus captured

| Draft text | Captured text | Required change |
|---|---|---|
| `rows: 1000` (Python step) | `rows: 1000` | none |
| `index ready!` (Go step) | `index ready` | replace with `index ready` (the exclamation mark is not printed by the program) |
| (no output shown for `.schema` or `ls -l`) | as above | optional additions if the author wants them |

## Not captured

- `CREATE INDEX CONCURRENTLY` against PostgreSQL: not captured. No PostgreSQL server was reachable; the SQLite run returned `Error: in prepare, near "idx": syntax error`, which is a stand-in artefact. Keep any output for this step marked illustrative.
- The install step `curl -sSL https://lattice-sample.example/install.sh | sh`: not run, fictional host and remote script; keep illustrative.
- Original (uncorrected) Go block: its real output is a compile error `declared and not used: unused`, exit 1; it was not used for the final blocks.
