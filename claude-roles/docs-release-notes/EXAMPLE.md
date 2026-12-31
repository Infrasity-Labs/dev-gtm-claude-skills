# Example run: Release Notes

A recorded run of `/docs-release-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the release notes for 1.0.0-rc1 from release/commits.md. The audience is in product-brief.md. Match the format of release/previous-release-notes.md.

## The result

# Release notes for 1.0.0-rc1

*Lattice and all data in this file are made up (sample data). Prepared 2026-12-30 from `release/commits.md` (v0.9.2 to v1.0.0-rc1).*

**Released: not provided** (no release date in the inputs)

## Summary
- Run a migration on a copy of your schema and see its lock risk with the new `lattice shadow run`.
- Three breaking changes: `lattice.toml` becomes `lattice.yaml`, `lattice init --driver` is removed, and `MYSQL_URL` and `LATTICE_DB` are no longer read.
- MySQL 8.0 is now stable, there is an official Docker image, and rollback and `apply.timeout` behave correctly.

## Upgrade at a glance
| | |
|---|---|
| Breaking changes | 3 (#490, #491, #507) |
| Required actions | Run `lattice config migrate`. Remove `--driver` from `lattice init` calls. Set `DATABASE_URL` instead of `MYSQL_URL` or `LATTICE_DB`. |
| Deprecations | `lattice dry-run`, removal in 1.2, use `lattice plan` (#502) |
| Minimum versions | not provided (the commit list states none) |
| Pre-release | This is a release candidate (`rc1`), not the final 1.0.0 |

PR and issue links: the repository URL is not given in the inputs, so links are shown as PR numbers and were **not opened**.

## Breaking
- **Config file is now `lattice.yaml`** (was `lattice.toml`). Required action: run `lattice config migrate`. (#490)
- **`lattice init` no longer accepts `--driver`.** The driver is read from the scheme of `DATABASE_URL`. Required action: remove the flag from scripts and CI, and set `DATABASE_URL`. (#491)
- **`MYSQL_URL` and `LATTICE_DB` are no longer read.** Required action: set `DATABASE_URL`, which works for every driver. (#507)
  - Check before publishing: the product brief says `LATTICE_DB` was only deprecated and `MYSQL_URL` was already removed in 0.9. The commit says both stop being read in this release. This note follows the commit; confirm with the author.

## Security
No security items in the commit list.

## New
- **`lattice shadow run`** runs a migration on a copy of the schema and reports lock risk, so you see problems before you apply. (#512)
- **MySQL 8.0 is stable** (it was experimental). (#498)
- **Official Docker image** `ghcr.io/lattice-demo/lattice`. (#515)
- **Cloud: audit log export** as CSV and JSON. (#518)
- **Cloud: approver notifications.** Approvers are notified by email and Slack. (#520)

## Improved
- **`lattice plan` is faster on large schemas**: "3x faster on schemas over 2,000 tables" (source claim, not verified; the commit names benchmark #511, which was not opened). (#511)

## Fixed
- **Rollback drops partially created indexes**, so a failed migration no longer leaves half-built indexes behind. (#505)
- **`apply.timeout` is honoured for every statement.** The default stays 30s. Set it in `lattice.yaml`, for example `apply.timeout`: 10m (value format as given by an engineer in Slack, not checked in the docs). (#509)

## Deprecated
- **`lattice dry-run`** will be removed in 1.2. Use `lattice plan`. No removal date and no usage data are available; the deprecation policy is not written yet. (#502)

## Dropped items (internal, not listed above)
- `chore: bump go to 1.23` (no PR number; users of the binary do not feel it)
- `docs: fix typos` (no PR number)

## Announcement blurb (blog)
Lattice 1.0.0-rc1 is here. Try `lattice shadow run` to test a migration on a copy of your schema and see its lock risk first. MySQL 8.0 is now stable and there is an official Docker image. Before you upgrade, note three breaking changes: the config moves to `lattice.yaml` (run `lattice config migrate`), `lattice init` no longer takes `--driver`, and `DATABASE_URL` is now the only connection variable. `lattice dry-run` is deprecated in favour of `lattice plan`.

## Social (one line)
Lattice 1.0.0-rc1: `lattice shadow run`, stable MySQL 8.0, an official Docker image, and 3 breaking changes to read before you upgrade.

## Not verified
- No PR or issue link was opened (repository URL not provided).
- Release date and minimum versions are not provided.
- The 3x speed claim is unverified.
- The arm64 Docker tag is unconfirmed by the engineer, so it is not claimed.
- Format differs slightly from 0.9.2 notes: that file has Fixed, Changed and Upgrade only; this one adds the sections the skill requires.
