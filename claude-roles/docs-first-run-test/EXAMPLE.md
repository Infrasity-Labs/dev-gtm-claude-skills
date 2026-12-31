# Example run: First-Run Test

A recorded run of `/docs-first-run-test` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Test our quickstart (docs/quickstart.md) as a brand new user on this machine. Does it work? How long to first success? tools/lattice is the runnable stand-in for the lattice binary; work in a scratch folder. Compare with release/commits.md.

## The result

# First-run test: docs/quickstart.md (2026-12-30)

Lattice, its data and the `lattice` tool are made up. `tools/lattice` is a stand-in CLI (version string `1.0.0-rc1 (stand-in)`), not a real product. Results show how the page behaves against the stand-in's rc1 behaviour, which follows `release/commits.md`. They are not real product behaviour.

## Environment
- macOS (Darwin 27.2.0), arm64, Python 3.12.7 (the stand-in is a Python script).
- Start time 17:57:08 local, scratch folder `scratch/t1`. `tools/` was put on PATH.
- The page says "Version: 0.9.2". The tool that ran is 1.0.0-rc1. **No 0.9.2 binary exists here, so this tests the page against rc1, not against the version it was written for.** The result is "what a reader gets today if they download the latest".
- Install page (`docs/install.md`) says "Download it from the releases page". It has no URL and no download was possible, so step 1 was not run as written.
- Install page lists supported platforms as "macOS (Intel), Linux (x86_64), Windows". This machine is macOS arm64, which is not listed.

## Step log
Times are command run times only (each command measured). Reading time is not measured.

| # | Command (page) | Page expects | Actual | Time | Result |
|---|---|---|---|---|---|
| 1 | Install Lattice; check with `lattice version` | binary on PATH | No download link or URL to follow; binary taken from `tools/` (not from the page). `lattice version` -> `lattice 1.0.0-rc1 (stand-in)` | 0.08s | pass with workaround (install itself unrun) |
| 2 | `lattice init --driver postgres` | creates `lattice.toml` | `error: unknown flag: --driver (removed in 1.0; the driver comes from the DATABASE_URL scheme)`, exit 2, nothing created | 0.04s | **fail** |
| 2b | workaround: `lattice init` (flag found only in the error text) | - | `created lattice.yaml and migrations/` (no `lattice.toml`) | 0.05s | pass with workaround |
| 3 | Set connection string in `lattice.toml` under `[db]` | file exists | `lattice.toml` does not exist; generated `lattice.yaml` has `db: ${DATABASE_URL}` and no `[db]` section | n/a | **fail** (as written); workaround: use `lattice.yaml`/DATABASE_URL, learned from `docs/init.md` which the quickstart does not link |
| 4 | Write a migration (page link) | a migration file | Followed `docs/write-migration.md`: created `migrations/0001_users.sql` with `CREATE TABLE users (id serial primary key, email text);` | n/a | pass (file written; the page does not say the folder is created by init, here it was) |
| 5a | `lattice apply` (as written, no connection set) | "1 migration applied" | `error: no database. Set DATABASE_URL or db in lattice.yaml (E1001)`, exit 2 | 0.05s | **fail** |
| 5b | `DATABASE_URL=sqlite:///t.db lattice apply` | "1 migration applied" | `1 migration applied`, exit 0 | 0.04s | pass with workaround |
| 5c | `lattice status` (my check, not on the page) | - | `applied  0001_users.sql  <timestamp>` | 0.03s | n/a |

Workaround notes for 5b: the `sqlite:///` URL form is not on any page I was given. I got it from reading the stand-in's source, which a real new user would not do. A postgres URL (`postgres://u:p@localhost/db`) gave `apply [simulated]: 1 migration(s) would run against postgres`, no real connection. No real Postgres was available, so a true Postgres first success was **not verified**. The migration SQL (`serial`) is Postgres syntax; it ran on SQLite only because SQLite accepts the loose type.

