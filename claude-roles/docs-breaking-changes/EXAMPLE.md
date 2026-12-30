# Example run: Breaking Changes

A recorded run of `/docs-breaking-changes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What breaks in 1.0.0-rc1 for users? Commits are in release/commits.md, docs in docs/, tickets in data/support-tickets.csv. We follow semver.

## The result

# Breaking changes: Lattice 0.9.2 to 1.0.0-rc1

Lattice and all data here are made up (sample project). The `tools/lattice` CLI is a stand-in; its output below shows what the stand-in does, not real product behaviour beyond what `release/commits.md` states.

Sources: `release/commits.md` (14 entries, #490 to #520), `docs/`, `product-brief.md`, `data/support-tickets.csv` (18 tickets), `api/sdk-python/CHANGELOG.md`. Versioning policy: semver (stated by the owner).

## Summary table

| # | Change | Surface | Affected | Detect | Fix | Severity |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `lattice.toml` replaced by `lattice.yaml` (#490) | Config format | Everyone with a 0.9.x project | Stand-in prints `warning: lattice.toml is ignored in 1.0` and then fails with E1001 if no DB is set; `ls lattice.toml` | `lattice config migrate` | Blocks upgrade |
| 2 | `--driver` removed from `init` (#491) | CLI flag | Scripts, CI and the quickstart calling `lattice init --driver ...` | Error `unknown flag: --driver`, exit 2 | Drop the flag; use a `DATABASE_URL` whose scheme names the driver | Blocks upgrade (scripts) |
| 3 | `MYSQL_URL` and `LATTICE_DB` no longer read (#507) | Environment variables | MySQL users; anyone using `LATTICE_DB` | `grep -rn "MYSQL_URL\|LATTICE_DB"` over scripts, CI, `.env`; at runtime E1001 "no database" | Use `DATABASE_URL` | Blocks upgrade (when it is the only source of the connection string) |
| 4 | `apply.timeout` honoured for every statement (#509) | Behaviour | Anyone with long single statements | Not detectable by error text in the source; see section 4 | Set `apply.timeout` explicitly | Breaks some setups (silent) |
| 5 | `lattice dry-run` deprecated, removal in 1.2 (#502) | CLI command | Users of `dry-run` | Stand-in prints a deprecation warning on stderr | Use `lattice plan` | Cosmetic now, break in 1.2 |
| 6 | Python SDK: `Client.make_plan()` renamed `create_plan()` (0.4.0) | SDK | Cloud SDK users | `grep -rn make_plan` | Rename calls | Breaks some setups |
| 7 | MySQL 5.7 docs vs 8.0 stable (#498) | Support matrix | MySQL users | n/a | n/a | Not a break; see questions |

Count: 6 breaks (items 1 to 6) plus 1 note. Items 1 to 3 are marked BREAKING or are removals in the commit list; 4 to 6 are not labelled BREAKING in the source but change behaviour or names.

Other commits reviewed and ruled out as not breaking: shadow run (#512, new command), MySQL stable (#498), rollback drops partial indexes (#505, see "Silent changes considered"), docker image (#515), go 1.23 bump, plan 3x faster (#511), typo docs, cloud audit export (#518) and notifications (#520), all additive.

## 1. Config file: `lattice.toml` becomes `lattice.yaml`  (blocks upgrade)

Class: renamed/format change. Affected: every project with `lattice.toml`. Ticket 15 (lattice.toml ignored after upgrade) and ticket 7 (init created yaml, quickstart shows toml) confirm it. Automated migration: yes, `lattice config migrate` (#490).

Silent aspect: the old file is ignored, not rejected. In the stand-in, only a stderr warning appears; if `DATABASE_URL` is set the command may carry on with defaults.

Before:
```text
lattice.toml          # connection string under [db]  (quickstart.md)
```
After (default file written by `lattice init` in the stand-in):
```yaml
db: ${DATABASE_URL}
apply:
  timeout: 30s
migrations:
  dir: migrations
