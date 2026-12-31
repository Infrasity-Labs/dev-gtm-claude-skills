# Example run: Snippet Tests

A recorded run of `/github-snippet-tests` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Do our docs snippets still work? Set up snippet CI for the Lattice docs.

## The result

# Snippet tests, Lattice docs (code-samples/snippet-tests-2026-12-29.md)

Scope: sample files `sample-snippets.md` and `sample-readme.md`. Everything about Lattice is based on sample data (FICTIONAL product). Latest released version: not verified (the repo https://github.com/lattice-sample/lattice returned HTTP 404 via curl, as did https://github.com/lattice-sample/setup-lattice). Snippets pin v0.8.0; sample changelog covers v0.9.3 to v1.0.0-rc1 (based on sample data).

## Inventory
Found with `grep -n '```'` (rg not installed on the test machine).

| # | File | Lines | Language | Purpose | Pinned version |
|---|------|-------|----------|---------|----------------|
| 1 | sample-snippets.md | 7-10 | bash | quickstart install + init + new + run | v0.8.0 |
| 2 | sample-snippets.md | 15-23 | go | embed client in tests | none (imports pkg/client) |
| 3 | sample-snippets.md | 28-29 | yaml | config | none |
| 4 | sample-snippets.md | 34-35 | yaml | GitHub Actions step | setup-lattice@v1 |
| 5 | sample-readme.md | 12 | (no language tag) | `go install ...@latest` | @latest |

Total: 5 fenced blocks.

## Classification
1: runnable with setup (needs network + Go + a Postgres at localhost:5432). 2: runnable with setup (needs the module). 3: runnable as is (parse only). 4: runnable with setup (needs a GitHub runner; only YAML parse tested locally). 5: runnable with setup. No snippet needs secrets. Lines 2-4 of snippet 1 need a lattice binary to execute.

## Harness (`snippets-test/`)
- `extract.sh`: cuts each block by line range into `snippets-test/cases/sN.<ext>`.
- `test_shell.sh`: `bash -n` on every .sh case, then `go install` line run for real.
- `test_go.sh`: `gofmt -e` then `go build` in a temp module (GOPROXY set normally in CI).
- `test_yaml.py`: `yaml.safe_load` on each YAML case (yamllint was not installed, schema check not run).
- Docker/Postgres execution of `lattice init/new/run`: not run, no binary could be installed.

## Results per snippet (actually executed 2026-12-29)
| # | Check | Result | Error text |
|---|-------|--------|-----------|
| 1 | `bash -n` | PASS | none |
| 1 | `go install github.com/lattice-sample/lattice@v0.8.0` | FAIL | `invalid version: git ls-remote ... fatal: repository 'https://github.com/lattice-sample/lattice/' not found` |
| 1 | lattice init/new/run | NOT RUN | `which lattice` found nothing (install failed above) |
| 2 | `gofmt -e` | PASS | none |
| 2 | `go build` against real module | FAIL | `cannot find module providing package github.com/lattice-sample/lattice/pkg/client ... Repository not found` |
| 2 | `go build` against a local stub of pkg/client (signature guessed from snippet only, labelled stub) | FAIL | `./main.go:8:5: undefined: fmt` |
| 3 | yaml.safe_load | PASS | parsed to `{db_url: ..., migrations_dir: ./migrations}` |
| 4 | yaml.safe_load | PASS (syntax only) | parsed to a list of 2 steps; the action `lattice-sample/setup-lattice` returned 404 so existence is NOT verified |
| 5 | `go install ...@latest` | FAIL | same repository-not-found error as snippet 1 |

## Proposed fixes
| # | Cause | One-line fix | Source |
|---|-------|--------------|--------|
| 2 | Missing `import "fmt"` and the `Plan` error is discarded | Add `"fmt"` to the import block (`import ("fmt"; "github.com/.../client")`) and check `err` | compiler error above |
| 1, 5 | Module path/tag not resolvable (repo returns 404 in this sample run; fictional). Likely cause in real use: pin points at a tag or path that does not exist | Change `@v0.8.0` to a tag that exists on the releases page (sample target: v1.0.0-rc1, based on sample data; existence not verified), and make README use the same pin instead of `@latest` | https://github.com/lattice-sample/lattice returned 404 |
| 3 | Changelog says `db_url` renamed to `database.url` in 1.0.0-rc1 | Change to `database:\n  url: postgres://localhost:5432/app` when bumping to 1.0 | sample-release-diff.md (based on sample data) |
| 1 | `lattice run` deprecated in favour of `lattice apply` | Replace `lattice run` with `lattice apply` for 1.0 | sample-release-diff.md (based on sample data) |

## CI workflow (`.github/workflows/snippets.yml`)
```yaml
name: snippets
on:
  pull_request:
  schedule:
    - cron: "0 6 * * 1"
jobs:
  snippets:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: write
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: ci-only
        ports: ["5432:5432"]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-go@v7
        with:
          go-version: "1.22"
      - run: pip install pyyaml
      - id: run
        run: bash snippets-test/run_all.sh
      - if: failure() && github.event_name == 'schedule'
        uses: actions/github-script@v9
        with:
          script: |
            await github.rest.issues.create({
              owner: context.repo.owner, repo: context.repo.repo,
              title: "Docs snippet tests failed",
              body: `Run: ${context.serverUrl}/${context.repo.owner}/${context.repo.repo}/actions/runs/${context.runId}`
            });
```
Action versions come from the latest-release pages: https://github.com/actions/checkout/releases/tag/v7.0.1, https://github.com/actions/setup-go/releases/tag/v7.1.0 (both opened), https://github.com/actions/github-script/releases/tag/v9.0.0 (final URL of the /releases/latest redirect via curl; notes not read). The postgres:16 image tag was not verified.

## Coverage
Tested (at least one check executed): 5 of 5 snippets. Fully passing: 1 of 5 (snippet 3). Not executed: lattice init/new/run, plan, and the GitHub Action (no binary, no runner). Untested parts are named in the table above.