## Stalls (minute / symptom / error / tried / page fix)
Minutes are not measured meaningfully (the whole run was seconds of command time, wall-clock about 1 minute including reading). "Minutes lost" below is for a real reader and is **predicted, not measured**.
1. **Step 2, `--driver` removed** (minute ~1). Symptom: init fails and creates nothing. Error: `error: unknown flag: --driver (removed in 1.0; the driver comes from the DATABASE_URL scheme)`. Tried: `lattice init` without the flag. Fix: replacement text 1 below.
2. **Step 3, `lattice.toml` does not exist** (minute ~2). Symptom: file named by the page is absent; the new file is `lattice.yaml` with no `[db]` section. Tried: listing the folder, reading `lattice.yaml`. Fix: replacement text 2.
3. **Step 5, no connection** (minute ~3). Error: `error: no database. Set DATABASE_URL or db in lattice.yaml (E1001)`. Tried: setting `DATABASE_URL`. The page never says what a connection string looks like. Fix: replacement text 2.
4. **Step 1, no download link / unsupported arch** (before step 2). Not an error text; the page gives no URL. Platform line does not list macOS arm64 (observed on this machine, not tested whether it fails). Fix: replacement text 3.
5. **Step 4 link, minor**: `write-migration.md` does not say to put the file in `migrations/` after `init` creates it, nor that the SQL is Postgres-flavoured. Fix: replacement text 4.

## Consistency issues
- Page says Version 0.9.2; tool is 1.0.0-rc1. Per `release/commits.md` three changes make the page wrong for rc1: `lattice.toml` -> `lattice.yaml` (#490), `--driver` removed (#491), and env var names (`MYSQL_URL`, `LATTICE_DB` no longer read; only `DATABASE_URL`, #507).
- Page `last_updated: 2026-08-14`; `docs/init.md` (updated 2026-09-02) already says `lattice.yaml` and `DATABASE_URL`, so the docs contradict each other: quickstart vs init.
- `docs/install.md` "Supported" list vs the machine tested (macOS arm64).
- `lattice --help` lists `init|plan|apply|status|shadow run|config migrate|version`; `lattice dry-run` (deprecated, #502) is not on the quickstart, fine. The quickstart does not mention `lattice plan`/`shadow run`, which exist in rc1.
- Existing `lattice.toml` users: `lattice config migrate` exists but is not mentioned (not run in this sample run: no toml was created).
- `mdx/quickstart.mdx` was not checked.

## Total time versus promise
- The page promises no time. It only promises the output "1 migration applied".
- Time to first success: with the page followed literally, **never** (first run failed at step 2). With three workarounds, the output was reached; command time was about 0.3s in total and wall-clock about 1 minute for me. Wall-clock for a real new user is **not measured** (the user would also need to find the download and the DATABASE_URL format).
- First success was on SQLite, not Postgres as the page implies.

## Replacement text
1. Step 2: `2. Create a project: run `lattice init` in an empty folder. This creates `lattice.yaml` and an empty `migrations/` folder. (The database driver is read from your `DATABASE_URL`; there is no `--driver` flag in 1.0.)`
2. Step 3: `3. Set your connection string as an environment variable: `export DATABASE_URL="postgres://user:password@localhost:5432/mydb"` (or put it under `db:` in `lattice.yaml`). Postgres, MySQL and SQLite (`sqlite:///path.db`) URLs are supported.` Step 5: `Run `lattice apply`. You should see `1 migration applied`. If you see `E1001`, `DATABASE_URL` is not set.` (SQLite URL form should be confirmed by the product owner for the real product; here it was taken from the stand-in.)
3. Step 1: `1. Install Lattice. Download the binary for your OS from <releases URL> and put it on your PATH. Run `lattice version` to check.` Also state whether macOS arm64 is supported, and update "Version: 0.9.2" to the release the page is valid for.
4. Step 4: `4. Save this as `migrations/0001_users.sql` (written for Postgres): ...`

## Not verified
- Real 0.9.2 behaviour (the page's own version); real Postgres/MySQL; the actual download; Windows/Linux.

## Verdict
**Blocked** for rc1 as written (fails at step 2 and 3 and 5; no first success without outside knowledge). Needs the fixes above; can reach "ready" once the page is updated for 1.0 and the install link exists.
