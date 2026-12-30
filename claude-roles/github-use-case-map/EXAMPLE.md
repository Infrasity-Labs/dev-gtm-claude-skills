# Example run: Use-Case Map

A recorded run of `/github-use-case-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We maintain a Go database migration tool and have no view of which developer use cases our repos and docs cover. Map the use cases to our assets and tell me which example repos to build first.

## The result

# Use-case map: golang-migrate/migrate (run date 2026-12-29)

Real public project used as the subject because the fictional Lattice repo cannot be opened. Every URL cited was opened this run (see Sources). Rule I applied: a use case whose evidence is only "hypothesis" is capped at demand 3. Doc freshness (last-modified dates) could not be fetched because the GitHub API rate-limited me, so assets are marked "working (freshness not verified)" and none is called stale.

Scoring: demand 1-5 from evidence (thumbs up, comments, repeated issues); effort 1-5 to build a proof repo (1 = under a day). Counts below are totals returned by the cited search queries; thumbs are "+1 reactions" on the issue.

## Use-case table
| # | Use case | Persona | Evidence | Asset | Status | Demand | Effort |
|---|---|---|---|---|---|---|---|
| 1 | When I pick a migration tool, I want to install the CLI and apply a first migration in under 10 minutes, so I can judge it fast. (getting started) | Go backend developer | hypothesis | GETTING_STARTED.md, README "Basic usage" | working (freshness not verified) | 3 | 1 |
| 2 | When a migration fails half way, I want to clear the "dirty" state safely, so I can continue deploying. (getting started) | Backend developer on call | hypothesis | GETTING_STARTED.md "Forcing your database version", FAQ.md has a dirty-database entry | working (freshness not verified) | 3 | 2 |
| 3 | When I use Go 1.24 tool directives, I want to pin and run migrate as a project tool, so I can avoid a global install. (framework integration) | Go developer / platform lead | https://github.com/golang-migrate/migrate/issues/1232 (open, 28 thumbs, 9 comments; only the title "Using migrate with Go 1.24 \"go tool\" command" was read, the body was not, so the exact ask is inferred) | none | missing | 5 | 1 |
| 4 | When I ship one binary, I want to embed migrations with io/fs, so I can deploy without a migrations folder. (framework integration) | Go developer shipping a single binary | https://github.com/golang-migrate/migrate/issues/471 (closed, 16 thumbs, 17 comments); search "embed" in titles returned 2 issues | `source/iofs` listed in README; no runnable example seen | missing (example) | 4 | 1 |
| 5 | When I use GORM or sqlc, I want to combine them with versioned SQL migrations, so I can avoid autoMigrate drift. (framework integration) | Go developer with an ORM | https://github.com/golang-migrate/migrate/issues/322 (closed, 1 thumb); 6 issues mention "gorm" | none | missing | 2 | 2 |
| 6 | When my app already has a database/sql pool, I want to hand it to migrate, so I can avoid a second connection string. (framework integration) | Go developer | hypothesis | README snippet "Want to use an existing database client?" | working (freshness not verified) | 3 | 1 |
| 7 | When I deploy to staging, UAT and prod from a pipeline, I want a standard CI/CD flow for migrations, so I can run up automatically and roll back sanely. (CI and automation) | DevOps / platform engineer | https://github.com/golang-migrate/migrate/issues/879 (open since Feb 2023, 0 thumbs, 2 comments); 5 open issues matched "how do I" | none | missing | 3 | 2 |
| 8 | When I open a PR with a migration, I want CI to test up, down, up on a throwaway database, so I can catch broken down scripts. (CI and automation) | Backend developer | GETTING_STARTED.md points to dktest and ory/dockertest; 0 issues matched testcontainers or dockertest | pointer only (two external tools) | missing (no example) | 2 | 2 |
| 9 | When I deploy on containers, I want to run the official image as a pre-deploy job, so I can migrate before the app starts. (CI and automation) | DevOps / platform engineer | https://github.com/golang-migrate/migrate/issues/1381 (open, Docker image v4.19.1 vulnerabilities, 9 thumbs, 12 comments) | README "Docker usage" snippet | working (freshness not verified); image trust issue open | 4 | 2 |
| 10 | When I outgrow plain SQL files, I want to adopt Atlas or goose while keeping my history, so I can add linting or planning. (migration from a competitor) | Tech lead | https://github.com/ariga/atlas/issues/3571 (open, 1 thumb); Atlas issue search for "golang-migrate" returned 23 results, goose search returned 8 | README links third-party migradaptor, "not affiliated" | working (third party, freshness not verified) | 3 | 3 |
| 11 | When I run several app instances at once, I want migrations to be lock-safe, so I can avoid corrupt or doubled runs. (production hardening) | Platform engineer | https://github.com/golang-migrate/migrate/issues/1001 (open, 10 thumbs); 19 issues had "lock" in the title | one IMPORTANT warning in GETTING_STARTED.md | missing (no proof repo) | 4 | 3 |
| 12 | When a release breaks, I want to roll back to a known version, so I can recover without losing data. (production hardening) | Backend developer | https://github.com/golang-migrate/migrate/issues/449 (open, 10 comments, 0 thumbs); issue 879 maintainer reply says down applies all scripts | none (behaviour explained only in an issue comment) | missing | 3 | 1 |

## 2x2 (demand against effort)
High demand = 4 or 5. Low effort = 1 or 2.

```
                  LOW EFFORT (1-2)                 HIGH EFFORT (3-5)
