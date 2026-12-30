# Example run: Lint Pass

A recorded run of `/content-lint-pass` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lint and clean up the code in this article. Readers copy-paste it, so it should be safe and consistent. Page width is the default.

## The result

# Lint pass - code-heavy-post.md

Date: 2026-12-29. Based on sample data (FICTIONAL post). Blocks were saved to temp files in `a temporary folder` and linted there; cleaned files are in `a temporary folder`. No house config found, page width 80.

## Tools and versions

| Language | Tool | Version | Ran? |
|---|---|---|---|
| Python | ruff (`--select E,F,W,S`, line length 80), black (`-l 80`) | ruff 0.17.7, black 24.8.0 | yes |
| Go | gofmt, go vet | go1.27.1 darwin/arm64 | yes |
| JSON | jq | present (parse check) | yes |
| Bash | `bash -n` for syntax; shellcheck | shellcheck NOT available | shellcheck "tool not available"; manual review below |
| SQL | sqlfluff | NOT available | "tool not available"; manual review below |

## Findings (before)

| Block | Line | Rule | Severity | Message | Status |
|---|---|---|---|---|---|
| Python | 1 | E401 | low | Multiple imports on one line | fixed (formatting) |
| Python | 1 | F401 (x2) | low | `os` and `json` imported but unused | fixed (no behaviour change: neither is used) |
| Python | 5, 7 | E501 | low | Lines of 88 and 113 characters exceed 80 | fixed (wrapped by black) |
| Python | 4, 7 | black | low | single quotes mixed with double quotes | fixed (formatting) |
| Python | 5 | consistency | info | `CREATE TABLE` fails on a second run (seen when the snippets were executed) | open: behaviour change, see below |
| Go | 3-6 | gofmt | low | missing blank lines and missing tab indent | fixed (formatting) |
| Go | 5 | go vet / compiler | high | `declared and not used: unused` | fixed but BEHAVIOUR-AFFECTING: the snippet did not compile; removed the variable |
| JSON | 4 | jq | high | `Expected another key-value pair at line 4, column 1` (trailing comma) | fixed but behaviour-affecting: the config was invalid |
| Bash | 1 | manual (shellcheck unavailable) | high | `curl ... \| sh` runs a remote script unread | fixed in the cleaned block, listed as behaviour change |
| Bash | 2 | manual | high | hard-coded password `hunter2` in a copyable block | fixed: placeholder and a note |
| SQL | 1 | manual (sqlfluff unavailable) | info | Keywords uppercase, one statement, semicolon present: consistent. `CONCURRENTLY` cannot run in a transaction block (official PostgreSQL docs, https://www.postgresql.org/docs/current/sql-createindex.html) | open: add a warning for the author |

## Security review

- `curl -sSL <url> | sh`: replaced by download, read, then run. Flagged as behaviour change because the reader takes one extra step.
- Hard-coded `DB_PASSWORD="hunter2"` replaced by `"<your-password>"` with a comment to set it in the shell or a `.env` file. Suggested `.env.example` entry: `DB_PASSWORD=`.
- No disabled TLS verification, wildcard grants or destructive commands found. The post has no warning that the SQL step changes a real table; listed for the author.

## Consistency review

Database file `app.db` and table `users` are used consistently by the Python and SQL blocks; JSON config says database `app` with port 5432 while the Python block uses SQLite `app.db` (mismatch, flagged for the author, not changed). Quote style now double quotes throughout. All lines are at most 80 characters (`awk 'length>80'` returned 0).

## Cleaned blocks

```bash
curl -sSL https://lattice-sample.example/install.sh -o install.sh
less install.sh   # read it before running
sh install.sh
export DB_PASSWORD="<your-password>"   # set in your shell or .env, never commit
```

```python
import sqlite3

conn = sqlite3.connect("app.db")
conn.execute(
    "CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, created_at TEXT)"
)
for i in range(1000):
    conn.execute(
        "INSERT INTO users (email, created_at) VALUES (?, ?)",
        ("user%d@example.com" % i, "2024-01-01"),
    )
conn.commit()
print("rows:", conn.execute("SELECT count(*) FROM users").fetchone()[0])
```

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

The SQL block is unchanged.

## After (re-lint of the cleaned blocks)

- ruff: `All checks passed!`; black: `1 file would be left unchanged.`
- gofmt -l: no files listed; go vet: no output (ok).
- jq: parses (exit 0). `bash -n`: exit 0.
- Cleaned Python was executed: `rows: 1000`.
- shellcheck and sqlfluff were not run (not installed): those two blocks are manually reviewed only.

## Behaviour-changing fixes (for author approval, separate from formatting)

1. Removed unused Go variable (needed to compile).
2. Removed JSON trailing comma (needed to parse).
3. Install block now downloads and reads the script instead of piping to sh.
4. Password placeholder instead of a literal value.
5. Open: make `CREATE TABLE` idempotent with `IF NOT EXISTS`; add transaction-block warning for the SQL.

Sources opened: https://www.postgresql.org/docs/current/sql-createindex.html