```
Fix:
```bash
lattice config migrate
```
Stand-in result when no toml exists: `error: no lattice.toml to migrate`, exit 2. The real output of a successful migrate is not in the source.

## 2. `lattice init --driver` removed  (blocks upgrade for scripts)

Class: removed flag. The driver now comes from the `DATABASE_URL` scheme (#491).

Before:
```bash
lattice init --driver postgres
```
After:
```bash
export DATABASE_URL="postgres://..."   # scheme selects driver
lattice init
```
Detect: `grep -rn -- "--driver"` in scripts and CI. Stand-in error: `unknown flag: --driver (removed in 1.0; the driver comes from the DATABASE_URL scheme)`, exit 2. Quickstart (`docs/quickstart.md`) and `examples/api-samples.md` still show the old command.

Contradiction: `docs/changelog.md` tells users to "set `driver` in the config instead". The commit says the scheme is the source. No `driver` key appears in `docs/reference/config.md`. Treat the changelog as wrong until the maintainer confirms (question 1).

## 3. `MYSQL_URL` and `LATTICE_DB` no longer read  (blocks upgrade)

Class: removed environment variables (#507). Affected: MySQL users (`docs/mysql.md` says to set `MYSQL_URL`) and anyone following `docs/reference/env.md` (`LATTICE_DB`). Ticket 12 shows users already confused about where to set `DATABASE_URL`.

Before:
```bash
export MYSQL_URL="mysql://..."     # or
export LATTICE_DB="postgres://..."
```
After:
```bash
export DATABASE_URL="mysql://..."
```
Detect: `grep -rn "MYSQL_URL\|LATTICE_DB" .` in CI config, shell profiles, Dockerfiles, `.env`. Stand-in with only `LATTICE_DB` or `MYSQL_URL` set and no `db` key: `error: no database. Set DATABASE_URL or db in lattice.yaml (E1001)`, exit 2. Automated migration: none in the source.

Contradiction: `product-brief.md` says `LATTICE_DB` is "deprecated" and `MYSQL_URL` "removed in 0.9", but the commit for 1.0.0-rc1 removes both now, and the docs still document both. Whether `LATTICE_DB` was merely deprecated in 0.9.2 (so this is the first removal) is unknown (question 2).

## 4. `apply.timeout` now honoured for every statement  (breaks some setups, silent)

Class: behaviour change (#509), labelled `fix:` in the source. The default stays 30s. Before, the timeout was apparently not enforced on every statement (inferred from the word "now"; the old behaviour is not described). Statements that used to run past 30s may now be cancelled. Ticket 4 ("Migration timed out after 30s") shows the effect, though it was filed with 0.9.x era docs, so which version it came from is not stated.

Before and after: exact old behaviour is not in the source. Annotated text:
```text
0.9.2: apply.timeout not applied to some statements (not in the source which ones)
1.0.0-rc1: apply.timeout (default 30s) applies to every statement
```
Fix: set a longer value in `lattice.yaml`:
```yaml
apply:
  timeout: 120s
