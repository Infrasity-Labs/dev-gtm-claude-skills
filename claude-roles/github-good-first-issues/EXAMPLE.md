# Example run: Good First Issues

A recorded run of `/github-good-first-issues` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We just got our first 1,900 stars and almost nobody sends PRs. Create good first issues for Lattice. Our issue tracker is a mess and nothing is labelled. Make it newcomer friendly before the 1.0 launch in six weeks.

## The result

# Good first issues for Lattice (contributors/good-first-issues-2026-12-29.md)

Based on sample data. Repo `github.com/lattice-sample/lattice` is fictional and was not opened (repo structure not seen). Every file path below is a proposal ("to confirm by a maintainer"), and no test command could be verified ("not verified"). Issue links are sample links to unopened pages.

## What GitHub says (pages opened)
- Applying the `good first issue` label makes issues findable by label search, and GitHub "uses an algorithm to determine the most approachable issues" and surfaces them; the label "can increase the likelihood that your issues are surfaced" (https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/encouraging-helpful-contributions-to-your-project-with-labels).
- `good first issue` is a default label meaning "a good issue for first-time contributors", and issues with it populate the repo's `contribute` page; `help wanted` means a maintainer wants help; `documentation` is the default docs label; applying labels needs triage access (https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels).
Consequence for us: use the exact label name `good first issue` (not a variant), so the contribute page picks it up.

## Candidate table (from the 12 sample issues plus gaps in the sample docs)
| Source | Task | Verdict | Reason |
|---|---|---|---|
| #425 | Fix `lattice inti` typo in quickstart | Ready (30 min) | One word, clear done state |
| #430 | Add DB URL format to the Docker step | Ready, scope cut to 1 hour | Full "25 minutes to first run" problem is too big; the DB URL gap is one doc edit |
| #450 | Django example | Ready (1.5 hours) with fixed structure | Structure prescribed below so no design decision remains |
| #421 / #441 | Docs for shadow run in CI | Ready (1.5 hours); #441 is a duplicate | Snippet 4 gives the Actions lines; maintainer closes #441 |
| Snippet 2 gap | Go embed example misses `fmt` import and drops errors | New, ready (30 min) | Visible defect in sample snippet 2 |
| Snippet 3 gap | Config example uses `db_url`, renamed `database.url` in 1.0 | New, ready (30 min) | Release change list says old key removed |
| Snippet 1 gap | Quickstart pins v0.8.0 and uses `lattice run` | New, ready (45 min) | `run` renamed `apply` in 1.0; `run` warns until 1.2 |
| README gap | "PRs welcome" only | New, ready (30 min) | Link to CONTRIBUTING once it exists |
| #447 SQLite status | Excluded | Needs maintainer facts first (what is missing), not a newcomer task |
| #418, #437 | Excluded | Possible data bugs, need core design knowledge (the release list shows maintainers fixed them) |
| #412, #433, #440 | Excluded | Features needing design decisions |
| #445 Windows asset | Excluded | Release pipeline; sample release list says restored, maintainer should close |

## Ready-to-paste issues

### 1. Fix typo "lattice inti" in the quickstart (existing #425, retitle)
Title: `docs: quickstart step 2 says "lattice inti", should be "lattice init"`
Labels: `good first issue`, `documentation`, `help wanted`
Context: A new user who copy-types step 2 gets "unknown command". It is the first thing a newcomer hits, so it costs us trust.
Files: the quickstart page in the docs folder (path to confirm by a maintainer; search the docs for `inti`).
Acceptance criteria:
- [ ] `grep -ri "lattice inti"` over the repo returns nothing
- [ ] The command reads `lattice init` everywhere it appears
- [ ] PR links this issue
Run checks: the docs build or link check command (not verified; maintainers to add).
Estimate: 30 minutes.
Help: Comment here if stuck. A maintainer will reply within 48 hours (proposed target) and review quickly.

### 2. Add the DB URL format to the Docker setup step (existing #430, retitle and narrow)
Title: `docs: Docker step in quickstart is missing the database URL format`
Labels: `good first issue`, `documentation`, `help wanted`
Context: The reporter says the Docker step is confusing and the DB URL format is missing; users report 25 minutes to a first run (sample numbers).
Files: quickstart page, Docker step (path to confirm).
Acceptance criteria:
- [ ] Step shows one full example URL for PostgreSQL, `postgres://localhost:5432/app`, and one for MySQL (confirm the MySQL form with a maintainer before writing it)
- [ ] The format is explained in one sentence (user, host, port, database)
- [ ] You ran the steps top to bottom and noted your time in the PR (optional, helps us measure)
Scope note: this issue only covers the URL gap. The wider 25 minute problem stays open as a maintainer task.
Estimate: 1 hour.
Help: Ask questions here; reviewed within 48 hours.

