# Example run: Example Repos

A recorded run of `/cmo-example-repos` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our examples repo is dead. People keep asking for a GitHub Actions example and a Django example. Plan a set of example repos our engineers can build fast and keep alive, with specs and a CI plan.

## The result

# Example repos plan for Lattice (2026-12-29)

Based on sample data (FICTIONAL): `product-brief.md`, `lattice-examples-repo-current.md`, `quickstart-current.md`, `design-partner-call-notes.md`, `lattice-readme-current.md`. The examples repo and Lattice do not exist, so nothing here was run: every command and output is "not run". Third-party versions were looked up on the registry pages listed in section 9 on 2026-12-29.

Assumption stated: pin Lattice 0.9.4 (version badge in the old README sample). The git tag name is not known, so each example reads it from one variable, `LATTICE_REF`, to be set to the real tag.

## 1. Audit of existing examples (source: pasted audit, repo not openable)

| Directory | Last commit | Builds on 0.9.4? | README | Open issues | Decision | Reason |
|---|---|---|---|---|---|---|
| go-basic | 2025-03-02 | yes (maintainer ran it) | 3 lines, no expected output | 0 | fix | works; needs README with prerequisites, expected output and a test |
| django-app | 2024-09-18 | unknown, never run on 0.9.x | none | 2 | delete and rebuild as `python-django-migrations` | untested, no README, 2 issues ("broken after upgrade", "which Django version?") |
| node-express | 2024-06-30 | no, uses removed `lattice migrate` | none | 3 | fix (rewrite as `node-express-postgres`) | evidence of demand (3 issues); replace the removed command with the `plan` and `apply` flow from the quickstart |
| rails-sample | 2024-04-11 | no, abandoned | none | 1 | delete | no demand evidence beyond 1 issue; cannot be maintained |
| docker-compose | 2025-08-21 | yes, pins `latest` | 10 lines, has expected output | 0 | fix | pin image versions; it is the best candidate to ship first |

Root of the repo: one line README, no CI, no licence file, no topics. These gaps are closed by the shared template (section 5) and build order (section 8).

## 2. Selected examples (6) with demand evidence

Evidence in this run is internal sample data, so no public URL exists: marked "internal, no public URL".

| Example | Stack | Task | Demand evidence |
|---|---|---|---|
| `go-postgres-basic` | Go, PostgreSQL | init, new, plan, apply, the baseline path | brief: users report 25 minutes to first run (internal, no public URL); existing go-basic |
| `docker-compose-postgres` | Docker Compose, PostgreSQL | run Lattice with a ready shadow database | `quickstart-current.md` step 5 makes users build their own shadow database; design partner: "It took us an afternoon to get the shadow database going" (internal, quote not approved for publishing, used here only as evidence) |
| `github-actions-migration-check` | GitHub Actions, PostgreSQL | run `plan` on every pull request, `apply` on a test database | docs gap list: asked 9 times in the support inbox (internal, no public URL); design partner uses GitHub Actions (call notes 02:30) |
| `python-django-migrations` | Django, PostgreSQL | Lattice owns the schema, Django reads it | docs gap list: 4 issues "no Django/Python example that works", plus 2 open issues on `django-app` (internal) |
| `node-express-postgres` | Express, PostgreSQL | a small API on a Lattice-managed schema | 3 open issues on `node-express` (internal) |
| `go-mysql-basic` | Go, MySQL | the baseline path on MySQL | "no MySQL example at all": 3 community chat questions and 1 support ticket (internal) |

Parked, not counted: `shadow-run-postgres`. Evidence: docs gap list "no shadow-run example". The shadow run feature ships in 1.0 (about six weeks), so it is blocked until release and gets no spec today. Add it after 1.0 is tagged and its docs exist.

Six is the right size for a team of 3: one shared template, five near-identical Makefile flows.

## 3. Shared pinned versions (all looked up, see section 9)

