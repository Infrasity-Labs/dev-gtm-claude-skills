# Example run: Repo Companion

A recorded run of `/content-repo-companion` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Make a repo for this tutorial so readers can clone it and run it. Our examples repo is unmaintained, so design it so it stays alive. Scaffold it and run the tests if you can.

## The result

# Repo companion plan: "Add an index to a busy Postgres table without blocking writes"

Date: 2026-12-29. Post slug: `postgres-add-index-without-blocking-writes`. Source tutorial: the tutorial drafts test output. All Lattice facts come from `product-brief.md` (FICTIONAL); the unmaintained examples repo in the brief has no URL, so this is a **new** repo named `lattice-examples` (proposed name, does not exist yet).

## 1. Layout decision

Monorepo, one folder per tutorial. Reason: one CI workflow and one dependency bot cover every tutorial, and the existing examples repo already failed as a place nobody owned. Each tutorial folder runs alone (`cd <folder> && make test`), so a reader never needs the rest of the repo.

Versions and sources used for this design (pages opened 2026-12-29):

- Supported PostgreSQL majors are 15 to 19, 14 is end of life: https://www.postgresql.org/support/versioning/
- The official image has tags `15`, `16`, `17`, `18`, `19`; `POSTGRES_PASSWORD` is the only required variable: https://raw.githubusercontent.com/docker-library/docs/master/postgres/README.md
- GitHub Actions `schedule` with `cron`, runs only on the default branch, delayed at the start of every hour, auto-disabled after 60 days without repository activity in a public repo; `workflow_dispatch` exists: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
- PostgreSQL service container with `image`, `env`, health options and `ports: 5432:5432`, and `actions/checkout@v6` in the example: https://docs.github.com/en/actions/using-containerized-services/creating-postgresql-service-containers
- Dependabot ecosystems `docker-compose` and `github-actions`, and `schedule.interval: weekly`: https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference
- Behavior being demonstrated (CREATE INDEX locks writes, CONCURRENTLY does not, cannot run in a transaction block): https://www.postgresql.org/docs/current/sql-createindex.html

## 2. Folder tree (scaffolded for real in a temp directory)

```
lattice-examples/
|-- .github/
|   |-- workflows/
|   |   `-- examples-ci.yml
|   `-- dependabot.yml
|-- postgres-add-index-without-blocking-writes/
|   |-- final/
|   |   |-- check.sql
|   |   |-- plain_lock.sql
|   |   |-- run.sh
|   |   |-- seed.sql
|   |   |-- smoke_test.sh
|   |   |-- writer_loop.sh
|   |   `-- writer_probe.sql
|   |-- step-01-create-database/
|   |   `-- run.sh
|   |-- step-02-check-connection/
|   |   `-- run.sh
|   |-- step-03-seed/
|   |   |-- run.sh
|   |   `-- seed.sql
|   |-- step-04-plain-index-blocks-writes/
|   |   |-- plain_lock.sql
|   |   |-- run.sh
|   |   `-- writer_probe.sql
|   |-- step-05-concurrent-index/
|   |   |-- run.sh
|   |   `-- writer_loop.sh
|   |-- step-06-verify/
|   |   |-- check.sql
|   |   `-- run.sh
|   |-- .env.example
|   |-- Makefile
|   |-- README.md
|   `-- docker-compose.yml
|-- scripts/
|   `-- test-all.sh

`-- README.md
```

`step-NN-*` folders are snapshots: each holds the files that step introduces plus a `run.sh` for that step. `final/` is the complete runnable state. `make check-snapshots` fails if any step file differs from its twin in `final/`, so snapshots cannot drift silently.

## 3. README text (`postgres-add-index-without-blocking-writes/README.md`)

````markdown
# Add an index to a busy Postgres table without blocking writes: companion code

Code for the post "Add an index to a busy Postgres table without blocking writes" (link: SME to supply the live post URL).

You build an index on a 2 million row table while another session keeps inserting, and prove no write was blocked.

## Prerequisites

| Tool | Version |
| --- | --- |
| PostgreSQL server | 15 or newer (15 to 19 are supported as of 2026-12-29; tested here on 17.11) |
| `psql` | installed with the server packages |
| `bash`, `make` | any recent version |
| Docker with Compose | optional, only for `make up` |