```
Detect: no documented error message or exit code for a timeout (`docs/reference/exit-codes.md` lists only 0, 1, 2). Not verified; do not rely on a grep. Review migrations with statements expected to take over 30s (large index builds, backfills). Note: `docs/reference/config.md` says only "How long to wait", with no unit or default; `product-brief.md` says seconds, but the config examples use `30s`. Unit format is unconfirmed.

## 5. `lattice dry-run` deprecated  (cosmetic now; breaks in 1.2)

Class: deprecation (#502), not a removal in rc1. Stand-in prints `warning: lattice dry-run is deprecated and will be removed in 1.2. Use lattice plan.` on stderr, and runs.

Before: `lattice dry-run`  After: `lattice plan`.
Detect: `grep -rn "dry-run"` in scripts and CI. Scripts that treat stderr output as failure may break now. `dry-run` is not in `docs/reference/cli.md` (commands listed: init, plan, apply, status, version), so docs never described it.

## 6. Python SDK `make_plan()` renamed `create_plan()`  (breaks some setups)

Class: renamed, old name removed (`api/sdk-python/CHANGELOG.md`, 0.4.0). This is a Cloud SDK change from 0.3.0 to 0.4.0, not part of the CLI 0.9.2 to 1.0.0-rc1 diff, and the commit list does not mention it. Included because it is an unflagged removal in the same release train. Whether SDK 0.4.x ships with 1.0.0-rc1 is not stated (question 4). The SDK changelog does mark it `breaking:`.

Before:
```python
client.make_plan(...)
```
After:
```python
client.create_plan(...)
```
Detect: `grep -rn make_plan`. Argument lists are not in the source; arguments shown as `...`. `examples/create_plan.go` is the Go example and was not diffed. Python `Client(timeout=)` also changed in SDK 0.4.1: "now honoured for every request" (same silent class as item 4).

## Silent changes considered

- Old config ignored (item 1): silent, reported.
- `apply.timeout` (item 4): silent, reported.
- Env vars no longer read (item 3): silent if `db` is set elsewhere; otherwise an error.
- SDK `Client(timeout=)` now honoured (SDK 0.4.1): silent, reported in item 6.
- Rollback now drops partially created indexes (#505): a behaviour change in rollback. Ticket 10 reports a partial index left behind, so users may have written cleanup around it. Not classed as a break, since it fixes the stated behaviour, but scripts that drop leftovers manually could fail if they now find nothing (`DROP INDEX` without `IF EXISTS`). Not verified.
- `plan` 3x faster (#511): no output change stated; output format not evidenced.
- Exit codes: `docs/reference/exit-codes.md` lists 0, 1, 2 only; the stand-in uses E1001 and E1002 error codes. Not verified whether codes changed.
- Default values: only `apply.timeout` (unchanged at 30s) is evidenced.
- API requests and responses: `api/openapi.yaml` is one version ("0.4") with no earlier spec to diff. Not evidenced.
- Output formats of `plan`/`apply`/`status`: not evidenced.

## Semver assessment

Version 0.9.2 to 1.0.0-rc1 is a major bump (0.x to 1.0), so breaking changes are allowed under semver. Under strict semver, 0.x makes no stability promise anyway. No break is hidden in a minor release in the CLI. Caveats:
- The deprecation (#502) is correctly planned for 1.2, a minor release: removing a deprecated command in a minor release breaks semver. Recommend removing it in 2.0, or keep it until then. If 1.2 is kept, say so as a deliberate exception.
- SDK 0.3.0 to 0.4.0 removed `make_plan` in a minor release of a 0.x package; acceptable for 0.x, but a compat alias would have helped.
- A rc is not a final version; the break list should be frozen before 1.0.0.
- Recommend: keep `lattice.toml` reading with a warning or error (not silent ignore) in 1.0.

## Not verified / questions for the maintainer

1. `docs/changelog.md` says set `driver` in the config; #491 says the driver comes from the `DATABASE_URL` scheme. Which is right? Is there a `driver` config key?
2. Was `LATTICE_DB` removed in rc1 (#507) or only deprecated? `product-brief.md` says deprecated; the docs still document it.
3. What exactly did `apply.timeout` do before (#509)? Which statements ignored it? What error and exit code appear on timeout? What unit formats are valid (`30s`, `120`)?
4. Does SDK 0.4.x ship with 1.0.0-rc1? Does the REST API change at all (only one spec version in the repo)?
5. What does `lattice config migrate` print and change? Does it keep the toml file, and does it handle `[db]` values that reference environment variables? Only the stand-in's error path was observed.
6. Do `plan`, `apply`, `status` output formats or exit codes change in 1.0?
7. Does a rollback cleaning partial indexes affect existing scripts? MySQL 8.0 is now stable (#498) but `docs/mysql.md` and ticket 18 say 5.7; the docs need updating.
8. No telemetry on usage of the affected features was provided.

## Docs that are now wrong (found while auditing)
- `docs/quickstart.md` lines 12 to 13: `--driver`, `lattice.toml`.
- `docs/mysql.md`: `MYSQL_URL`, MySQL 5.7.
- `docs/reference/env.md`: `LATTICE_DB`.
- `docs/changelog.md`: `driver` in config; no mention of #507, #509, #502.
- `examples/api-samples.md` line 28: `--driver`.

## What I ran
Stand-in `tools/lattice` in a temporary folder (version, init, init --driver, config migrate, plan, dry-run, env var checks). No server started. The folder was deleted.
