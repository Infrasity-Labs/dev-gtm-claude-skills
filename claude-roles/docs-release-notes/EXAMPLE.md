# Example run: Release Notes

A recorded run of `/docs-release-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write release notes for Lattice 1.0 from the commit list. Put what users must do first, and give me a blog blurb and a one-line social post.

## The result

# Lattice 1.0.0-rc1 release notes (FICTIONAL product, built from sample commits)

Version: 1.0.0-rc1 (release candidate for 1.0). Date: not provided, to be set by the maintainer. Format: Keep a Changelog groups (https://keepachangelog.com/en/1.1.0/). PR links point to the fictional repo https://github.com/lattice-sample/lattice and were not opened (the repo does not exist).

## Summary
- `lattice shadow run` tries your migration on a copy of your database and reports lock risk before you apply it.
- Two breaking changes: the config file is now `lattice.yaml` and the `--driver` flag is now `--db`.
- Official Docker image, stable MySQL 8.0 support and an audit log export for Lattice Cloud.

## Upgrade at a glance
- Breaking changes: 2.
- Required actions: run `lattice config migrate` to convert `lattice.toml` to `lattice.yaml`; replace `--driver` with `--db` in scripts and CI.
- Behaviour you may notice: the default apply timeout rose from 30 seconds to 5 minutes.
- Deprecated: `lattice dry-run`; use `lattice plan` before it is removed in 1.2.
- Minimum versions: upgrade from the 0.9.x series (0.9.2 is the base of this list). Minimum database versions were not in the source (not verified).

## Breaking
- **Config file format changes from `lattice.toml` to `lattice.yaml`.** Action: run `lattice config migrate`. ([#490](https://github.com/lattice-sample/lattice/pull/490))
- **The `--driver` flag is renamed `--db`.** Action: update every script, CI job and doc that passes `--driver`. ([#491](https://github.com/lattice-sample/lattice/pull/491))

## Security
No security items in the source list.

## New
- **`lattice shadow run`**: runs a migration on a copy of your database and reports lock risk, so you see the risk before you touch production. ([#512](https://github.com/lattice-sample/lattice/pull/512))
- **Official Docker image** at `ghcr.io/lattice-sample/lattice`, for CI and containers. ([#515](https://github.com/lattice-sample/lattice/pull/515))
- **Lattice Cloud: audit log export** as CSV and JSON. ([#518](https://github.com/lattice-sample/lattice/pull/518))

## Improved
- **MySQL 8.0 support is stable** (it was experimental). ([#498](https://github.com/lattice-sample/lattice/pull/498))
- **Default apply timeout is now 5 minutes** (was 30 seconds). Long migrations no longer stop at 30 seconds. Change it with `apply.timeout`. ([#509](https://github.com/lattice-sample/lattice/pull/509))
- **`lattice plan` is about 3x faster on schemas over 2,000 tables.** Source: the benchmark referenced in [#511](https://github.com/lattice-sample/lattice/pull/511); the PR was not available to open, so this figure is a sample claim and not verified.

## Fixed
- **Rollback now drops partially created indexes**, so a failed migration no longer leaves an index behind. ([#505](https://github.com/lattice-sample/lattice/pull/505))

## Deprecated
- **`lattice dry-run`** will be removed in 1.2. Use `lattice plan`. ([#502](https://github.com/lattice-sample/lattice/pull/502))

## Dropped items (not user-facing)
- chore: bump go to 1.23 (build toolchain; users get a single binary, so no action).
- docs: fix typos.
Reasons not stated in the source for any other item: not invented here. For #512, #498, #505 the "why it matters" lines use only the commit text; if the PR gives more context, add it.

## Announcement blurb (blog)
Lattice 1.0.0-rc1 is here. The headline is `lattice shadow run`: try a migration on a copy of your database and see its lock risk before you apply it. This release also moves configuration to `lattice.yaml` (run `lattice config migrate`), renames `--driver` to `--db`, stabilises MySQL 8.0, ships an official Docker image and adds audit log export to Lattice Cloud. Read the upgrade notes before you switch.

## Social (one line)
Lattice 1.0.0-rc1: try migrations on a copy first with `lattice shadow run`. Two breaking changes, upgrade notes inside.

## Checks run
- Version format: 1.0.0-rc1 follows the semver pre-release pattern (https://semver.org/).
- Links: PR URLs are fictional and not opened; verify them in the real repo.
- Numbers: one (3x). Cited to #511, flagged not verified.
