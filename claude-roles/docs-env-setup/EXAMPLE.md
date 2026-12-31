# Example run: Env Setup

A recorded run of `/docs-env-setup` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Several pages say different things about installing and DATABASE_URL (docs/install.md, docs/postgres.md, docs/mysql.md, docs/reference/env.md, docs/faq.md, docs/quickstart.md) and users are confused. Write one authoritative setup page. Facts are in product-brief.md and release/commits.md, failures in data/support-tickets.csv.

## The result

---
title: Install and configure Lattice
url: /docs/setup
date: 2026-12-30
---

> **Sample data notice.** Lattice and everything in this file are made up for a skill demonstration. Facts come only from `product-brief.md`, `release/commits.md`, the existing docs pages and `data/support-tickets.csv`. The `tools/lattice` stand-in prints only `lattice 1.0.0-rc1 (stand-in)` and was not used to confirm real behaviour. Where sources are silent this page says "unknown, to confirm". Applies to Lattice 1.0.0-rc1 (release 1.0 is due in about six weeks).

# Install and configure Lattice

This page is the single place for installing Lattice and setting `DATABASE_URL`.

## Prerequisites

| Requirement | Minimum version | How to check | Where to get it |
| --- | --- | --- | --- |
| Supported OS: macOS (Intel, Apple silicon), Linux (x86_64, arm64), Windows | Windows and macOS/Linux OS minimum versions: unknown, to confirm | n/a | n/a |
| Database: PostgreSQL | 12 (12 to 16 supported) | `psql --version` (or `SELECT version();`) | Your database provider |
| Database: MySQL | 5.7 (5.7 and 8.0 supported; 8.0 stable in 1.0.0-rc1) | `mysql --version` | Your database provider |
| Database: SQLite | Beta, version unknown, to confirm | `sqlite3 --version` | Not for production use until stable; production readiness unknown, to confirm |
| Go toolchain | Not needed to run Lattice (one binary). Only if building from source: the build uses Go 1.23 (`chore: bump go to 1.23`); building from source is not documented, to confirm | `go version` | n/a |
| Network access to the database | n/a | see Verify below | n/a |

## Install

Only methods confirmed by the sources are listed. Recommended method first.

### 1. Binary download (macOS, Linux, Windows)

Download the binary for your OS and architecture from the releases page and put it on your `PATH`.

| Platform | Download name seen in sources (`mdx/quickstart.mdx`) |
| --- | --- |
| macOS, Apple silicon (arm64) | `darwin-arm64` |
| macOS, Intel | name unknown, to confirm |
| Linux, x86_64 | `linux-amd64` |
| Linux, arm64 | name unknown, to confirm |
| Windows | name unknown, to confirm |

Example (macOS Apple silicon; the URL comes from the draft quickstart and is a sample address):

```bash
curl -L https://lattice-demo.example/dl/darwin-arm64 -o lattice
chmod +x lattice
sudo mv lattice /usr/local/bin/   # any folder on PATH works
```

Architecture note: pick the binary that matches your CPU. Ticket 11 reports the wrong binary being linked on Apple silicon after following the old Install page, which listed only macOS (Intel).

Checksums: none are offered in the sources. Unknown, to confirm.

### 2. Docker

