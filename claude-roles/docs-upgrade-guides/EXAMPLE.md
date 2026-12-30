# Example run: Upgrade Guides

A recorded run of `/docs-upgrade-guides` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the upgrade guide from 0.9.2 to 1.0.0-rc1. Facts are in release/commits.md, docs/changelog.md and data/support-tickets.csv. tools/lattice is a runnable stand-in; try `lattice config migrate` in a scratch folder.

## The result

---
title: Upgrade from 0.9.2 to 1.0.0-rc1
date: 2026-12-30
---

# Upgrade from Lattice 0.9.2 to 1.0.0-rc1

> Lattice and all data here are made up (sample project). Commands marked "tried" were run against `tools/lattice`, a stand-in CLI, not a real product. Facts come from `release/commits.md` (PR numbers in brackets), `docs/changelog.md` and `data/support-tickets.csv` (18 tickets). No separate breaking-changes page exists, so each change links to its PR instead.

## Who this is for
Anyone running Lattice 0.9.2 who wants to move to the 1.0.0-rc1 release candidate. It is a release candidate: try it in staging first.

## Supported paths
| From | To | Status |
| --- | --- | --- |
| 0.9.2 | 1.0.0-rc1 | Covered by this guide |
| Earlier 0.9.x patches | 1.0.0-rc1 | Not in the source. Upgrade to 0.9.2 first (the only 0.9 release in the changelog) and then follow this guide. [to confirm] |
| 0.8 or older | 1.0.0-rc1 | Not in the source. [to confirm] |

What happens on an unsupported jump is not in the source. Treat it as unsupported and stage it.