HIGH DEMAND   BUILD NOW: #3 go tool (5,1)          PLAN: #11 lock-safe multi-instance (4,3)
(4-5)                    #4 embed io/fs (4,1)
                         #9 container job (4,2)

LOW DEMAND    QUICK FILL: #1 (3,1) #2 (3,2)        SKIP: #10 competitor migration (3,3)
(1-3)                     #5 (2,2) #6 (3,1)
                          #7 (3,2) #8 (2,2)
                          #12 (3,1)
```

## Top 5 gaps (highest demand, no working asset), with proposed repo names
Ranking: demand descending, ties by lower effort. #9 has a working snippet so it is not a gap; its fix is the image issue.
1. #3 Go tool directive: `example-go-tool` (demand 5, effort 1)
2. #4 Embedded io/fs migrations: `example-embed-iofs` (4, 1)
3. #11 Lock-safe multi-instance runs: `example-multi-instance-locking` (4, 3)
4. #12 Roll back to a version: `example-rollback-to-version` (3, 1)
5. #7 CI/CD pipeline for staging, UAT, prod: `example-cicd-github-actions` (3, 2)
The `example-` prefix is my proposal; the org has no example repos today (org page lists only `migrate` and `docker-postgres-8`), so there is no convention to follow.

## Hypotheses to validate
- Rows 1, 2 and 6 rest on reading the docs only; check docs page views or support questions before investing.
- Demand uses thumbs up as a proxy; thumbs on #879 and #449 are 0, so their real demand may be higher or lower than scored. Ask users.
- I did not read the GitHub Discussions tab; use cases may exist there.
- Competitor rows reflect issues that mention golang-migrate, not a survey of migrating users.

## Sources
- https://github.com/golang-migrate/migrate (README)
- https://github.com/golang-migrate (org page)
- https://github.com/golang-migrate/migrate/blob/master/GETTING_STARTED.md
- https://github.com/golang-migrate/migrate/issues/879
- https://github.com/pressly/goose (competitor repo page)
- https://github.com/ariga/atlas (competitor repo page)
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+is:open+%22how+do+I%22
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+%22embed%22+in:title
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+%22docker%22+in:title
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+%22lock%22+in:title
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+%22gorm%22
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+%22rollback%22+in:title
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+%22sqlc%22 (returned issue 1232)
- https://api.github.com/search/issues?q=repo:ariga/atlas+is:issue+%22golang-migrate%22
- https://api.github.com/search/issues?q=repo:pressly/goose+is:issue+%22golang-migrate%22
- Queries not completed because of API rate limits: doc last-modified dates, issue #1232 body.