### 3. Add a Django example (existing #450, retitle)
Title: `examples: add a Django project example`
Labels: `good first issue`, `help wanted`, `examples`
Context: The reporter uses Alembic-style flows and wants a Django example (8 thumbs up in the sample). Examples let newcomers copy a working setup.
Files (proposal, to confirm): a new folder `examples/django/` in the examples repo, with `README.md`, a minimal Django app, `migrations/001_users.sql` and the commands.
Fixed structure so there is no design choice: one Django app with one `users` model, one Lattice migration that creates `users`, a README of 10 lines or fewer listing: `lattice init --db postgres://localhost:5432/app`, `lattice new add_users_table`, `lattice plan --shadow`, `lattice apply` (command names from the 1.0 change list; not verified against a real binary).
Acceptance criteria:
- [ ] Folder exists with the files above
- [ ] README commands work on a clean machine (say which OS and Python version you used)
- [ ] Example linked from the examples index
Estimate: 1.5 hours.
Help: A maintainer pair-reviews on request; first reply within 48 hours.

### 4. Fix the Go embed snippet (NEW)
Title: `docs: Go embed example does not compile (missing fmt import, ignores error)`
Labels: `good first issue`, `documentation`, `help wanted`
Context: The embed snippet calls `fmt.Println` without importing `fmt` and discards the error from `c.Plan(...)`. Copy-paste fails to compile.
Files: docs page that contains the `client.New(...)` snippet (path to confirm).
Acceptance criteria:
- [ ] Snippet imports `fmt`
- [ ] The error from `c.Plan` is checked and printed
- [ ] You compiled the final snippet with `go build` (Go 1.22 or newer, the 1.0 minimum) and say so in the PR
Estimate: 30 minutes.
Help: Reviewed within 48 hours.

### 5. Update the config example to `database.url` (NEW)
Title: `docs: config example uses removed key db_url (renamed database.url in 1.0)`
Labels: `good first issue`, `documentation`, `help wanted`
Context: The 1.0 release candidate removes `db_url`. Docs still show it, so copy-paste configs fail after upgrading.
Files: config example in the docs (path to confirm).
Acceptance criteria:
- [ ] Every config snippet uses `database.url`
- [ ] A short note says `db_url` was removed in 1.0
- [ ] Wording matches the release notes
Estimate: 30 minutes. Note: merge after the 1.0 release branch is cut; a maintainer will tell you.
Help: Reviewed within 48 hours.

### 6. Add a GitHub Actions page for shadow run (NEW, from #421)
Title: `docs: how to run lattice plan --shadow in GitHub Actions`
Labels: `good first issue`, `documentation`, `help wanted`
Context: #421 asked how to run shadow run in CI and #441 repeated it. The sample Actions snippet is two lines.
Files: new docs page `docs/ci/github-actions.md` (to confirm).
Acceptance criteria:
- [ ] Page has a full workflow file: checkout, `uses: lattice-sample/setup-lattice@v1`, `run: lattice plan --shadow`
- [ ] States which database service the job needs (ask a maintainer; do not guess)
- [ ] Linked from the docs nav and answers #421
Estimate: 1.5 hours.
Help: Reviewed within 48 hours.

## Relabel and retitle list (maintainers apply; label changes need triage access per the GitHub page)
1. #425: add `good first issue`, `documentation`; retitle as above.
2. #430: add `good first issue`, `documentation`; retitle and narrow scope.
3. #450: add `good first issue`, `examples`; retitle.
4. #421: add `documentation`, `help wanted`; link new issue 6; close #441 as duplicate.
Do NOT add `good first issue` to #418, #437, #447, #412, #433, #440, #445.

## Label plan
`good first issue`, `help wanted`, `documentation` (GitHub default), `tests` (new), `examples` (new), area labels `area/cli`, `area/docs`, `area/db-postgres`, `area/db-mysql` (proposals). Each new label needs a description.

## Claim policy
Comment "I'd like to take this" and a maintainer assigns you. One issue per person to start. If there is no update for 7 days we will ask and may reopen it for others. Partial work is welcome as a draft PR. No one is assigned without them asking.

## Review commitment
Proposed target: first response within 48 hours (skill default, not confirmed by any maintainer). Open question: who covers reviews during the 1.0 launch? Mentors are not named; maintainers must agree before any are listed.

## Sources
- https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/encouraging-helpful-contributions-to-your-project-with-labels
- https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels
- Samples: sample-issues.md, sample-snippets.md, sample-readme.md, sample-release-diff.md

## Not verified
Repo structure, file paths, test commands, MySQL URL form, whether `lattice apply` exists in a shipped binary, build commands for docs.