## Quick run (5 commands)

```bash
cp .env.example .env
make up      # starts a throwaway postgres:17 container with a database named shop
make run     # runs steps 2 to 6 on 2,000,000 rows (not timed; the writer loop alone lasts 20 seconds)
make test    # smoke test on 200,000 rows (about 18 seconds measured on one laptop)
make down    # removes the container and its data
```

No Docker? Point `DATABASE_URL` in `.env` at any throwaway PostgreSQL database named `shop` and skip `make up` and `make down`.

## Expected output

`make test` ends with `SMOKE TEST PASSED`. `make run` prints, among other lines:

```
canceling statement due to lock timeout
 ShareLock | t
writer: inserted=<number> blocked_over_1s=0
 orders_customer_idx | t
```

The `inserted=` number differs on every machine. The number that matters is `blocked_over_1s=0`.

## Folders

- `step-01-...` to `step-06-...`: the files and a `run.sh` for each step of the post. Each file is a copy of the file in `final/`; `make check-snapshots` fails if they drift.
- `final/`: the complete, runnable version.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `database "shop" does not exist` | Create it: `psql postgres://postgres:postgres@localhost:5432/postgres -c "CREATE DATABASE shop;"` |
| `Connection refused` | The server is not running or `DATABASE_URL` has the wrong port. |
| `must be owner of table orders` | Run as the role that owns the table. |
| `CREATE INDEX CONCURRENTLY cannot run inside a transaction block` | Run it as one statement, not inside `BEGIN`. |
| `syntax error` on a newer clause | Your server is older than the version in the docs page you used. |

## License

Same license as the product repository (Apache-2.0 for the Lattice open source core, per the product brief). Add the `LICENSE` file at the repo root.
````

## 4. Smoke test, runner and build files
**`postgres-add-index-without-blocking-writes/final/smoke_test.sh`**

```bash
#!/usr/bin/env bash
# Smoke test: runs the final code on a small table and asserts the expected output.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
: "${DATABASE_URL:?set DATABASE_URL, see .env.example}"
export ROWS="${ROWS:-200000}" WRITER_SECONDS="${WRITER_SECONDS:-8}"

out="$("$here/run.sh" 2>&1)"
echo "$out"

fail() { echo "SMOKE TEST FAILED: $1" >&2; exit 1; }
want() { grep -qE "$1" <<<"$out" || fail "$2"; }

want "^rows: ${ROWS}\$"                              "seed row count is not $ROWS"
want "ShareLock +\| t"                                "plain CREATE INDEX did not show a granted ShareLock"
want "canceling statement due to lock timeout"        "writer was not blocked by plain CREATE INDEX"
want "writer: inserted=[1-9][0-9]* blocked_over_1s=0" "concurrent build blocked a writer or no insert ran"
want "orders_customer_idx +\| t"                      "index is missing or invalid"
want "Index (Only )?Scan.*orders_customer_idx|Bitmap Index Scan on orders_customer_idx" "query plan does not use the index"
echo "SMOKE TEST PASSED"
```
**`postgres-add-index-without-blocking-writes/final/run.sh`**

```bash
#!/usr/bin/env bash
# Runs the whole tutorial, steps 2 to 6, against $DATABASE_URL.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
: "${DATABASE_URL:?set DATABASE_URL, see .env.example}"
ROWS="${ROWS:-2000000}"

echo "== step 2: version"
psql "$DATABASE_URL" -t -A -c "SELECT version();"

echo "== step 3: seed $ROWS rows"
psql "$DATABASE_URL" -q -v ON_ERROR_STOP=1 -v rows="$ROWS" -f "$here/seed.sql"
echo "rows: $(psql "$DATABASE_URL" -t -A -c 'SELECT count(*) FROM orders;')"

echo "== step 4: plain CREATE INDEX blocks writers"
psql "$DATABASE_URL" -f "$here/plain_lock.sql" > "$here/.plain_lock.out" 2>&1 &
lock_pid=$!
sleep 2.5
psql "$DATABASE_URL" -f "$here/writer_probe.sql" 2>&1 || true
wait "$lock_pid"
cat "$here/.plain_lock.out"
rm -f "$here/.plain_lock.out"

echo "== step 5: CREATE INDEX CONCURRENTLY while a writer runs"
"$here/writer_loop.sh" &
writer_pid=$!
sleep 1
psql "$DATABASE_URL" -c "CREATE INDEX CONCURRENTLY orders_customer_idx ON orders (customer_id);"
wait "$writer_pid"

echo "== step 6: verify"
psql "$DATABASE_URL" -f "$here/check.sql"
```
**`postgres-add-index-without-blocking-writes/Makefile`**

