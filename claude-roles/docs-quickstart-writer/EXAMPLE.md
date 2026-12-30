# Example run: Quickstart Writer

A recorded run of `/docs-quickstart-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our quickstart takes 25 minutes. Rewrite getting started so a new user reaches a first success in about five minutes. The current page is docs/quickstart.md. tools/lattice is a runnable stand-in for the CLI (it uses SQLite, so no database server is needed). Release facts are in release/commits.md and failures in data/support-tickets.csv.

## The result

# Quickstart: apply your first migration in about 5 minutes

> Lattice and all its data here are made up (sample project). Output blocks marked "verified against stand-in" were produced by `tools/lattice` (a Python stand-in reporting `lattice 1.0.0-rc1 (stand-in)`) on 2026-12-30, not by a real product.

**Who this is for:** a developer on macOS or Linux with a bash/zsh shell, who has never used Lattice.
**Finish line:** a migration planned, applied and confirmed on a throwaway local SQLite file. No database server needed.
**Version:** written for Lattice 1.0 (1.0.0-rc1). It uses `lattice.yaml`, not `lattice.toml`, and no `--driver` flag.
**Time:** about 5 minutes (estimate, see the end).

SQLite is in beta, so use it here only to learn. Your real database (PostgreSQL or MySQL) uses the same commands with a different `DATABASE_URL`.

## Prerequisites

- [ ] A terminal. Check: `echo $SHELL` prints a shell path.
- [ ] Write access to an empty folder. Check: `mkdir lattice-demo && cd lattice-demo`

Nothing else. No database server, no config file to edit.

## 1. Install Lattice

Download the binary for your OS and CPU from the Lattice releases page and put it on your `PATH`. (This is the only install route in this quickstart. The download URL is not in the sample files, so it is not given here.)

Not verified: the real download. Confirm on an Intel Mac, an Apple silicon Mac and Linux that the binary runs (ticket 11 reports a wrong binary on Apple silicon, and `docs/install.md` lists only Intel macOS).

```bash
lattice version
```

Expected: one line starting with `lattice` and a version number. Verified against stand-in:

```
lattice 1.0.0-rc1 (stand-in)
```

If it fails: `command not found` means the binary is not on your `PATH`. Move it to a folder that is, then open a new terminal.

## 2. Point Lattice at a throwaway database

```bash
export DATABASE_URL=sqlite:///demo.db
```

Expected: no output. The file `demo.db` is created in the next steps. Lattice reads the database type from the start of this URL, so there is nothing else to choose.

If it fails: on Windows PowerShell use `$env:DATABASE_URL = "sqlite:///demo.db"` (not verified).

## 3. Create the project

```bash
lattice init
```

Expected, verified against stand-in:

```
created lattice.yaml and migrations/
```

You now have `lattice.yaml` (it already reads `DATABASE_URL`, so leave it alone) and an empty `migrations/` folder.

If it fails: `unknown flag: --driver` means you added a flag that 1.0 removed. Run `lattice init` with no flags. If you see `lattice.yaml already exists`, you are in an old project folder; use a fresh one.

## 4. Write one migration

```bash
echo 'CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT);' > migrations/0001_users.sql
```

Expected: no output, and `migrations/0001_users.sql` exists. Migration files are `.sql` files with a number prefix.

If it fails: `No such file or directory` means `lattice init` did not run in this folder. Go back to step 3.

## 5. Preview it

```bash
lattice shadow run
```

This runs the migration on a copy of the schema and reports lock risk and estimated time, without changing your database. Expected, verified against stand-in (numbers depend on the real engine; look for a migration count, a lock risk level and an estimate):

```
shadow run: copied schema, ran 1 migration(s)
plan: 1 migration(s), 1 statement(s), lock risk low (6/100), estimated 1s
  - 0001_users.sql
