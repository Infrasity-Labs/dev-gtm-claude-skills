# Example run: Use-Case Guides

A recorded run of `/docs-use-case-guides` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our docs only describe features. What guides should we have, and write the top one.

## The result

# Use-case guides: Lattice (guides/use-case-guides-2026-12-29.md)

Based on sample data (FICTIONAL). Lattice commands and outputs are NOT VERIFIED (the product does not exist). The GitHub Actions syntax was checked against https://docs.github.com/en/actions/tutorials/use-containerized-services/create-postgresql-service-containers and the workflow file was parsed as YAML (it parsed). Alternative tools: https://atlasgo.io/getting-started.

## Evidence table: candidate jobs
| # | Job (verb + object + condition) | Evidence | Rank |
|---|---|---|---|
| 1 | Run a Lattice plan and shadow run on every pull request in GitHub Actions | ticket 2 "How do I run this in GitHub Actions? Could not find a page."; search "github actions" 77 searches, 77 zero results; search "ci" 64 searches, 10 clicks; /docs/ci/github-actions has 0 views (page does not exist) | 1 (141 searches) |
| 2 | Check that MySQL 8.0 works with shadow runs, including on RDS | ticket 3; search "mysql 8 support" 97 searches, 12 clicks | 2 |
| 3 | Run Lattice from the Docker image | ticket 8; search "docker image" 73 searches, zero results | 3 |
| 4 | Move an existing Flyway history to Lattice | ticket 6; searches "baseline existing database" 45 and "flyway migrate" 39 | 4 (covered by the migration guide) |
| 5 | Export the audit log for SOC 2 | ticket 9; search "audit log export" 47 searches, zero results | 5 |

Top pick by evidence: job 1. Job 2 cannot be written from the sources (RDS behaviour unknown). Only job 1 is written below.

---

# Guide: Run a plan and shadow run on every pull request in GitHub Actions

## Goal, start and proof
- **Goal:** every pull request that touches `migrations/` gets an automatic Lattice plan and shadow run, so a risky or broken migration fails the check before merge.
- **Reader:** a backend engineer using PostgreSQL, GitHub and a repo that already has `lattice.yaml` and a `migrations/` folder (see the quickstart).
- **Starting state:** the repo builds locally with `lattice plan`. No workflow file exists.
- **Final state and proof:** a pull request shows a green "lattice-plan" check, and a second pull request with a broken migration shows a red one.

## Decision points
- Where the database comes from: a throwaway PostgreSQL service container (recommended default). The workflow never connects to production.
- How Lattice is run: the Docker image `ghcr.io/lattice-sample/lattice` (commit #515). Pin a tag you have tested; the tag list is not in the sources.

## Steps
**1. Check your project files.**
```bash
ls lattice.yaml migrations
```
Checkpoint: both exist. If `lattice.yaml` is missing, run the quickstart first.

**2. Create `.github/workflows/lattice-plan.yml`.**
```yaml
name: lattice-plan
on:
  pull_request:
    paths:
      - "migrations/**"
      - "lattice.yaml"

jobs:
  plan:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432
    steps:
      - name: Check out repository code
        uses: actions/checkout@v6
      - name: Plan and shadow run
        run: |
          lattice() { docker run --rm --network host -v "$PWD":/work -w /work -e DATABASE_URL="postgres://postgres:postgres@localhost:5432/postgres" ghcr.io/lattice-sample/lattice "$@"; }
          lattice plan
          lattice shadow run
```
Checkpoint: `git status` shows the new file. (The Postgres service block follows GitHub's documented runner-job pattern. The `DATABASE_URL` name, the image entrypoint, and the `plan` and `shadow run` commands are NOT VERIFIED. The password `postgres` is the throwaway value from GitHub's example.)

**3. Open a pull request.**
```bash
git checkout -b add-lattice-plan && git add .github/workflows/lattice-plan.yml && git commit -m "Add lattice plan check" && git push -u origin add-lattice-plan
```
Checkpoint: the pull request shows a check named "lattice-plan" that starts running. Open a pull request in the GitHub UI after the push.

**4. Read the result.**
Checkpoint: the "Plan and shadow run" step log shows your migrations planned. Expected output text: not verified; the check should end green for a valid migration.

**5. Prove it fails on a bad migration.**
```bash
git checkout -b break-it && echo "THIS IS NOT SQL;" > migrations/999_broken.sql && git add migrations && git commit -m "Broken migration" && git push -u origin break-it
```
Checkpoint: the check on this second pull request turns red (assumes Lattice exits non-zero on bad SQL: not verified).

## Undo
Close the pull request and delete the branch, or remove the workflow with `git revert <COMMIT_SHA>` for the commit that added it. Nothing touches your production database.

## Troubleshooting (three most likely)
1. `no such flag --driver` or a different flag error: the image tag is older than the flags in your docs (ticket 1, commit #491). Pin an image tag that matches your `lattice.yaml`.
2. Connection refused: the Postgres service was not ready or the port is not mapped. Keep the `options` health check and `ports` block from step 2.
3. Timed out: the shadow run exceeded the timeout. Ticket 4 reports a 30s default in older releases; since 1.0.0-rc1 the default is 5 minutes, configurable as `apply.timeout` (commit #509; whether it also bounds a shadow run is not verified).

## When this is not the right approach
- You want CI to apply to production: this guide never applies. Approvals in Lattice Cloud (`/docs/cloud/approvals`) are the likely route; not covered, not verified.
- You are not on GitHub: the workflow file does not translate directly.
- You want a prebuilt action: no Lattice action is documented. For comparison, Atlas documents one, `ariga/setup-atlas@v0`, on its getting-started page (opened).

## Self review
Could the reader finish without leaving the page? Almost. Dependencies:
- Quickstart (exists) for `lattice.yaml`; image tags and version pinning (page to create); how Lattice reads its connection string (to confirm, `/docs/reference/config`); applying in CI with approvals (to create).

## Linked pages to create
`/docs/ci/github-actions` (this guide), `/docs/install#docker`, a connection string reference section, an "apply in CI" guide.