Install methods in the source: the binary (`docs/install.md`) and a new official Docker image `ghcr.io/lattice-demo/lattice` (#515). No package manager is mentioned anywhere, so none is covered.

## Preflight
1. Current version: `lattice version`. You should be on 0.9.2.
2. Back up the config and migrations:
   ```sh
   cp lattice.toml lattice.toml.bak
   cp -r migrations migrations.bak
   ```
3. Back up the database with your database's own tool. Lattice has no backup command in the source.
4. Find usage that 1.0 removes or ignores:
   ```sh
   grep -rn -e "--driver" -e "MYSQL_URL" -e "LATTICE_DB" -e "dry-run" -e "lattice.toml" . --include="*.sh" --include="*.yml" --include="*.yaml" --include="Makefile" --include="Dockerfile"
   ```
5. Dry run: there is no upgrade dry run. After step 2 of the procedure below, `lattice plan` and the new `lattice shadow run` (#512) show what would be applied without changing your database (tried: `plan` printed the pending migration; behaviour of `shadow run` against a real database is not verified).
6. Note your `apply.timeout`, if you set one (see change 4).

## Steps
Do these in order.

1. **Install the new version.**
   - Binary: download 1.0.0-rc1 from the releases page and replace the old binary on your PATH. (The releases URL is not in the source.)
   - Docker: `docker pull ghcr.io/lattice-demo/lattice` (#515). The tag for 1.0.0-rc1 is not in the source; pin the one you verify.
   - Check: `lattice version`
2. **Migrate the config.** In your project folder:
   ```sh
   lattice config migrate
   ```
   Tried: output was `wrote lattice.yaml from lattice.toml`. In the stand-in, it writes `lattice.yaml` with `db`, `apply.timeout: 30s` and `migrations.dir: migrations`, leaves `lattice.toml` in place, and overwrites an existing `lattice.yaml` without asking. Review the result and re-add any custom values by hand (see change 1).
3. **Move environment variables to `DATABASE_URL`** (change 3), in shell profiles, `.env` files, CI secrets and Docker run commands.
4. **Update scripts and CI**: remove `--driver` from `lattice init` calls (change 2) and replace `lattice dry-run` with `lattice plan` (change 5).
5. **Verify** (next sections), against staging first.
6. **Enable new features**, optional: `lattice shadow run` (#512), MySQL 8.0 (stable, #498), Docker image (#515).

## Per-change edits
No breaking-changes page exists yet; links go to the PR numbers in `release/commits.md`.

### 1. Config file is now `lattice.yaml` (BREAKING, #490)
Run `lattice config migrate`. Result, from the stand-in:
Before (`lattice.toml`):
```toml
[db]
url = "sqlite:///demo.db"
```
After (`lattice.yaml`):
```yaml
db: sqlite:///demo.db
apply:
  timeout: 30s
migrations:
  dir: migrations
```
Until you migrate, 1.0 ignores `lattice.toml` and prints: ``warning: lattice.toml is ignored in 1.0. Run `lattice config migrate`.`` (ticket 15 describes this symptom). The tried example only had a `url` key. How the real command treats other 0.9 keys is not in the source: compare both files by hand.

### 2. `--driver` removed from `lattice init` (BREAKING, #491)
Before:
```sh
lattice init --driver postgres
```
After:
```sh
export DATABASE_URL="postgres://user:pass@host/db"
lattice init
```
The driver comes from the `DATABASE_URL` scheme. Tried: `lattice init --driver sqlite` exits 2 with `error: unknown flag: --driver (removed in 1.0; the driver comes from the DATABASE_URL scheme)`. Ticket 1 is the same error seen from the quickstart.

Conflict in the sources: `docs/changelog.md` says to "set `driver` in the config instead", but PR #491 says the driver is read from the `DATABASE_URL` scheme. The commit list is more detailed, and the stand-in agrees with it; this guide follows it. The maintainer should correct the changelog.

### 3. `MYSQL_URL` and `LATTICE_DB` are no longer read (#507)
The commit is typed "fix:", but it breaks anyone who set these variables, so treat it as breaking.
Before:
```sh
export LATTICE_DB="mysql://user:pass@host/db"
```
After:
```sh
export DATABASE_URL="mysql://user:pass@host/db"
```
Note: `docs/reference/env.md` still documents `LATTICE_DB`; it is out of date for 1.0 (ticket 12 shows users already find the variable docs inconsistent).

### 4. `apply.timeout` now applies to every statement (#509)
Default stays 30s. Not marked breaking, but a long statement that used to get past the timeout can now fail (ticket 4 is a timeout question). Set it explicitly if you need more:
Before: no timeout key. After:
```yaml
apply:
  timeout: 120s
```
The value `120s` is an example; the `30s` format is the one the stand-in writes.

### 5. `lattice dry-run` is deprecated (#502)
Still works in 1.0.0-rc1 with a warning; removal is planned for 1.2.
Before: `lattice dry-run`
After: `lattice plan`
Tried: `dry-run` printed ``warning: `lattice dry-run` is deprecated and will be removed in 1.2. Use `lattice plan`.`` and then the plan output.

### Other changes that need no edit
- Rollback now drops partially created indexes (#505); see ticket 10.
- `plan` is 3x faster on schemas over 2,000 tables (#511).
- Build moved to Go 1.23 (relevant only if you build from source).
- Cloud: audit log export (#518), approver email and Slack notices (#520).

## Verify
1. `lattice version` should show 1.0.0-rc1. Tried (stand-in): `lattice 1.0.0-rc1 (stand-in)`. The real output format is not in the source.
2. `lattice plan` with `DATABASE_URL` set. Tried: `plan: nothing to apply` on an up-to-date database, or a line such as `plan: 1 migration(s), 1 statement(s), lock risk low (6/100), estimated 1s`. Exact real output: output format not in the source.
3. `lattice status` lists applied migrations. Tried: `applied  001.sql  <timestamp>`. Existing history should be unchanged. Real output: output format not in the source.
4. In staging, run `lattice shadow run` on a pending migration. Real output: output format not in the source; the result should be a lock-risk report.

Signs of a bad upgrade:
- The warning `lattice.toml is ignored in 1.0` (config not migrated).
- `error: no database. Set DATABASE_URL or db in lattice.yaml (E1001)`: the connection variable is missing, often because the app still sets `LATTICE_DB` or `MYSQL_URL`.
- `unknown flag: --driver`: a script still passes it.
- `E1042` on apply: the migration lock is held by another session. Wait or end that session (message from the stand-in; ask docs owners to confirm, since tickets 5 and 17 show the real docs do not explain it).
- New timeouts during apply (change 4).
- `plan` lists migrations you already applied: the history table was not found; stop and restore.

## Rollback
Status: **to confirm**. The source does not say whether 1.0.0-rc1 changes the migration history table or any database state, so reversibility is unverified. `docs/rollback.md` covers only migration rollback, not version downgrade.

Likely procedure (not verified end to end):
1. Stop CI jobs and deploys that use Lattice.
2. Reinstall the 0.9.2 binary, or use the 0.9.2 image tag.
3. Restore config: `cp lattice.toml.bak lattice.toml`. Remove or ignore `lattice.yaml` (0.9.2 behaviour with it present is not in the source).
4. Restore the old env variables and the `--driver` / `dry-run` scripts from version control.
5. Run `lattice version`, then `lattice status`.

Cannot be restored by Lattice: data changed by migrations you applied under 1.0.0-rc1. Restore those from the database backup taken in preflight, or write a reversing migration (`docs/rollback.md`). Maintainer: please confirm whether 0.9.2 can read a database used by 1.0.0-rc1.

## Rollout in teams
- Pin versions: pin the binary version, or the exact Docker tag, in CI, never `latest`.
- Stage: developer laptops, then CI on a branch, then staging, then production. Upgrade production last, after a `plan` on the production schema looks the same as on 0.9.2.
- Make one pull request with the config migration, the env changes and script edits so the repo is never half-upgraded.
- Make all machines move together or pin each environment, because a 0.9.2 binary does not read `lattice.yaml` (not verified) and 1.0 ignores `lattice.toml`.
- Grep CI for `--driver`, `LATTICE_DB`, `MYSQL_URL` and `dry-run` before the change.
- No GitHub Actions page exists (tickets 2 and 16 ask). Do not copy a workflow from here; none is in the source.

## FAQ
From the support tickets (ticket numbers in brackets):
- **Is there an upgrade guide for the release candidate?** This page. [15]
- **`lattice.toml` is ignored after upgrading.** Run `lattice config migrate`. [15, 7]
- **`init` gives "no such flag --driver".** Remove the flag and set `DATABASE_URL`. [1]
- **Where do I set `DATABASE_URL`?** In 1.0 it is the one variable read for the connection; set it in the shell, `.env`, CI secret or `docker run -e`. Other variables are no longer read. [12]
- **Where do I change the timeout?** `apply.timeout` in `lattice.yaml`; default 30s. [4]
- **Is there a Docker image?** Yes: `ghcr.io/lattice-demo/lattice` (#515). [8]
- **Is MySQL 8 supported?** Stable in 1.0.0-rc1 (#498). `docs/mysql.md` still says 5.7. [18, 3]
- **Rollback left a partial index.** Fixed in #505 (1.0.0-rc1), so 0.9.2 can still show it. [10]
- **What does E1042 mean?** The migration lock is held by another session (stand-in message; real docs missing). [5, 17]

## Unverified items
- Real `lattice config migrate` behaviour on configs with keys beyond `url`; the sample `lattice.toml` was written by me to match what the stand-in reads, as no 0.9.2 file is in the source.
- Upgrade paths from versions other than 0.9.2, and what happens on unsupported jumps.
- Whether the upgrade is reversible and whether 0.9.2 can read a 1.0.0-rc1 database (rollback is "to confirm").
- Binary download location, Docker tag for 1.0.0-rc1, package manager support.
- Real output formats for `version`, `plan`, `status` and `shadow run` (stand-in output only; stand-in simulates postgres and mysql).
- `driver` guidance conflict between changelog and #491.
- The breaking-changes page does not exist; links use PR numbers only. PR links themselves are not in the source (numbers only).
- `docs/reference/env.md`, `docs/mysql.md` and `docs/install.md` are out of date for 1.0.
- Per commit text, #507 and #509 are labelled "fix"; I classified #507 as breaking.
