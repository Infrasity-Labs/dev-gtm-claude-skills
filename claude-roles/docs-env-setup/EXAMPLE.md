# Example run: Env Setup

A recorded run of `/docs-env-setup` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Three of our pages say different things about installing and DATABASE_URL, and users are confused. Write one authoritative setup page.

## The result

# Env setup: Lattice (quickstarts/env-setup-2026-12-29.md)

Based on sample data (FICTIONAL). Facts come from the brief, the commit list for v0.9.2 to v1.0.0-rc1 and 14 support tickets. The product binary was not available, so nothing here was checked against `--help`. Every fact has a Source tag: `brief`, `commits #n`, `ticket n`, `quickstart`. Unverified facts say so.

# Set up Lattice

## Prerequisites
| Requirement | Minimum version | How to check | Where to get it |
|---|---|---|---|
| A database: PostgreSQL or MySQL 8.0 (SQLite is beta) | PostgreSQL minimum: unknown, to confirm. MySQL 8.0 (stable per commits #498) | connect with your usual client | your provider |
| One install channel: the release binary, or Docker | Docker version: unknown, to confirm | `docker --version` | docker.com |
| Network access from where you run Lattice to the database | n/a | connect with your usual client from the same machine or container | n/a |

Go is not listed: building from source is not described in any source, so it is not documented here (commit "bump go to 1.23" shows the toolchain version only).

## Install
Supported operating systems and CPU architectures: unknown, to confirm. The quickstart says "No checksum, no OS list", so no checksum is published today (quickstart). Apple silicon: ticket 11 reports the wrong binary was linked.

**Recommended: release binary** (the channel the current docs describe; source: quickstart).
1. Download the binary for your OS and CPU from the releases page. The page URL is not in the sample files: to confirm.
2. Put it on your PATH.
3. Verify (see below).
Uninstall: delete the binary you placed on your PATH.

**Alternative: Docker image** `ghcr.io/lattice-sample/lattice` (commits #515; source ticket 8 shows docs did not mention it). The arm64 tag is unconfirmed.
```bash
docker pull ghcr.io/lattice-sample/lattice
```
Uninstall: `docker rmi ghcr.io/lattice-sample/lattice`.

## Configure
Run `lattice init --db postgres` (flag `--db`, formerly `--driver`; source commits #491). It creates `lattice.yaml` (formerly `lattice.toml`; source commits #490). If you have an old `lattice.toml`, run `lattice config migrate` (commits #490).

### Settings
| Name | Type | Default | Example | Verified where |
|---|---|---|---|---|
| `--db` flag | driver name | unknown, to confirm | `postgres` | commits #491; accepted values not verified |
| `lattice.yaml` | file | created by `lattice init` | n/a | commits #490; location not verified |
| `apply.timeout` | duration | 5m since 1.0.0-rc1, was 30s | `10m` | commits #509; exact YAML nesting not verified |
| `DATABASE_URL` | connection string | unknown | `postgres://<USER>:<PASSWORD>@localhost:5432/<DBNAME>` | ticket 12 only; whether the binary reads this name is unverified |

### Precedence
Order of flag, environment variable, file and default: unknown, to confirm. Do not rely on any order until a maintainer states it.

## Verify
Version command: unknown, to confirm against `lattice --help`. Connection check and expected output: unknown, to confirm. A safe check is to run `lattice plan` on an empty `migrations/` directory against a throwaway database; the expected output is not verified.

## Troubleshooting
| Symptom | Cause | Fix | Origin |
|---|---|---|---|
| `no such flag --driver` | `--driver` was renamed to `--db` | use `lattice init --db postgres` | ticket 1, commits #491 |
| `init` created `lattice.yaml`, docs say `lattice.toml` | the file format changed | use `lattice.yaml`; run `lattice config migrate` for old files | ticket 7, commits #490 |
| Wrong binary on Apple silicon | cause unknown (release packaging or the wrong download) | use the arm64 download once confirmed, or try the Docker image | ticket 11 |
| Migration times out after 30s | old default of 30s | set `apply.timeout`; default is 5m from 1.0.0-rc1 | ticket 4, commits #509 |
| Three pages name the connection variable differently | docs contradiction | see the contradictions section | ticket 12 |
| `lattice: command not found` | binary not on PATH | add its folder to PATH | predicted, not from a ticket |
| Container cannot reach the database on localhost | localhost inside the container is the container | use a host address or a Docker network | predicted, not from a ticket |

## Source of truth and contradictions
| Fact | Conflict | Chosen resolution |
|---|---|---|
| Config file | quickstart says `lattice.toml`; commits say `lattice.yaml`; its own note says yaml | `lattice.yaml` (commits #490) |
| Init flag | quickstart says `--driver`; commits say `--db` | `--db` (commits #491). Whether 0.9.2 already used it conflicts between ticket 1 and the commit list: to confirm |
| Install channels | docs say binary only; commits add a Docker image | document both (commits #515) |
| Timeout default | ticket says 30s; commits say 5m | 5m for 1.0.0-rc1, 30s before |
| Connection variable | ticket 12: "three pages say different things"; the pages and names are not supplied | not resolved: ask the maintainer which name the binary reads, then update every page |

## Pages to update or redirect
- `/docs/quickstart` (steps 1 to 3): link here, remove its own setup text.
- `/docs/install`: replace with this page or redirect.
- `/docs/reference/config`: link here and add `apply.timeout`.
- The two other pages that name the connection variable: not identified, to confirm.
