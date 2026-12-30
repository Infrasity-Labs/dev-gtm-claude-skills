# Example run: Release Notes

A recorded run of `/github-release-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We tagged v1.0.0-rc1 of Lattice. The release page is empty. Write the GitHub release notes for v0.9.3 to v1.0.0-rc1. We want people to try the shadow run feature. Mark breaking changes clearly.

## The result

# Release notes draft: Lattice v1.0.0-rc1 (based on sample data, FICTIONAL product)

File name per skill: `releases/release-notes-v1.0.0-rc1-2026-12-29.md`

Everything between the two rules below is the body to paste into the GitHub release.

---

> **This is a release candidate (pre-release).** Try it, tell us what breaks, but do not roll it out to production yet. Tick "This is a pre-release" when publishing.

## Breaking changes (read before upgrading)

| Before (v0.9.x) | After (v1.0.0-rc1) |
| --- | --- |
| Config key `db_url` | Config key `database.url`. The old key is removed, so a config that still uses `db_url` will no longer be read. |
| Go 1.20 supported | Minimum Go is 1.22. Go 1.20 is no longer supported. |

Before:

```yaml
db_url: postgres://localhost:5432/app
```

After:

```yaml
database:
  url: postgres://localhost:5432/app
```

Upgrade guide: needed, not yet written (add the link here before publishing). No PR or issue number for either breaking change is in the change list.

## Deprecations

- `lattice run` is renamed to `lattice apply`. `run` still works but prints a warning, and it will be removed after 1.2 (the change list says "until 1.2").
  - Before: `lattice run`
  - After: `lattice apply`

## Highlights

### 1. Preview a migration on a copy before it touches your database
`lattice plan --shadow` runs the migration against a copy of your database and reports lock risk and estimated duration, so you see the cost before you apply anything. (#501, @maintainer-one)

```bash
lattice plan --shadow
```

### 2. See Postgres advisory locks in the plan
`lattice plan` now detects PostgreSQL advisory locks and shows them in the plan output. (#498, @contrib-ana)

```bash
lattice plan
```

### 3. `plan` no longer hangs on very large tables
`lattice plan` used to hang on tables over 50M rows. It now completes. Fixes #418. (#510, @contrib-ben)

```bash
lattice plan
```

## Fixes

- MySQL rollback now restores column defaults. Fixes #437. (#507, @maintainer-two)
- The Windows amd64 asset is back in the release pipeline. Fixes #445. (no PR in input)

## Docs

- Quickstart rewritten; `lattice init` takes a `--db` flag. (#512, @contrib-chen, first contribution - welcome!)

## Install and upgrade

```bash
go install github.com/lattice-sample/lattice@v1.0.0-rc1
```

Requires Go 1.22 or newer. The command shape comes from the quickstart snippet in `sample-snippets.md`; the tag name comes from the request. Release assets, platforms and checksums: assets not opened, so none are listed here beyond the Windows amd64 note above.

## Contributors

Thanks to @maintainer-one, @maintainer-two, @contrib-ana, @contrib-ben and @contrib-chen (first contribution).

**Full changelog**: compare v0.9.3...v1.0.0-rc1 (link not opened, repo is fictional).

---

## Verification list

| Claim | Source | Status |
| --- | --- | --- |
| Shadow run reports lock risk and estimated duration; command `lattice plan --shadow` | change list, "feat: shadow run" (PR #501) | from input, command not executed |
| Advisory lock detection in plan output | change list, PR #498 | from input |
| Plan no longer hangs above 50M rows, fixes #418 | change list, PR #510 | from input |
| MySQL rollback restores column defaults, fixes #437 | change list, PR #507 | from input |
| Config key rename and old key removed | change list, "breaking: config key" | from input, no PR number |
| Go minimum 1.22 | change list, "breaking: Go 1.20 no longer supported" | from input, no PR number |
| `run` deprecated, works with a warning until 1.2 | change list | from input |
| Quickstart rewrite, `--db` flag, first contribution | change list, PR #512 | from input |
| Windows amd64 asset restored, fixes #445 | change list, "chore" | from input; asset itself not opened |
| Auto-generated notes list merged PRs, contributors and a changelog link; @mentions create a Contributors list | https://docs.github.com/en/repositories/releasing-projects-on-github/automatically-generated-release-notes and https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository (both opened) | verified against GitHub docs |
| Previous two releases, compare view, assets list | github.com/lattice-sample/lattice | not executed: repo does not exist |

## Left out (unverified)

- "Plan on large tables is about 3x faster": the input calls it an internal sample benchmark with no workload, hardware or command. Not included until the maintainers supply the method.
- Any list of supported platforms, checksums or asset file names: assets list not opened.
- Any sample output of `lattice plan --shadow`: the change list does not show one.

## Open questions for maintainers

1. PR or issue numbers for the `database.url` rename, the Go 1.22 minimum and the `run` to `apply` rename (currently "no PR in input").
2. PR number for the Windows asset fix (#445 is the issue).
3. Where will the upgrade guide live? Link it under Breaking changes.
4. Method behind the "about 3x" benchmark, if you want it published.
5. Exact removal version for `lattice run`: the change list says "until 1.2". Is that 1.2.0?
6. Confirm all five contributors are happy to be named in the release.