Official image, published since the release after 0.9.2 (#515): `ghcr.io/lattice-demo/lattice`. Tags, entrypoint and how to pass `DATABASE_URL`: unknown, to confirm. Passing it with `-e DATABASE_URL` is the standard Docker mechanism and is [predicted] to work.

```bash
docker pull ghcr.io/lattice-demo/lattice
```

### 3. GitHub Actions

A setup step exists: `lattice-demo/setup-lattice@v1`. Its inputs (version, etc.) are unknown, to confirm. No example is given because no source documents it.

### To confirm (no steps written)

Homebrew, apt/yum, Scoop/winget, `go install`, building from source, Windows install details, uninstall.

### Uninstall

The sources describe no uninstall procedure. For the binary download, removing the file you placed on your `PATH` is the expected approach [predicted]; confirm with engineering before publishing. Docker: `docker rmi ghcr.io/lattice-demo/lattice`.

## Configure

### File

- Name: `lattice.yaml` (since 1.0.0-rc1; `lattice.toml` is no longer read, ticket 15). Convert an old file with `lattice config migrate` (#490).
- Location: created by `lattice init` in the current folder (`docs/init.md`). Whether other locations or a `--config` flag exist: unknown, to confirm.

### Precedence

Highest first. The sources do not state the full order.

| Order | Source | Status |
| --- | --- | --- |
| 1 | Command-line flag | unknown, to confirm whether a flag for the connection string exists |
| 2 | `DATABASE_URL` environment variable | Confirmed to work for every driver (brief). `docs/reference/env.md` (old) says the env var overrides `db` in the file, but that page documents the removed `LATTICE_DB`; precedence of `DATABASE_URL` versus `db`: unknown, to confirm |
| 3 | `db` in `lattice.yaml` | exists (`docs/reference/config.md`) |
| 4 | Default | none documented, unknown |

### Variables

| Variable | Type | Default | Example | Status | Verified in |
| --- | --- | --- | --- | --- | --- |
| `DATABASE_URL` | string (connection URL) | unknown, to confirm | `postgres://user:pass@host:5432/appdb` (sample) | Current, works for every driver | `product-brief.md`, #491, #507 |
| `LATTICE_DB` | string | n/a | n/a | **Deprecated per the brief; no longer read since #507.** Use `DATABASE_URL` | `product-brief.md`, `release/commits.md` #507 |
| `MYSQL_URL` | string | n/a | n/a | **Removed in 0.9 per the brief; commits show it is no longer read (#507).** Use `DATABASE_URL` | `product-brief.md`, `release/commits.md` #507 |

Driver selection: the driver is read from the `DATABASE_URL` scheme (#491). Examples for the scheme names: `postgres://` (as in the sample above); the MySQL scheme (`mysql://`) is [predicted], to confirm. The `--driver` flag was removed from `lattice init` in 1.0.0-rc1 (#491).

PostgreSQL TLS: connections use `sslmode=require` by default (`docs/postgres.md`, unverified against code). How to change it: unknown, to confirm.

### Config file keys

| Key | Type | Default | Example | Verified in |
| --- | --- | --- | --- | --- |
| `db` | string | unknown, to confirm | `db: postgres://...` | `docs/reference/config.md` (type and default not stated) |
| `apply.timeout` | integer, seconds | 30 (seconds) | `apply.timeout: 60` | `product-brief.md`, #509 (applies to every statement) |
| `migrations.dir` | string (path) | unknown, to confirm (`init` creates `migrations/`) | `migrations.dir: migrations` | `docs/reference/config.md`, `docs/init.md` |

## Verify

1. Print the version:

   ```bash
   lattice version
   ```

   Expected: a line starting with `lattice` followed by the version, for example `lattice 1.0.0-rc1`. (The sample stand-in prints `lattice 1.0.0-rc1 (stand-in)`; the real output format is unverified.)

2. Connection or health check: the CLI reference lists `init`, `plan`, `apply`, `status`, `version` (`docs/reference/cli.md`; the stand-in also lists `shadow run` and `config migrate`). There is no documented dedicated connection check. A [predicted] way to confirm connectivity is `lattice status`, which lists applied migrations and needs a database connection. Expected output: an empty list on a fresh database (unverified), to confirm.

```bash
export DATABASE_URL="postgres://user:pass@localhost:5432/appdb"
lattice status
```

## Troubleshooting

| Symptom | Cause | Fix | Source |
| --- | --- | --- | --- |
| `no such flag --driver` on `lattice init` | `--driver` was removed in 1.0.0-rc1 (#491); the old quickstart still shows it | Drop the flag and set `DATABASE_URL`; the driver comes from its scheme | Ticket 1 |
| `lattice.toml` ignored or `init` creates `lattice.yaml` while docs show `.toml` | Config format changed in 1.0.0-rc1 (#490) | Run `lattice config migrate`, then edit `lattice.yaml` | Tickets 7, 15 |
| Unsure where to set the connection string; three pages disagree | Old pages named `MYSQL_URL`, `LATTICE_DB`, or "the config file" | Use `DATABASE_URL` for every database | Ticket 12 |
| Setting `MYSQL_URL` or `LATTICE_DB` has no effect | Neither is read since #507 | Rename to `DATABASE_URL` | Predicted from #507 |
| Wrong binary on Apple silicon | Old Install page listed only Intel macOS | Download the `darwin-arm64` build | Ticket 11 |
| Looking for a Docker image | Old Install page said binary only | Use `ghcr.io/lattice-demo/lattice` | Ticket 8 |
| Need a GitHub Actions setup | No page existed | Use `lattice-demo/setup-lattice@v1` (inputs unknown, to confirm) | Tickets 2, 16 |
| MySQL 8 unclear | MySQL page said 5.7 only | MySQL 5.7 and 8.0 are supported | Ticket 18 |
| `lattice: command not found` | Binary not on `PATH` | Move it to a folder on `PATH` or open a new shell | Predicted |
| `permission denied` running the binary on macOS/Linux | Download is not executable | `chmod +x lattice` | Predicted |
| macOS blocks the binary as from an unidentified developer | Gatekeeper on unsigned downloads | Whether the binary is signed: unknown, to confirm | Predicted |
| Connection fails with TLS or `sslmode` error against a local Postgres | Default is `sslmode=require` | Use a server with TLS or set `sslmode` in the URL (parameter handling unverified) | Predicted |
| Apply stops after 30 seconds | Default `apply.timeout` is 30s | Raise `apply.timeout` in `lattice.yaml` | Ticket 4 |

---

# Source of truth and contradictions

Facts were taken from `product-brief.md` and `release/commits.md` (treated as authoritative for 1.0.0-rc1). No code or `--help` output was available beyond the stand-in CLI, which prints `lattice 1.0.0-rc1 (stand-in)` and a usage line; it confirms the command names `init|plan|apply|status|shadow run|config migrate|version` only for the stand-in.

| Fact | Source of truth | Contradicting page | Resolution |
| --- | --- | --- | --- |
| Connection variable | `DATABASE_URL` for every driver (brief, #507) | `docs/mysql.md`: `MYSQL_URL` (removed); `docs/reference/env.md`: `LATTICE_DB` (deprecated, not read); `docs/faq.md`: "in the config file" only; `docs/postgres.md` and `docs/init.md` correct | Use `DATABASE_URL`; list the old names as removed |
| Precedence of env var vs `db` | not stated | `docs/reference/env.md` says env overrides file, but for `LATTICE_DB` | Written as unknown, to confirm |
| Config file | `lattice.yaml` (#490) | `docs/quickstart.md` step 2 and 3: `lattice.toml`, `[db]`; `docs/quickstart.md` states Version 0.9.2 | Use `lattice.yaml`; the quickstart must be updated |
| `--driver` flag | removed (#491) | `docs/quickstart.md`: `lattice init --driver postgres` | Removed; driver from URL scheme |
| How the driver is chosen after removal | URL scheme (#491) | `docs/changelog.md`: "set `driver` in the config instead" | Conflict: used the commit message; confirm with engineering whether a `driver` key exists |
| Platforms | macOS Intel+Apple silicon, Linux x86_64+arm64, Windows (brief) | `docs/install.md`: macOS Intel, Linux x86_64, Windows only | Brief wins |
| Install channels | binary and Docker image (brief, #515) | `docs/install.md`: "download binary" only | Add Docker; GitHub Actions step exists |
| MySQL versions | 5.7 and 8.0 (brief; 8.0 stable, #498) | `docs/mysql.md`: 5.7 only | Both listed. Note: brief says 8.0 added in 0.9 while #498 says it moved from experimental to stable after 0.9.2; stability level in 0.9 unclear |
| MySQL 8.0 in the 1.0 rc | stable (#498) | `docs/mysql.md` | See above |
| Quickstart snippet | `snippets/install.mdx` only says to check with `lattice version` | `mdx/quickstart.mdx` | Fine; the mdx download tabs list only Apple silicon and Linux amd64 |
| `LATTICE_DB` status | brief says "deprecated", commits #507 say "no longer read" | each other | Treated as not read per commits; confirm |

# Pages to update or redirect

| Page | Action |
| --- | --- |
| `docs/install.md` | Replace with this page or redirect `/docs/install` to `/docs/setup`; add arm platforms, Docker, Actions |
| `docs/postgres.md` | Keep the DB notes; link here for `DATABASE_URL` |
| `docs/mysql.md` | Replace `MYSQL_URL` with `DATABASE_URL`; change version line to 5.7 and 8.0; link here |
| `docs/reference/env.md` | Rewrite to the variable table above; drop `LATTICE_DB` except as a "removed" note |
| `docs/faq.md` | Change "in the config file" to link here |
| `docs/quickstart.md` and `mdx/quickstart.mdx` | Remove `--driver`, `lattice.toml`, `[db]`, Version 0.9.2; link Install here |
| `docs/init.md` | Link here for variable details |
| `docs/reference/config.md` | Add types, defaults and precedence once confirmed |
| `docs/changelog.md` | Reconcile the "driver in config" line with #491 |
| `snippets/install.mdx` | Link here from the verify line |

# Limits and not verified

- No code, real binary or real `--help` was available; all facts are from the docs, brief, commits and tickets (18 tickets read; 5 relate to install or configuration directly: 1, 7, 8, 11, 12, plus 2, 15, 16, 18 touching it indirectly).
- Download names for Intel macOS, Linux arm64 and Windows, checksums, uninstall, Docker details, Actions inputs, OS minimums and several defaults are unknown, to confirm.
- Nothing was executed except `tools/lattice version` and `--help` on the stand-in.