```make
-include .env
export

.PHONY: up wait run test check-snapshots down

up:
	docker compose up -d

wait:
	@until psql "$(DATABASE_URL)" -c 'SELECT 1' >/dev/null 2>&1; do echo "waiting for postgres..."; sleep 1; done

run: wait
	ROWS=2000000 ./final/run.sh

test: wait check-snapshots
	./final/smoke_test.sh

# every file in a step folder must equal the file of the same name in final/
check-snapshots:
	@for f in step-*/*; do b=$$(basename $$f); [ "$$b" = run.sh ] && continue; diff -q $$f final/$$b || exit 1; done; echo "snapshots match final/"

down:
	docker compose down -v
```
**`postgres-add-index-without-blocking-writes/docker-compose.yml`**

```yaml
services:
  postgres:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: shop
    ports:
      - "5432:5432"
```
**`postgres-add-index-without-blocking-writes/.env.example`**

```
# Copy to .env. Sample values for a throwaway local container only. Never put a real connection string here.
DATABASE_URL=postgres://postgres:postgres@localhost:5432/shop
```
The remaining files (`final/seed.sql`, `plain_lock.sql`, `writer_probe.sql`, `writer_loop.sh`, `check.sql`, the step `run.sh` files, `scripts/test-all.sh`) exist in the scaffold. `seed.sql` differs from the post's version in two ways: it starts with `DROP TABLE IF EXISTS orders;` and takes the row count from `:rows`. **Action for the post editor:** update the post's `seed.sql` and the step 3 command to match (`-v rows=2000000`), or the post and repo will disagree.
## 5. CI workflow and dependency bot
**`.github/workflows/examples-ci.yml`**

```yaml
name: examples-ci

on:
  pull_request:
  schedule:
    # Mondays 05:17 UTC. Off the top of the hour on purpose: GitHub delays scheduled runs at the start of every hour.
    - cron: "17 5 * * 1"
  workflow_dispatch:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        # Supported PostgreSQL majors as of 2026-12-29 are 15 to 19; test the oldest, a middle one and the newest.
        postgres: ["15", "17", "19"]
    services:
      postgres:
        image: postgres:${{ matrix.postgres }}
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: shop
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    env:
      DATABASE_URL: postgres://postgres:postgres@localhost:5432/shop
    steps:
      - uses: actions/checkout@v6
      - name: Install psql client
        run: sudo apt-get update && sudo apt-get install --yes postgresql-client
      - name: Run every tutorial folder
        run: ./scripts/test-all.sh
```
**`.github/dependabot.yml`**

```yaml
version: 2
updates:
  - package-ecosystem: "docker-compose"
    directory: "/postgres-add-index-without-blocking-writes"
    schedule:
      interval: "weekly"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```
Notes on the CI file: it runs on every pull request and weekly (Mondays 05:17 UTC, an off-the-hour time on purpose because GitHub documents delays at the top of the hour), tests PostgreSQL 15, 17 and 19 (oldest, middle and newest supported), and loops over every tutorial folder, so adding a tutorial adds coverage with no workflow edit. The `apt-get` line exists because it was not verified whether `ubuntu-latest` ships `psql`.

## 6. Link map (post to repo and back)

Replace `<repo>` with the real repository URL once it exists (it does not exist yet).