```

If it fails: `error: no database ... (E1001)` means `DATABASE_URL` is not set in this terminal. Repeat step 2.

## 6. Apply it

```bash
lattice apply
```

Expected, verified against stand-in:

```
1 migration applied
```

If it fails: a failed migration is rolled back automatically and the error names the file. Fix the SQL and run `lattice apply` again.

## 7. Check that it worked

```bash
lattice status
```

Expected: one line per applied migration. Verified against stand-in (the timestamp will differ):

```
applied  0001_users.sql  2026-12-30T17:57:09
```

Success means `0001_users.sql` is listed as applied. As a second check, run `lattice apply` again. Verified against stand-in, it changes nothing and prints `nothing to apply`.

If it fails: `no migrations applied` means step 6 did not finish. Run `lattice apply` again and read its error.

## What you just did

You installed one binary, pointed it at a local SQLite file through `DATABASE_URL`, wrote a migration, previewed it with a shadow run, applied it and confirmed it is recorded. This is the same loop you use on a real database. Delete `demo.db` and the folder when you are done.

## Next

- First real use: [Write a migration](/docs/write-migration) and [Run](/docs/run)
- Concepts: [Shadow copy](/docs/concepts/shadow-copy)
- CI: no CI page exists yet (tickets 2 and 16 ask for a GitHub Actions example). `lattice-demo/setup-lattice@v1` exists per the product brief; a page is needed.

---

# Changes and open verification

**Removed from the old page (`docs/quickstart.md`, version 0.9.2):**
- `lattice init --driver postgres`: `--driver` was removed in 1.0 (#491; ticket 1). The page told users to run a command that fails.
- `lattice.toml` and "set your connection string under `[db]`": the file is now `lattice.yaml` (#490; tickets 7, 15) and `init` already reads `DATABASE_URL`.
- The pointer to Install and a separate Write a migration page: both are folded into the steps.
- The Postgres database server requirement: replaced by a throwaway SQLite file.
- The old expected output "1 migration applied" is kept, because the stand-in prints it, but it is not verified against a real build.

**Assumptions:**
- Target is Lattice 1.0.0-rc1, per `release/commits.md`. 1.0 ships in six weeks; this page is wrong for 0.9.2.
- `lattice shadow run` exists in 1.0 (#512). Its exact output format on a real build is unknown.
- All output was produced by the stand-in `tools/lattice`, not a real product. Stand-in specifics (lock risk numbers, the `[simulated]` label for postgres:// URLs, `E1001`) may differ from the real tool.
- SQLite is beta and its production status is unclear (ticket 14), so the page says "learn only".
- `DATABASE_URL` is the single source of the connection string (product brief).

**Not verified / commands not run:**
- Real binary download, install and PATH on macOS Intel, Apple silicon, Linux, Windows (no URL in the files; ticket 11).
- `docs/install.md` says macOS Intel only; the brief says Apple silicon too. Fix before publishing.
- The Windows PowerShell line in step 2.
- Docker (`ghcr.io/lattice-demo/lattice`) was not used or tested.
- The SQLite beta status was not checked against real behaviour.
- The failure lines for `command not found`, `No such file or directory` and `no migrations applied` are generic and were not reproduced. The `--driver`, `already exists` and `E1001` messages were reproduced on the stand-in (E1001 and `--driver` only; "already exists" was read from source).
- The CI link target does not exist; the sidebar and `docs/concepts/shadow-copy.md` content were not checked.

**Time estimate (not measured):** 1 download plus 7 short commands (`mkdir`, `cd` and `echo $SHELL` are checks, not counted):
- download and place the binary: about 2 min (the only wait, depends on connection)
- `lattice version`, `export`, `lattice init`, `echo`, `lattice shadow run`, `lattice apply`, `lattice status`: 7 commands at about 20 s each including reading the output, about 2.5 min
- Total: about 4.5 to 5 min, an estimate. The stand-in ran every Lattice command in well under a second.

**To measure it, someone must:** on a clean macOS Intel, Apple silicon and Linux machine, with a stopwatch, start at the releases page and stop when `lattice status` lists `0001_users.sql`. Do this with 3 people who have never used Lattice, and note every step where they stop.
