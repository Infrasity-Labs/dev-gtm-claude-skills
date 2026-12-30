# Example run: Quickstart Block

A recorded run of `/github-quickstart-block` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our quickstart is too slow. Users say it takes 25 minutes to get a first successful run. Write a 5 minute quickstart for the README and tell me where the old path loses people.

## The result

# Quickstart block for Lattice (sample product)

Date: 2026-12-29. Lattice is fictional ("based on sample data"). No Lattice command was executed because the tool does not exist; every Lattice step is traced from the sample files. The Docker Postgres command was checked against the image docs but not run.

Target version: Lattice 1.0 (commands from the 1.0.0-rc1 change list, sample). On v0.9.3, `lattice apply` is `lattice run`.

## Friction log (old path)

Old path from the README sample: get the binary from the releases page or `go install`, `lattice init`, write a migration in the migrations folder, `lattice run`.

| # | Step or point | Problem found | Severity | Evidence |
|---|---|---|---|---|
| 1 | Prerequisites | The old text lists no database. A running PostgreSQL or MySQL is needed to reach success and the quickstart never says how to get one. | blocks | README sample has no DB step; brief says 25 min to first run |
| 2 | Docker/database setup | "Docker setup step is confusing, missing the DB URL format." Users cannot build the connection string. | blocks | Issue #430 (9 thumbs up) |
| 3 | `lattice init` | Step 2 reads `lattice inti` in the docs. Copy-paste fails with a command-not-found style error. | blocks | Issue #425 |
| 4 | `lattice init` without a URL | The old text shows `lattice init` with no `--db`. The release diff says init takes a `--db` flag only from the rewritten quickstart (rc1); the snippets file shows the flag with v0.8.0. Which version needs what is unclear. | slows | release diff PR #512; snippets sample (the two sample files disagree) |
| 5 | Install | "Download the binary from the releases page, or use go install": two paths, no choice, no Go version stated. Go 1.22 minimum comes in rc1. | slows | README sample; release diff breaking note |
| 6 | Windows | Release v0.9.3 has no windows_amd64 asset, so "download the binary" fails there. Restored in rc1. | blocks (Windows only) | Issue #445; release diff chore |
| 7 | Write a migration | "Write your migration in the migrations folder" gives no file name, no example SQL. | slows | README sample |
| 8 | Success signal | The old text does not say what a successful `lattice run` looks like. | slows | README sample |
| 9 | Command naming | `lattice run` becomes `lattice apply` in 1.0 (run warns until 1.2). Docs written for one will confuse users of the other. | annoys | release diff deprecated note |
| 10 | `@latest` vs pinned | README says `@latest`, snippets pin `@v0.8.0`. Pinned versions go stale. | annoys | README sample; snippets sample |

## New quickstart (paste into the README)

````markdown
## Quickstart (about 5 minutes)

You need: Docker, and Go 1.22 or newer.

1. Start a throwaway PostgreSQL database:
   ```bash
   docker run --name lattice-demo-db -e POSTGRES_PASSWORD=pw -p 5432:5432 -d postgres
   ```
   Expect: a container ID printed. Wait a few seconds for the database to start.

2. Install Lattice:
   ```bash
   go install github.com/lattice-sample/lattice@latest
   ```
   Expect: no output, and `lattice` is now on your PATH (check with `lattice --help`).

3. Create a project connected to that database:
   ```bash
   lattice init --db postgres://postgres:pw@localhost:5432/postgres
   ```
   Expect: a migrations folder and config are created. <capture from a real run: the exact line>

4. Create a migration:
   ```bash
   lattice new add_users_table
   ```
   Expect: a new file in `migrations/`. Open it and add `CREATE TABLE users (id serial PRIMARY KEY, email text NOT NULL);`

5. Apply it:
   ```bash
   lattice apply
   ```
   Expect: <capture from a real run: the line that confirms the migration applied>

**You should see:** the migration reported as applied and exit code 0 (`echo $?` prints `0`). Check the table exists: `docker exec lattice-demo-db psql -U postgres -c '\dt users'`.

**If it fails**
- `lattice: command not found`: `$(go env GOPATH)/bin` is not on your PATH, add it. No Go? Install Go 1.22 or newer first. On Windows, v0.9.3 has no binary asset (issue #445), so use `go install`.
- `unknown command "inti"`: the command is `lattice init` (old docs had a typo, issue #425).
- Cannot connect to the database: the URL format is `postgres://USER:PASSWORD@HOST:PORT/DBNAME`. With the command in step 1 it is exactly `postgres://postgres:pw@localhost:5432/postgres`. If the container just started, wait a few seconds and retry (issue #430).

Clean up: `docker rm -f lattice-demo-db`.

Next: [try a shadow run on a larger table](examples/) (link to the example that proves a real use case; the examples repo is unmaintained per the brief, fix it first).
````

Notes on the block: 5 commands, one per step. The extra edit in step 4 is a file edit, not a command, and is shown. Docker and Go are listed as prerequisites, not hidden.

## Troubleshooting lines (source)

1. command not found / Windows asset: issue #445 plus standard Go install behaviour (GOPATH bin on PATH, not verified against Lattice).
2. `inti` typo: issue #425.
3. Connection URL and Docker setup: issue #430. Issue #418 (plan hangs on large tables) was left out because it is not a first-run problem.

## Before and after time, with basis

| Step | Old (estimate) | New (estimate) |
|---|---|---|
| Find install route, choose binary or Go | 3 min | 0.5 min |
| Get a database and its URL | 10 min | 1.5 min (image pull plus start) |
| Init, with the typo or wrong flag | 3 min | 0.5 min |
| Write first migration | 6 min | 1 min |
| Run and confirm success | 3 min | 0.5 min |
| Total | about 25 min | about 4 min |

Basis: the old 25 minutes is user-reported (brief, issue #430), not measured by me. The per-step split of the old time and every new figure are my ESTIMATES. Nothing was timed. To get a measured number, run the new block on a clean machine with a stopwatch and record the result in this table.

## Executed versus not executed

- Not executed: every Lattice command (tool is fictional). Steps 2 to 5 are traced from the README, snippets and release-diff sample files.
- Not executed: the Docker command (not run). Its form follows the official image docs, https://raw.githubusercontent.com/docker-library/docs/master/postgres/README.md, which show `docker run --name some-postgres -e POSTGRES_PASSWORD=mysecretpassword -d postgres` and state that `POSTGRES_PASSWORD` is the only required variable. I added `-p 5432:5432` so the host can reach the database; that flag was not taken from that page's example and was not tested here.
- Open items: the exact output lines for steps 3 and 5, and whether v1.0 `init --db` creates a `postgres` database URL as shown. Fill in from a real run.