| Post location | Link text | Target |
| --- | --- | --- |
| Top of the post | "Get the companion code" | `<repo>/tree/main/postgres-add-index-without-blocking-writes` |
| Prerequisites | "Run it with Docker or your own database" | `<repo>/blob/main/postgres-add-index-without-blocking-writes/README.md#quick-run-5-commands` |
| Step 1: Create a database | "step-01 files" | `<repo>/tree/main/postgres-add-index-without-blocking-writes/step-01-create-database` |
| Step 2: Confirm the connection | "step-02 files" | `<repo>/tree/main/postgres-add-index-without-blocking-writes/step-02-check-connection` |
| Step 3: Create and fill an orders table | "step-03 files" | `<repo>/tree/main/postgres-add-index-without-blocking-writes/step-03-seed` |
| Step 4: See what a plain CREATE INDEX does | "step-04 files" | `<repo>/tree/main/postgres-add-index-without-blocking-writes/step-04-plain-index-blocks-writes` |
| Step 5: Build the index concurrently | "step-05 files" | `<repo>/tree/main/postgres-add-index-without-blocking-writes/step-05-concurrent-index` |
| Step 6: Verify the index | "step-06 files" | `<repo>/tree/main/postgres-add-index-without-blocking-writes/step-06-verify` |
| "What you built" recap | "Run the whole thing: final/" | `<repo>/tree/main/postgres-add-index-without-blocking-writes/final` |
| Repo README to post | "Read the tutorial" | the live post URL (SME to supply; the post is not published) |

Git tags are not used; folders are used because a reader can open a folder without learning `git checkout`.

## 7. Maintenance plan

| Trigger | Action | Owner role |
| --- | --- | --- |
| The weekly scheduled CI run fails (Mondays) | Open an issue the same day, fix the code or pin the cause, re-run | The Claude Content Engineer (owner of the repo) |
| A Dependabot pull request arrives (weekly) | Review, let CI run on PostgreSQL 15, 17 and 19, merge or close within 7 days | The Claude Content Engineer |
| A new PostgreSQL major release appears on https://www.postgresql.org/support/versioning/ (yearly) | Add its tag to the CI matrix, drop a version that reached end of life, update the README prerequisites and the post's prerequisites table | The Claude Content Engineer, with the Docs Lead approving the post change |
| A post is edited or its steps change | Change the matching step folder and `final/` in the same pull request, run `make test` | The Claude Content Engineer |
| GitHub disables the schedule (documented: public repos with no activity for 60 days) | Re-enable the workflow; weekly Dependabot pull requests are expected to keep activity going (not verified) | The Claude Content Engineer |
| No owner can be named | The post is flagged "unmaintained" in the next content refresh review | Head of DevRel decides to retire or reassign |

Rule for new tutorials: a post does not publish until its folder exists here and `make test` passes in CI.

## 8. Verification note (what was and was not run)

Run on 2026-12-29 on macOS arm64 against a throwaway local PostgreSQL 17.11 (Homebrew binaries, port 55432, no Docker):

- `make test DATABASE_URL=postgres://postgres@localhost:55432/shop` printed `snapshots match final/` and ended with `SMOKE TEST PASSED` in 17.5 seconds. Real output from the run: `writer: inserted=124 blocked_over_1s=0`, `ShareLock | t`, `canceling statement due to lock timeout`, `orders_customer_idx | t`, and a `Bitmap Index Scan on orders_customer_idx` plan.
- The assertions fail when the code is wrong: in a copy with `CREATE INDEX CONCURRENTLY` replaced by plain `CREATE INDEX` and 2,000,000 rows, the smoke test printed `SMOKE TEST FAILED: concurrent build blocked a writer or no insert ran` and exited 1.
- Each step `run.sh` (steps 1 to 6) was run in order against a fresh `shop` database and exited 0.
- All three YAML files parse (PyYAML) and `docker compose config` accepted `docker-compose.yml`.

**Not run:** `make up` and `make down` (the Docker daemon was not running); the GitHub Actions workflow (no GitHub run was made, so the service container, `apt-get` line, cron schedule and `actions/checkout@v6` use are copied from the official examples but not executed); Dependabot (config follows the options reference but was not accepted by GitHub); PostgreSQL 15, 16, 18 and 19 images; Windows; the `<repo>` links (the repo does not exist). The test on PostgreSQL 14.19 was run only for the failing `NULLS NOT DISTINCT` syntax in the tutorial test, not for this repo.

## Sources opened

- https://www.postgresql.org/support/versioning/
- https://www.postgresql.org/docs/current/sql-createindex.html
- https://raw.githubusercontent.com/docker-library/docs/master/postgres/README.md
- https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
- https://docs.github.com/en/actions/using-containerized-services/creating-postgresql-service-containers
- https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference
