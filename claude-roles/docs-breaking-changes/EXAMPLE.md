# Example run: Breaking Changes

A recorded run of `/docs-breaking-changes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are about to cut Lattice 1.0. What breaks for users? Write the breaking-changes page and tell me if this is really a major version.

## The result

# Lattice 1.0.0-rc1 breaking changes (FICTIONAL product, from sample commit list)

Date: 2026-12-29. Source of every row: sample commit list v0.9.2 to v1.0.0-rc1 (PR numbers cited), with ticket and quickstart sample files as supporting evidence. No CLI help, config schema or API spec was available for either version, so the six-surface comparison is limited to what the commit list shows. PR links are fictional and not opened.

## Summary table
| # | Change | Surface | Affected | Detect | Fix | Severity |
|---|--------|---------|----------|--------|-----|----------|
| 1 | `--driver` renamed `--db` (#491) | CLI flag | anyone passing `--driver` in scripts, CI, docs | `grep -rn -- '--driver' .` over scripts and CI; the CLI prints an unknown-flag error such as `no such flag --driver` (wording taken from sample ticket 1) | replace with `--db` | blocks upgrade (for affected scripts) |
| 2 | Config format `lattice.toml` to `lattice.yaml` (#490) | config | anyone with a `lattice.toml` | a `lattice.toml` exists in the repo or deploy bundle | run `lattice config migrate` (automated migration exists, named in the source) | blocks upgrade until migrated |
| 3 | Default apply timeout 30s to 5m (#509) | default value | anyone relying on the old 30s limit to fail fast | no error appears. Check `lattice.yaml` for `apply.timeout`: if it is not set, you were on the default | set `apply.timeout` explicitly to the old value if you want 30s | breaks some setups (silent) |
| 4 | Rollback now drops partially created indexes (#505) | behaviour | anyone with runbooks that clean up leftover indexes after a failed apply | `grep -rn 'DROP INDEX' ops/ runbooks/` in your own runbooks (generic search, your paths) | remove the manual cleanup after you confirm the new behaviour | cosmetic (silent) |

## Six-surface comparison
| Surface | Result | Evidence |
|---------|--------|----------|
| CLI flags and commands | `--driver` renamed `--db`; `dry-run` deprecated, removal in 1.2 (not a break yet); `shadow run` added | #491, #502, #512 |
| Config format | breaking, see 2 | #490 |
| Environment variables | no change evidenced. Not verified: ticket 12 says three docs pages disagree on `DATABASE_URL`, which is a docs issue, not a change in the list | commit list |
| API requests and responses | no change in the list. The Lattice Cloud API excerpt (version 0.4) has one version only, so no diff possible. Not verified | openapi-snippet.yaml |
| Output formats | no change evidenced. New audit log export (CSV, JSON, #518) is additive | #518 |
| Default values | timeout default changed, see 3 | #509 |

## Silent changes (searched explicitly)
Silent means nothing errors after the upgrade. Found 2: row 3 (timeout default) and row 4 (rollback behaviour). Ruled out from the source: MySQL 8.0 moving from experimental to stable (#498, a support-level change, no behaviour change evidenced) and the 3x plan speed-up (#511, no output change evidenced; not verified).

## Details, in severity order

### 1. `--driver` is now `--db` (blocks upgrade for affected scripts)
Before:
```bash
lattice init --driver postgres
```
After:
```bash
lattice init --db postgres
```
Who: every script, CI job or doc that passes `--driver`. Automated migration: none named in the source.

### 2. `lattice.toml` is now `lattice.yaml` (blocks upgrade until migrated)
Before: `lattice.toml` in the project root.
After: run
```bash
lattice config migrate
```
and commit the resulting `lattice.yaml`. Key-by-key mapping of the file is not in the source (not verified).

### 3. Default apply timeout is 5 minutes (silent)
Before: a migration longer than 30 seconds timed out (sample ticket 4).
```text
0.9.x   lattice.yaml: apply.timeout not set  ->  default 30s
```
After: it can run up to 5 minutes.
```text
1.0.0-rc1   lattice.yaml: apply.timeout not set  ->  default 5m
            to keep the old limit: set apply.timeout to 30 seconds (value syntax not in the source, ask the maintainer)
```

### 4. Rollback drops partial indexes (silent)
Before: a failed `CREATE INDEX` could leave a partial index behind (sample ticket 10).
```text
0.9.x        apply fails -> rollback -> partial index remains
```
After: rollback drops it. Remove any manual cleanup you added.
```text
1.0.0-rc1    apply fails -> rollback -> partial index dropped (#505)
```

## Semver assessment
- Assumed policy: semantic versioning 2.0.0 (https://semver.org/).
- Breaking changes exist (rows 1 and 2), so under rule 8 the major version must be incremented. Going from 0.9.x to 1.0.0 is a major increment, so 1.0.0 is the correct vehicle. Rule 4 also says 0.y.z may change anything, so the breaks were already allowed in 0.y.z.
- Deprecating `dry-run` requires at least a minor bump (rule 7), which 1.0.0 satisfies.
- Recommendation: keep 1.0.0. Do not ship rows 1 and 2 in a 0.9.x patch.
- Open contradiction (see below): the sample says 0.9.x already writes `lattice.yaml` and uses `--db`.

## Unverified items and questions for the maintainer
1. The quickstart sample says "Real behaviour in 0.9.x: the file is lattice.yaml and the flag is --db", and tickets 1, 7 and 11 agree. But #490 and #491 list both as breaking after 0.9.2. In which version did each change first ship? If it was already in 0.9.x, users on 0.9.2 are not affected and the breaking list shrinks to rows 3 and 4.
2. What is the value syntax for `apply.timeout`?
3. Is there a key-by-key `lattice.toml` to `lattice.yaml` mapping, and does `config migrate` keep comments?
4. Are any environment variables or Cloud API fields renamed? The list shows none; confirm.
5. Is there telemetry on `--driver` usage to size the audience? None was provided.
