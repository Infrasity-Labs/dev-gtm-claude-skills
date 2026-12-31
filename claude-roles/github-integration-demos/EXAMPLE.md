# Example run: Integration Demos

A recorded run of `/github-integration-demos` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build an integration demo of Lattice with a tool Go developers already use, something people search for. No partner contact yet. Shortlist: Testcontainers, GitHub Actions, Neon.

## The result

# Integration demos summary (sample run, 2026-12-29)

Demo repo: `example-repos/integration-testcontainers/`. Lattice is fictional ("based on sample data"). No partner contact exists, so there are no partner claims.

## Candidate ranking with evidence
Signals seen on 2026-12-29 (the numbers are weak; they only rank the shortlist):
| Candidate | Query suggestions seen | GitHub repo search count | ICP fit | Rank |
|---|---|---|---|---|
| Testcontainers (Go) | https://suggestqueries.google.com/complete/search?client=firefox&q=testcontainers+go+postgres returned 7 suggestions (e.g. "testcontainers-go postgres", "testcontainers go postgres example") | https://api.github.com/search/repositories?q=testcontainers+postgres+migration returned total_count 12 | High: Go backend teams test migrations against real Postgres | 1 |
| GitHub Actions | suggestion queries for "github actions postgres migration" returned none | https://api.github.com/search/repositories?q=github+actions+postgres+migration+check returned 6 | High, but Lattice already ships a setup action (sample snippet 4) and issue #421 asks for exactly that, so it is a use-case repo, not a partner demo | 2 |
| Neon branching | none | https://api.github.com/search/repositories?q=neon+branch+migration returned 4 | Medium: not tied to Go, no demand seen | 3 |

Caveat: GitHub search counts are repo-name/description matches, not search volume; later API calls hit the unauthenticated rate limit so the counts were not rechecked.

## Partner pages (top candidate: Testcontainers for Go)
- Official docs: https://golang.testcontainers.org/modules/postgres/ (opened). Postgres module since v0.20.0; `postgres.Run(ctx, "postgres:16-alpine", ...)`, `ConnectionString`, `BasicWaitStrategies()`; `RunContainer` is deprecated, so the demo uses `Run`.
- SDK repo: https://github.com/testcontainers/testcontainers-go. `go get` resolved to v0.45.0 (go.mod seen at raw.githubusercontent.com declares go 1.26.0).
- Licence: https://raw.githubusercontent.com/testcontainers/testcontainers-go/main/LICENSE is the MIT License (opened). Other repos in the org differ (testcontainers-nocode shows Apache terms per a search result), so check each repo, not the org.
- Brand rules: I tried https://testcontainers.com/brand/ and https://testcontainers.com/trademark-guidelines/ (both HTTP 404) and read https://raw.githubusercontent.com/testcontainers/testcontainers-site/main/README.md, which only covers adding language logos to their own site. A hosted search summary mentioned brand assets on Brandfetch and a withdrawn UK trademark application; I did not rely on it. Result: no official third-party brand guideline found, not verified. Rule adopted: use the name only to describe the library, no logo, state "not affiliated".

## Demo spec
User story: a Go engineer wants to check a migration's lock risk in a test without managing a database. Data flow: (1) test starts postgres:18.7 via Testcontainers; (2) `ConnectionString` returns the URL; (3) Lattice client plans `migrations/001_users.sql`; (4) test logs `plan.LockRisk`; (5) container is cleaned up with `testcontainers.CleanupContainer`. Minimum versions: Go 1.27.1, testcontainers-go v0.45.0, Postgres 18.7 (https://hub.docker.com/_/postgres), Lattice v0.8.0 (sample). Out of scope: MySQL, applying migrations, partner promotion.

## Repo
Files: README.md (affiliation text), container_test.go, lattice_test.go (build tag `lattice`), migrations/001_users.sql, .env.example (no keys needed), go.mod/go.sum, .github/workflows/ci.yml. The README says: independent demo, not affiliated, no endorsement, no logos, MIT licence link for the partner library.

## Verification record
Executed:
- `gofmt -l .` clean; `go vet ./...` passes (the Testcontainers v0.45.0 API calls compile as written).
- `go test -v ./...`: `--- FAIL: TestContainerAcceptsConnections ... Cannot connect to the Docker daemon at unix:///var/run/docker.sock. Is the docker daemon running?` The Docker daemon was off on the test machine, so the container test did not pass.
Not executed: the container test passing (needs Docker running: start Docker, run `go test ./...`), the Lattice test (`go test -tags lattice ./...`, needs the Lattice module, fictional), partner sandbox (none needed: no credentials, no API keys). Credentials needed: none.

## Outreach draft (not sent; no contact exists)
Subject: Community demo: migration planning inside Testcontainers tests
"Hi, I work on Lattice, an open-source migration tool (full disclosure: I am a maintainer). I published an independent demo that uses Testcontainers for Go with Postgres: <repo URL>. It is not affiliated with or endorsed by your project. If you are open to it, I would value a review for accuracy of how it uses the Postgres module; there is no ask to promote it. Happy to change or remove anything that misrepresents the library."