| Dependency | Pin | Source page |
|---|---|---|
| Lattice | 0.9.4 (assumed from the sample badge) | sample, not a public page |
| Go | 1.27.5 (listed as stable) | https://go.dev/dl/?mode=json |
| PostgreSQL image | `postgres:17.12` (tag exists) | https://hub.docker.com/v2/repositories/library/postgres/tags/?page_size=25&name=17 |
| MySQL image | `mysql:8.4.13` (tag exists; whether Lattice supports 8.4 is not verified) | https://hub.docker.com/v2/repositories/library/mysql/tags/?page_size=30&name=8.4 |
| Python (Django example) | 3.12 or later, Django 6.1.4 declares `>=3.12`; use `3.12` | https://pypi.org/pypi/Django/json |
| Django | 6.1.4 | https://pypi.org/pypi/Django/json |
| psycopg | 3.3.11 | https://pypi.org/pypi/psycopg/json |
| Node | 26.15.1 (listed as LTS "Lithium") | https://nodejs.org/dist/index.json |
| express | 5.3.0 (declares node `>= 18`) | https://registry.npmjs.org/express/latest |
| pg | 8.23.1 | https://registry.npmjs.org/pg/latest |
| actions/checkout | v7.0.1 | https://github.com/actions/checkout/releases/tag/v7.0.1 |
| actions/setup-go | v7.1.0 | https://github.com/actions/setup-go/releases/tag/v7.1.0 |
| actions/setup-python | v7.1.0 | https://github.com/actions/setup-python/releases/tag/v7.1.0 |
| actions/setup-node | v7.2.0 | https://github.com/actions/setup-node/releases/tag/v7.2.0 |

Lockfiles are committed (`go.sum`, `requirements.txt` with `==` pins, `package-lock.json`). No `latest` tag anywhere.

## 4. Per-example spec (all behaviour: not run)

Shared test idea: the assertion reads database state, not Lattice's output text, because the exact output text of Lattice is not documented in the inputs. Each example ships one migration file generated by `lattice new create_users` that creates a table `users`. Assertion: `select to_regclass('public.users')` returns `users`.

### go-postgres-basic
- Story: a Go developer migrates a local PostgreSQL in 4 commands.
- Layout: `Makefile`, `docker-compose.yml`, `lattice.yaml.tmpl`, `migrations/` (one committed file), `README.md`, `.env.example`.
- Pins: Lattice 0.9.4, Go 1.27.5, postgres 17.12 (two containers: app db and shadow db).
- Run: `make check`.
- Expected output (not run): the script prints the `plan` report, then `apply` output, then its own last line `OK: users table exists`. The `plan` and `apply` text itself is Lattice's and is not documented in the inputs.
- Test: `make check` exits 0 and the final line equals `OK: users table exists`; the query `select to_regclass('public.users')` returns `users`.

### docker-compose-postgres
- Story: no Go, no manual shadow database; Lattice runs from a pinned image or a built binary inside Compose.
- Layout: `docker-compose.yml` (db, shadow, lattice), `lattice.yaml.tmpl`, `migrations/`, `README.md`, `.env.example`.
- Pins: postgres 17.12 x2, Lattice 0.9.4 built in a Go 1.27.5 build stage.
- Run: `docker compose up --abort-on-container-exit --exit-code-from lattice`.
- Expected output (not run): the `lattice` service logs the plan and the apply, then exits 0.
- Test: Compose exits 0; `docker compose exec -T db psql -U lattice -d app -tAc "select to_regclass('public.users')"` prints `users`.

### github-actions-migration-check
- Story: a pull request that adds a migration gets `plan` run in CI; merging to main applies it to a test database.
- Layout: `.github/workflows/migration-check.yml`, `Makefile`, `docker-compose.yml`, `migrations/`, `README.md`.
- Pins: actions/checkout v7.0.1, actions/setup-go v7.1.0 with Go 1.27.5, postgres 17.12, Lattice 0.9.4.
- Run (locally and in CI): `make check`.
- Expected output (not run): a green workflow run; the job log contains the `plan` report.
- Test: the workflow job exits 0 and the same table assertion passes. A second test pushes a migration that is known to be unsafe and asserts a non-zero exit; whether `plan` exits non-zero on a high lock risk is not verified from the inputs, so this second test is marked "to confirm with a real run" and is dropped if `plan` does not fail.

### python-django-migrations
- Story: Lattice owns the schema; Django maps the existing table with `managed = False` (verified in the Django options docs: Django does not create, change or delete tables for such a model, https://docs.djangoproject.com/en/stable/ref/models/options/).
- Layout: `manage.py`, `app/models.py`, `check_orm.py`, `migrations/` (Lattice), `requirements.txt`, `Makefile`, `README.md`.
- Pins: Python 3.12, Django 6.1.4, psycopg 3.3.11 (`psycopg[binary]==3.3.11`), postgres 17.12, Lattice 0.9.4.
- Run: `make check`.
- Expected output (not run): after `apply`, `check_orm.py` prints `OK: created and read 1 user`.
- Test: `make check` exits 0 and prints that line. The Django test runner is not used because it builds its own test database and skips unmanaged tables.

### node-express-postgres
- Story: a small API (`POST /users`, `GET /users`) on a Lattice-managed schema.
- Layout: `server.js`, `package.json`, `package-lock.json`, `migrations/`, `Makefile`, `README.md`.
- Pins: Node 26.15.1, express 5.3.0, pg 8.23.1, postgres 17.12, Lattice 0.9.4.
- Run: `make check`.
- Expected output (not run): the script starts the server, posts a user, reads it back and prints `OK: GET /users returned the new user`.
- Test: `make check` exits 0; the GET body contains the posted email.

### go-mysql-basic
- Story: the same 4 commands on MySQL.
- Layout: as `go-postgres-basic`, with a MySQL service and shadow service.
- Pins: Lattice 0.9.4, Go 1.27.5, mysql 8.4.13 x2.
- Run: `make check`.
- Expected output (not run): `plan`, `apply`, then `OK: users table exists`.
- Test: `make check` exits 0; `select count(*) from information_schema.tables where table_name='users'` returns `1`. Support for MySQL 8.4 is not verified and the example doubles as that test.

## 5. Shared template

- README skeleton: What this shows (one line), Prerequisites (Docker, Make, versions), Run (one command), Expected output (paste real output after the first real run; until then, label "not run"), How it works (5 lines and a link to the docs page), Next steps (link to the next example and to the docs).
- Licence: Apache-2.0 at the repo root, matching the product. The root licence file is missing today.
- `.env.example`: placeholders only, for example `POSTGRES_PASSWORD=change-me-local-only`. No real credentials. `.env` is git-ignored.
- `lattice.yaml.tmpl`: `driver: postgres`, `lock_timeout: 3s`, `shadow_dsn: postgres://...` formats taken from the design partner notes (approved for internal use); the Makefile renders it with `envsubst` from `.env`. Whether `lattice.yaml` supports environment variables directly is not verified, hence the template step. `envsubst` availability on the CI image is to be confirmed.
- Docker: one `docker-compose.yml` per example with a healthcheck on both databases; images pinned as in section 3.
- Root: `README.md` index (section 10), `LICENSE`, `.github/workflows/examples.yml`, `CODEOWNERS`.

## 6. CI outline (not run)

Trigger syntax checked on https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows (opened this run): `on: schedule` with a cron entry, `on: release` with `types: [ published ]`, `repository_dispatch` and `workflow_dispatch` exist; scheduled runs use UTC and run on the latest commit of the default branch; the shortest schedule interval is 5 minutes.

```yaml
name: examples
on:
  release:
    types: [published]        # a release of the examples repo itself
  repository_dispatch:
    types: [lattice-released] # sent by the product repo's release workflow
  schedule:
    - cron: "0 6 * * 1"       # weekly, Monday 06:00 UTC
  workflow_dispatch:
jobs:
  run-examples:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        example: [go-postgres-basic, docker-compose-postgres, github-actions-migration-check, python-django-migrations, node-express-postgres, go-mysql-basic]
    steps:
      - uses: actions/checkout@v7.0.1
      - run: make -C ${{ matrix.example }} check
        env:
          LATTICE_REF: ${{ vars.LATTICE_REF }}
```

Each example runs in a fresh runner, so it is a clean environment. Not verified: the exact inputs of `setup-go`, `setup-python` and `setup-node` (their README pages were not opened); read them before writing the real workflow. The product repo must send the `lattice-released` dispatch event; that wiring is a task for the engineer who owns releases.

## 7. Maintenance policy

- Owner role per example: `go-postgres-basic`, `go-mysql-basic`, `docker-compose-postgres`: backend engineer on the CLI team. `github-actions-migration-check`: platform or CI engineer. `python-django-migrations`, `node-express-postgres`: developer relations engineer. The root CI and index: developer relations engineer.
- A failing example CI run blocks the release note for that Lattice version until it is fixed or the example is marked "broken" in the index with an issue link.
- Deletion rule: an example whose CI fails for 2 weeks in a row and has no named owner is deleted from the repo and its docs links are removed.
- Version bumps: dependency pins are updated in one monthly pull request; each pin has its source page in the example README.
- Max examples: 6 today. Add a 7th only with a named owner.

## 8. Build order (effort in hours, estimates)

| Order | Example | Hours (estimate) | Note |
|---|---|---|---|
| 0 | root template, licence, CI, topics | 6 | needed by all |
| 1 | `docker-compose-postgres` | 2 | ships in a day: pin images, add README and test; the existing example already works |
| 2 | `go-postgres-basic` | 3 | fix existing `go-basic` |
| 3 | `github-actions-migration-check` | 6 | top demand (9 asks) |
| 4 | `python-django-migrations` | 8 | 4 issues, new build |
| 5 | `node-express-postgres` | 6 | 3 issues, rewrite |
| 6 | `go-mysql-basic` | 4 | only after the MySQL lock estimator tests pass; not verified |
| After 1.0 | `shadow-run-postgres` | 6 | blocked until release |

Total today: 35 hours (estimate), about one engineer for one week.

## 9. Sources and not-run labels

Opened: https://pypi.org/pypi/Django/json , https://pypi.org/pypi/psycopg/json , https://registry.npmjs.org/express/latest , https://registry.npmjs.org/pg/latest , https://go.dev/dl/?mode=json , https://hub.docker.com/v2/repositories/library/postgres/tags/?page_size=25&name=17 , https://hub.docker.com/v2/repositories/library/mysql/tags/?page_size=30&name=8.4 , https://nodejs.org/dist/index.json , https://github.com/actions/checkout/releases/tag/v7.0.1 , https://github.com/actions/setup-go/releases/tag/v7.1.0 , https://github.com/actions/setup-python/releases/tag/v7.1.0 , https://github.com/actions/setup-node/releases/tag/v7.2.0 , https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows , https://docs.djangoproject.com/en/stable/ref/models/options/

Not run: all examples, all CI. Not verified: Lattice output text, the git tag for 0.9.4, `plan` exit code on high risk, MySQL 8.4 support, `envsubst` on the runner, exact inputs of the setup actions.

## 10. Index README draft

```markdown
# Lattice examples

Runnable examples for [Lattice](https://github.com/lattice-sample/lattice). Each one solves one task, pins every dependency and runs with a single command. CI runs all of them on every Lattice release and every Monday.

| Example | Stack | What it shows | Docs |
|---|---|---|---|
| [go-postgres-basic](go-postgres-basic) | Go, PostgreSQL | init, new, plan, apply | https://lattice-sample.example/docs |
| [docker-compose-postgres](docker-compose-postgres) | Docker Compose | a ready shadow database | https://lattice-sample.example/docs |
| [github-actions-migration-check](github-actions-migration-check) | GitHub Actions | plan on every pull request | https://lattice-sample.example/docs |
| [python-django-migrations](python-django-migrations) | Django | Lattice owns the schema, Django reads it | https://lattice-sample.example/docs |
| [node-express-postgres](node-express-postgres) | Express | a small API on a migrated schema | https://lattice-sample.example/docs |
| [go-mysql-basic](go-mysql-basic) | Go, MySQL | the same flow on MySQL | https://lattice-sample.example/docs |

Licence: Apache-2.0. If an example fails, open an issue; examples that fail for 2 weeks without an owner are removed.
```

- Repo description suggestion: "Runnable, version-pinned examples for Lattice database migrations: Go, Django, Express, GitHub Actions, Docker Compose, PostgreSQL and MySQL."
- Topics suggestion: `database-migrations`, `postgresql`, `mysql`, `golang`, `github-actions`, `docker-compose`, `django`, `express`, `examples`, `lattice`.
