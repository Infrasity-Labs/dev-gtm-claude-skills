# Example run: Upgrade Guides

A recorded run of `/docs-upgrade-guides` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the upgrade guide from Lattice 0.9 to 1.0 for our docs. Binary and Docker users both. We do not know yet if the upgrade can be reversed.

## The result

# Upgrade guide: Lattice 0.9 to 1.0.0-rc1 (FICTIONAL product, sample commit list)

Anchor links such as `breaking-changes.md#1-driver` refer to the breaking-changes page produced from the same commit list. Facts come only from the sample commits and tickets. Anything else is marked "to confirm".

## Who this is for
Teams running Lattice 0.9.x with `lattice apply` in scripts, CI or deploy pipelines, and anyone with a `lattice.toml` file.

## Supported paths
| From | To | Status |
|------|----|--------|
| 0.9.2 (the base of the sample list) | 1.0.0-rc1 | supported |
| other 0.9.x patches | 1.0.0-rc1 | to confirm; upgrade to the latest 0.9 patch first (assumption) |
| versions before 0.9 | 1.0.0-rc1 | not covered by the source. Upgrade to the latest 0.9 patch first, then follow this guide (to confirm) |

Upgrading to a release candidate is not recommended for production until 1.0.0 ships (assumption; the maintainer decides).

## Preflight (do this before touching anything)
1. Record the current version: `lattice version`. Write it down.
2. Back up the database with your normal backup tool. Back up `lattice.toml` and your CI configuration (copy them aside), because it is not stated whether `lattice config migrate` keeps the old file (to confirm).
3. Search your repo for things that change:
```bash
grep -rn -- '--driver' .
grep -rn 'lattice.toml' .
grep -rn 'dry-run' .
```
4. Run `lattice plan` on your pending migrations with the old version, so you have a baseline to compare.

## Steps
1. Install the new version.
   - Binary: download 1.0.0-rc1 from the releases page and replace the old binary on your PATH. (The exact download URL is not in the source.)
   - Docker: use the official image `ghcr.io/lattice-sample/lattice` (new in #515); pin the tag, for example the version number.
2. Convert the config: run `lattice config migrate`. Review and commit the new `lattice.yaml`. See [breaking change 2](breaking-changes.md#2-latticetoml-is-now-latticeyaml).
3. Update scripts and CI: replace `--driver` with `--db`. See [breaking change 1](breaking-changes.md#1---driver-is-now---db).
4. Review the timeout: the default rose from 30 seconds to 5 minutes. If you depend on the old limit, set `apply.timeout` (value syntax to confirm). See [breaking change 3](breaking-changes.md#3-default-apply-timeout-is-5-minutes-silent).
5. Replace `lattice dry-run` with `lattice plan`. `dry-run` is deprecated and will be removed in 1.2 (#502).
6. Run the verification below.
7. Only then try new features such as `lattice shadow run` (#512).

## Per-change edits
| Change | Before | After |
|--------|--------|-------|
| Config format (#490) | `lattice.toml` | `lattice.yaml`, created by `lattice config migrate` |
| Flag rename (#491) | `lattice init --driver postgres` | `lattice init --db postgres` |
| Timeout default (#509) | no `apply.timeout`: 30s | no `apply.timeout`: 5m; set `apply.timeout` for a different limit |
| Rollback (#505) | failed index could be left behind | rollback drops partial indexes; remove manual cleanup |
| Deprecation (#502) | `lattice dry-run` | `lattice plan` |

## Verify
1. `lattice version` shows the new version number (the exact output format is not in the source).
2. `lattice plan` on the same pending migrations as in preflight step 4 completes without a configuration error, and its result matches the baseline. If you see `no such flag --driver`, a script still passes the old flag (message wording from sample ticket 1).
3. Run one migration against a non-production database with `lattice apply`.
Signs of a bad upgrade: errors about a missing or unreadable config file, unknown flag errors, a migration stopping where it did not before, or a plan that differs from the baseline without a reason.

## Rollback (to confirm)
Whether an upgrade can be reversed is not stated in the source. Based on the steps above, the following should hold, but the maintainer must confirm:
1. Put the old binary (or old image tag) back.
2. Restore your backed-up `lattice.toml`.
3. Revert script changes (`--db` back to `--driver`).
What cannot be restored by a version rollback: any migration already applied to the database. Restore from your database backup if needed. Unknown: whether `lattice.yaml` files written by the new version are readable by 0.9.x (to confirm).

## Rollout in teams
- Pin the version in CI (binary version or an image tag, never `latest`).
- Upgrade one non-production environment first, then staging, then production, one team at a time.
- Share this page and the breaking-changes page in the team channel before the CI change merges.

## FAQ (from sample ticket themes)
- "No such flag --driver": the flag is now `--db` (ticket 1, #491).
- "The quickstart shows lattice.toml but init made lattice.yaml": the config is lattice.yaml (ticket 7, #490).
- "Where do I change the timeout?": `apply.timeout`, default 5 minutes in 1.0.0-rc1 (ticket 4, #509).
- "Is there a Docker image?": yes, `ghcr.io/lattice-sample/lattice` (ticket 8, #515).
- "Rollback left a partial index": fixed in 1.0.0-rc1 (ticket 10, #505).

## Unverified items
1. Exact download location and install steps per OS.
2. Whether `config migrate` keeps the old file, and the `apply.timeout` value syntax.
3. Reversibility of the upgrade.
4. Whether 0.9.x already writes `lattice.yaml` and uses `--db` (the sample quickstart and tickets 1, 7, 11 say so; the commit list says these are new). If yes, steps 2 and 3 only apply to older setups.
