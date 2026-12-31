# Example run: Repo Audit

A recorded run of `/github-repo-audit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are a small database migration project and I keep hearing that our GitHub org is a mess. Which of our repos actually matter and where should I spend effort first? Audit our GitHub org.

## The result

# Repo audit: github.com/golang-migrate (run date 2026-12-29)

Subject: a real public org, chosen because the fictional Lattice repo cannot be opened. All values below were read from the pages listed under Sources. Goal assumed (none given): signups from developers, read here as new users reaching a first successful migration.

## Summary
The org has two repos and only one is alive: `migrate` (19,189 stars, last commit 2026-12-20) carries all the adoption value. `docker-postgres-8` is an archived fork with 0 stars and a README copied from its upstream, so it is dead weight that should stay archived with a pointer. The first fix is on `migrate` itself: its README first screen has no install command and no demo, and its newest tagged release (v4.20.0) shipped with no assets.

## Audit table
| Field | migrate | docker-postgres-8 |
|---|---|---|
| Purpose | "Database migrations. CLI and Golang library." | "Fork of docker-library/postgres to create postgres 8 docker images" |
| Last commit | 2026-12-20 (API commits list); last push 2026-12-21 | pushed 2024-09-05 (archived 2024-09-06 per banner) |
| Last release | v4.20.1, 2026-09-09 (15 assets). v4.20.0 published 2026-09-09 with 0 assets | none (Releases section empty) |
| Open issues | 320 (org page) | 0 |
| Open PRs | 207 (org page) | 0 |
| Stars | 19,189 | 0 |
| Forks | 1,652 | 1 on repo page and API; the org page shows 1,207 / 1.2k, a mismatch I could not explain (not verified) |
| License | LICENSE file present; GitHub shows "Other" (no SPDX detected) | MIT |
| README first screen (1-5) | 3 | 1 |
| Topics set | yes (19: mysql, go, golang, postgres, sql, database, cassandra, mongodb, neo4j, migrations ... ) | no |
| Insights traffic / clones | not provided (needs push access) | not provided |

## Classification and scores with evidence
Scale 1 to 5 on: Findable (F), Value in under 10 minutes (V), Points to next step (N).

| Repo | Class | F | V | N | Evidence |
|---|---|---|---|---|---|
| migrate | Core | 4 | 3 | 4 | F: 19 topics, pkg.go.dev and Docker Hub badges, README links awesome-go. V: README shows one basic `migrate -source ... up 2` line, but install lives in `cmd/migrate/README.md`; GETTING_STARTED.md is solid but needs a separate click. N: README "Getting started" and "Tutorials" links lead on, only Postgres and CockroachDB tutorials. |
| docker-postgres-8 | Dead weight | not scored | not scored | not scored | Archived read-only, README is the upstream docker-library/postgres README with no sentence on why this fork exists, 0 stars, no topics. |

## Ranked priority list
Fix priority = (6 minus lowest score) times weight (Core 3, Gateway 2, Support 1).

1. migrate: lowest score 3, so (6 - 3) x 3 = 9.
2. docker-postgres-8: not ranked (dead weight, no score).

There are no Gateway or Support repos. The org has no examples repo, which is itself a finding: examples live as folders inside `migrate` (for example `database/cockroachdb/examples`).

## Top 3 fixes (only 1 live repo, so all three are for `migrate`)
1. Put an install command and a three-command quickstart (create, up, status) above the Databases list in the README. Effort: 3 to 4 hours. Metric: time to first successful run in a 3-person test (baseline not provided; measure first) and README-to-GETTING_STARTED click ratio if Insights access is given.
2. Write the CI/CD deployment guide that open issue #879 (opened Feb 6, 2023, "No proper documentation regarding managing deployments via CICD", 2 comments, still open) asks for, with a GitHub Actions example. Effort: 1 to 2 days. Metric: new issues matching "how do I" per month (5 open issues matched that phrase when I searched; no monthly baseline, not provided).
3. Rebuild and republish the Docker image to answer open issue #1381 ("Security Issue: Docker image v4.19.1 has 2 CRITICAL and 6 HIGH vulnerabilities", 9 thumbs up, 12 comments) and attach assets to the next release so there is no empty release like v4.20.0. Effort: 1 day. Metric: issue #1381 closed and scanner result on the new tag.

## Archive or merge candidates
- docker-postgres-8: already archived. Recommendation: keep archived. Its README does not point to `migrate` or explain the fork (README opened). Add a one-line pointer or leave as is; do not delete. Whether it is still used by migrate's tests is not verified.

## Not verified
- Insights traffic, clone counts and referrers (hidden without push access).
- Why the fork count of docker-postgres-8 differs between pages (1 vs 1.2k).
- The license type (GitHub reports "Other"); I did not read the LICENSE file text.
- Search ranking for "database migration go": I did not run live search-engine checks.
- Private repos or repos outside this org (for example docs sites) were not looked for.

## Sources (opened)
- https://github.com/golang-migrate
- https://github.com/orgs/golang-migrate/repositories
- https://github.com/golang-migrate/migrate (README, file list)
- https://github.com/golang-migrate/docker-postgres-8
- https://github.com/golang-migrate/migrate/blob/master/GETTING_STARTED.md
- https://github.com/golang-migrate/migrate/issues/879
- https://api.github.com/repos/golang-migrate/migrate
- https://api.github.com/repos/golang-migrate/migrate/releases
- https://api.github.com/repos/golang-migrate/migrate/commits?per_page=1
- https://api.github.com/repos/golang-migrate/docker-postgres-8
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+is:open+%22how+do+I%22
- https://api.github.com/search/issues?q=repo:golang-migrate/migrate+is:issue+%22docker%22+in:title (source of issue #1381)
