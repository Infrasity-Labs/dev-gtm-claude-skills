# Example run: Starter Kits

A recorded run of `/github-starter-kits` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build a starter kit for Lattice so a Go developer with Postgres gets a working project in one command. We have 1.0 coming in six weeks.

## The result

# Starter kits summary: starter-go-postgres (sample run, 2026-12-29)

Kit files are in `example-repos/starter-go-postgres/` next to this file (13 files, limit 15). Product facts are "based on sample data" because Lattice is fictional.

## Research
Versions and docs (opened):
- Go: https://go.dev/doc/devel/release lists go1.27.x as the current major with go1.27.5 released 2026-12-08, and the policy that each major is supported until two newer majors ship. Pinned `go 1.27.1` in go.mod and CI because that is the toolchain present on the test machine (`go version go1.27.1 darwin/arm64`), so the gofmt check below ran on the pinned version. Newer patch 1.27.5 exists; Dependabot will propose it.
- PostgreSQL image: https://hub.docker.com/_/postgres shows tag `18.7` (updated 2026-12-26). Pinned `postgres:18.7` in compose and CI.
- Actions: https://github.com/actions/checkout/releases/latest resolved to v7.0.1 and https://github.com/actions/setup-go/releases/latest resolved to v7.1.0. Both pinned.
- Dependabot keys (version, updates, package-ecosystem, directory, schedule.interval; gomod, github-actions and Docker Compose ecosystems): https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference
- Template repository setting: https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository
- Scheduled workflows (POSIX cron, 5 minute minimum, disabled after 60 days of no repo activity in public repos): https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
- Lattice docs: https://lattice-sample.example/docs not verified (fictional). Version v0.8.0 and the client API are from sample snippets, based on sample data.

Two existing starters (repo pages opened):
| Starter | Stars | Last commit seen | Structure | What it lacks |
|---|---|---|---|---|
| https://github.com/justyn-clark/go-chi-postgres-starter | 9 | pushed 2026-03-30 (API) | over 60 files (counting the README file listing): Chi, pgx, JWT, Swagger, Prometheus, queue code, 12 docs files | Too large to read in one sitting; its own README says Docker/CI use Postgres 16 while local docs say 18, and queue code is not wired in. No migration-safety step. |
| https://github.com/codigoai-dev/starter-project-react-go-postgres | 1 | pushed 2026-12-23 (API) | React + Go + Postgres, core/features/app modules, npm scripts, "Public template" badge | No CI workflow visible in the root listing (no .github folder), requires Node 24+ as well as Go 1.25+, no migration safety or lock-risk check. |

Gap for Lattice: no small Go+Postgres starter shows a safe migration plan. Stars and dates are from the pages and the GitHub API on 2026-12-29.

## Scope
One command path (`make run`), one working feature (plan a migration and print lock risk), one test, CI with a monthly schedule, nothing else. 13 files.

## File tree
```
starter-go-postgres/
  .env.example  .gitignore  LICENSE (Apache-2.0 full text from apache.org)
  Makefile  README.md  docker-compose.yml  lattice.yaml
  go.mod  main.go  main_test.go
  migrations/001_users.sql
  .github/dependabot.yml  .github/workflows/ci.yml
```
README (5-command quickstart, expected-shape block labelled NOT executed, adapt steps, diagram description, docs link, topics) is in the kit.

## Commands to verify
```
git clone <your copy> && cd starter-go-postgres
cp .env.example .env
make up      # docker compose up -d --wait db
make run     # go run . (needs go get of the Lattice module, not possible here)
make test
```

## Topics and description for GitHub
Description: "Go + PostgreSQL starter that plans a migration safely with Lattice. Use this template." Topics: lattice, database-migrations, golang, postgresql, starter-template. Set the repo as a template (Settings, Template repository).

## Maintenance plan
Dependabot weekly for gomod, github-actions, docker-compose. CI cron `0 6 1 * *` monthly. Owner: platform-docs team (sample). Because scheduled workflows are disabled after 60 days of no activity, the owner merges Dependabot PRs at least every 8 weeks.

## Executed versus not executed
Executed (real output):
- `gofmt -l .` in the kit: no output, exit 0 (formatting clean).
- YAML parse (python yaml.safe_load) of docker-compose.yml, lattice.yaml, ci.yml, dependabot.yml: all ok.
- `docker compose config -q`: exit 0.
- `go vet ./...`: FAILED as expected: `missing go.sum entry for module providing package github.com/lattice-sample/lattice/pkg/client`. The module does not exist, so no go.sum can be produced.
Not executed: `make up` (Docker daemon not started), `make run`, `make test`, the CI workflow itself (no GitHub repo). The expected-shape block in the README is not observed output.
