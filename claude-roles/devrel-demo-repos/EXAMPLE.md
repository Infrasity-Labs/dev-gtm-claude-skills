# Example run: Demo Repos

A recorded run of `/devrel-demo-repos` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our examples repo is unmaintained and we need one for demos, talks and tutorials. Audit it and tell me what to build.

## The result

# Demo repos: build spec for Lattice plus a stand-in audit (2026-12-29)

LABEL: the Lattice examples repo is fictional and not accessible, so the Lattice part of this document is a BUILD SPEC, not an audit. No failures are reported for it. The audit mechanics were exercised on a real public stand-in, https://github.com/ariga/atlas-examples (folder `atlashcl/migrate-diff-hcl`), with real commands below.

## Audit results (with evidence)

### Lattice examples repo

| Check | Finding |
|---|---|
| README run on a clean setup | repo not accessible |
| Checklist items (one command start, pinned versions, licence, CI, templates, release compatibility) | repo not accessible |

The brief only says the repo is unmaintained; nothing else is known about it.

### Stand-in repo: ariga/atlas-examples, folder atlashcl/migrate-diff-hcl

Repo URL: https://github.com/ariga/atlas-examples. Last commit overall and for this folder: 22ec4bb, 2025-11-21 (`git log -1`), over a year before this audit.

| Checklist item | Command run | Observed result |
|---|---|---|
| README steps on a clean setup | `atlas --version` | `bash: line 1: atlas: command not found` (the Atlas CLI is not installed here; README also needs `atlas login`, which needs an account, so the steps were not run) |
| README states outcome and time to run | `grep -c -iE "minute\|time" atlashcl/migrate-diff-hcl/README.md` | `0`: no time to run stated; the README starts with "Example for versioned migrations using HCL schema" and has no stated outcome line |
| One command start (make or compose) | `ls atlashcl/migrate-diff-hcl` | `README.md atlas.hcl schema.pg.hcl`: no Makefile or compose file; start needs `atlas login` then `atlas migrate diff --env local` |
| Pinned versions | `grep -n "postgres:" atlashcl/migrate-diff-hcl/atlas.hcl` | `2:  image  = "postgres:15"`: database image pinned; Atlas CLI version not pinned anywhere in the folder |
| Sample data | `ls atlashcl/migrate-diff-hcl` | no seed data; only a baseline SQL inside `atlas.hcl` |
| Licence | `head -3 LICENSE` | `Apache License / Version 2.0, January 2004`: present at repo root |
| .env example, no secrets | `grep -rniE "password\|secret\|token" atlashcl/migrate-diff-hcl` | no matches (exit 1); no `.env` example file |
| Tests in CI | `grep -rln "migrate-diff-hcl" .github/workflows` | no matches (exit 1); 4 workflows exist for other folders |
| Issue templates | `ls .github` | only `workflows`: no issue templates |
| Repo-level tests | `go test .` (repo root) | `ok  github.com/rotemtam/atlas-examples 0.467s` after downloading modules; these cover the root Go examples, not this folder |
| Last release compatible with current product version | not checked | not verified |

Stand-in conclusion: this folder has no CI, no one-command start, no stated outcome or time, and no maintenance in over a year. These are the same gaps to avoid in the Lattice repo.

## Target structure (Lattice demo repo, spec)

One repo, one folder per use case, each runnable alone, plus tags for live coding checkpoints.

| Folder | Use case | Shows |
|---|---|---|
| `01-quickstart/` | first safe migration | init, one ADD COLUMN migration, plan with lock risk, apply |
| `02-rollback/` | roll back | automatic rollback on a failed check, and the manual plan after success |
| `03-shadow-run-large-table/` | shadow run on a larger table | disk needs and expectations, a seed script that creates a bigger table |
| `04-github-actions/` | team rollout | plan on every pull request |
| `05-mysql/` | MySQL | the quickstart on MySQL |
| `06-sqlite-beta/` | SQLite beta | the quickstart on SQLite, labelled beta |

Tags: `cp1-init` to `cp6-rollback` for the live coding plan, on the `workshop` branch.

## README spec per folder

Each README contains: outcome (one sentence), time to run (measured, not guessed), prerequisites with versions, the run command (`make run`), expected output (copied from a real run), how to break it on purpose and the error you should see, and a link to the matching tutorial.

| Folder | Break it on purpose |
|---|---|
| 01-quickstart | move `lattice.yaml` to the repo root; expect the "config not found" error reported in sample files F01 |
| 02-rollback | add a statement that fails a check; expect the rollback message (text unverified) |
| 03-shadow-run-large-table | run with too little free disk; expect "no space left on device" (sample F05) |
| 04-github-actions | remove the database service; expect the workflow to fail |
| 05-mysql | use the wrong port in the config |
| 06-sqlite-beta | use a feature the docs list as unsupported (to be defined by the engineer) |

## CI plan

- On every pull request: for each folder, build and run `make run` and compare the output to the expected output file.
- Weekly schedule (for example every Monday): run all folders against the latest released Lattice binary to catch drift; open an issue automatically when a run fails.
- Also run on every Lattice release candidate.

## Maintenance rules

- Owner: the DevRel lead, with a named engineer as backup (names to be set by the user).
- Review cadence: monthly check of open issues and the weekly run results.
- Per-release checklist: bump the pinned Lattice version, re-run every folder, update expected outputs and timings, update the tutorials that link here, tag the repo with the Lattice version.
- Policy: an example that fails for 2 weeks is archived (moved to `archive/` with a note) and removed from tutorials.

## Prioritised fix list

Lattice repo: not accessible, so no failing commands exist yet; these are build tasks, ordered by effort.

| Effort | Task | Proof it is done |
|---|---|---|
| Under 1 hour | Create the repo skeleton, licence (the brief says the core is Apache-2.0), `.gitignore`, `.env.example` with no secrets | `ls` shows the files; a secrets grep finds nothing |
| Under 1 day | Build `01-quickstart` with `make run` and a measured time | A clean machine runs `make run` and matches the expected output file |
| Under 1 day | Add CI for pull requests and the weekly run | A green run on a test pull request |
| Larger | Build folders 02 to 06 and the tutorials links | Each folder passes CI |

Stand-in repo fix list (evidence above): add a README outcome and time (under 1 hour; proof `grep -c -iE "minute|time"` is above 0), add a CI workflow for the folder (under 1 day; proof `grep -rln "migrate-diff-hcl" .github/workflows` returns a file), pin the Atlas CLI version (under 1 hour; proof a version string appears in the README).
