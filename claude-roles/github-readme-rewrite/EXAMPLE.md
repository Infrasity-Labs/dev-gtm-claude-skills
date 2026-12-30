# Example run: README Rewrite

A recorded run of `/github-readme-rewrite` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Rewrite our README. The repo gets visits but few clones and stars, and the top says "A tool for database stuff." Keep everything true.

## The result

# README rewrite for Lattice (sample subject)

Date: 2026-12-29. Target version: the README is written for the Lattice 1.0 release (commands from the 1.0.0-rc1 change list in the sample), because shadow run and `lattice apply` do not exist in v0.9.3. Publish it with 1.0, not before. Every Lattice fact below is "based on sample data" (fictional product). The repo github.com/lattice-sample/lattice is fictional and cannot be opened: repo files, docs links, release assets and commands are NOT verified against a real repo.

## New README

````markdown
# lattice

Run database migrations without finding out about the lock in production.

[![Build status](BADGE-SLOT: CI workflow badge, add once the workflow exists)](https://github.com/lattice-sample/lattice/actions)
[![Latest release](BADGE-SLOT: github/v/release/lattice-sample/lattice)](https://github.com/lattice-sample/lattice/releases)
[![License](BADGE-SLOT: github/license/lattice-sample/lattice)](LICENSE)
[![Stars](BADGE-SLOT: github/stars/lattice-sample/lattice)](https://github.com/lattice-sample/lattice/stargazers)

Lattice is a single-binary Go CLI for PostgreSQL and MySQL (SQLite in beta). It runs your migration in a shadow copy first, shows the lock risk and estimated duration, then applies it and rolls back automatically if checks fail.

<!-- CAPTURE: 15 second terminal GIF of `lattice plan --shadow` showing the lock risk report (see Assets to capture). Replace this comment with the image. -->

```bash
go install github.com/lattice-sample/lattice@latest
lattice init --db postgres://localhost:5432/app
lattice new add_users_table
lattice apply
# Expected: <CAPTURE from a real run: the line that confirms the migration applied>
```

## Quickstart

1. Install: `go install github.com/lattice-sample/lattice@latest` (or take a binary from the releases page).
2. Point it at a database: `lattice init --db postgres://localhost:5432/app`
3. Create a migration: `lattice new add_users_table`, then edit the file in `migrations/`.
4. Apply it: `lattice apply` (`lattice run` still works with a deprecation warning until 1.2)

You should see: <CAPTURE from a real run: the success line>. Need a throwaway database? `docker run --rm -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres` gives `postgres://postgres:pw@localhost:5432/postgres`.

## Why Lattice

- **Plan before you apply.** Plan mode shows what a migration will do before it touches the database.
- **Lock risk and duration up front.** Run in a shadow copy and see the lock risk and estimated duration, not a surprise.
- **Automatic rollback.** If checks fail after apply, Lattice rolls back for you.

## How it works

1. `lattice plan --shadow` reads the pending migration.
2. It runs the migration against a copy of your database.
3. It reports lock risk and estimated duration.
4. `lattice apply` applies it and rolls back automatically if checks fail.

## Supported databases

PostgreSQL, MySQL, SQLite (beta).

## Docs, examples, community

- Docs: https://lattice-sample.example (fictional site)
- Examples: examples repository (link to be added; the brief says it is unmaintained)
- Community: GitHub Discussions or issues (no chat link given in the brief)

## Contributing

PRs welcome. Open an issue first for larger changes. (Add a CONTRIBUTING.md and a SECURITY.md if they exist; none were provided.)

## License

Apache-2.0
````

## Change log (what and why)

1. Title line now states the pain ("lock in production") instead of "A tool for database stuff". Reason: a developer decides in 10 seconds; the promise names the user and the pain.
2. Badge row added as marked slots. Reason: golang-migrate puts a badge row above the title and Atlas keeps two social badges at the top; badges are a trust signal only when live, so each slot says what to wire (see github-badge-setup).
3. Proof sentence added after the badges: the capability (shadow run, lock risk, auto rollback) from the brief. Reason: a first-screen claim a reader can judge. No star or customer numbers are used; stars come from the live badge, not typed text.
4. Visual slot added as a capture instruction. Reason: no real terminal output exists and none was invented.
5. Install and run commands moved into the first 15 lines. Reason: the old README had them only under Installation and Usage.
6. "Installation" and "Usage" merged into a 4-step Quickstart with a success check and a database one-liner. Reason: the brief and issue #430 (sample) say first run takes 25 minutes and the DB URL format is missing. Atlas's README ends its Getting Started with two copy-paste commands; golang-migrate sends users to a separate GETTING_STARTED.md. We keep it inline.
7. "Features" bullet list replaced by "Why Lattice" with three differentiators written as outcomes. Reason: the old list named parts ("Rollback", "Plan mode") without a benefit.
8. "How it works" added in 4 lines. Reason: it explains the shadow run without a diagram.
9. Supported databases kept as a short line (golang-migrate and Atlas both list databases near the top). SQLite is marked beta as in the brief.
10. Contributing and License kept. Contributing got one extra sentence; no section removed.

Comparison READMEs (opened, structure only, no wording reused):
- https://raw.githubusercontent.com/golang-migrate/migrate/master/README.md : badge row first, bold one-line promise, short principles list, databases list, CLI usage with one command, separate getting started doc.
- https://raw.githubusercontent.com/ariga/atlas/master/README.md : promise in the title, installation by platform, short Getting Started with two commands, supported databases section, contributing section.

## Unverified claims list

- Repo, releases page, docs site and examples repo: fictional, not opened. Not verified.
- `lattice init --db <url>`: the release diff says init takes `--db` from PR #512 (rc1), but the snippet file shows it with v0.8.0, so the sample files disagree. Not verified.
- Target version: shadow run, `lattice apply` and `init --db` come from the 1.0.0-rc1 change list (sample). On v0.9.3 the command is `lattice run` and shadow run does not exist, so this README must ship with 1.0. The rc1 list is a release candidate, so final names could still change.
- `go install ...@latest` returns the newest tagged release; it matches this README only once 1.0 is tagged.
- Config key `db_url` becomes `database.url` in 1.0.0-rc1; not used in this README.
- The Docker one-liner for Postgres is the standard Postgres image usage; it was not run against Lattice.
- Windows binary: issue #445 says v0.9.3 had no windows_amd64 asset (fixed in rc1). The README says "binary from the releases page" without promising Windows.
- 1,900 stars, 11 design partners, 3x faster plan: sample numbers, deliberately NOT used in the README.
- Contributing and security docs: existence not verified.

## Assets to capture

1. Terminal GIF (about 15 s): `lattice plan` on a sample migration showing lock risk and estimated duration (use github-demo-gif-plan).
2. The exact success line from `lattice apply` on a clean Postgres container, to fill both "Expected" and "You should see".
3. Live badge URLs after the CI workflow file name and registry are confirmed.
4. A tested end-to-end timing of the 4 quickstart steps on a clean machine.
