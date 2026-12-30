# Example run: Awesome Lists

A recorded run of `/github-awesome-lists` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Get Lattice on awesome lists. We are a three-person team, I am a maintainer of the project. Build the plan and draft the PRs, but do not submit anything yet.

## The result

# Awesome lists plan for Lattice (discovery/awesome-lists-2026-12-29.md)

Sample run notes: Lattice is FICTIONAL (github.com/lattice-sample/lattice does not exist). Lattice facts are "based on sample data". Awesome lists, rules and activity are real and were opened on 2026-12-29. Nothing was submitted.

## Project facts used (based on sample data)
Go single binary; PostgreSQL and MySQL, SQLite beta; Apache-2.0; 1,900 stars; release v0.9.3 exists (issue 445). Not verified: date of first commit, tagged SemVer releases beyond v0.9.3, test coverage, CI, go.mod presence (README uses `go install github.com/lattice-sample/lattice@latest`, which implies a Go module, but this was not opened).

## Search log
- GitHub repository search "awesome database migrations": https://github.com/search?q=awesome+database+migrations&type=repositories . Results seen: ishandutta2007/Awesome-Database-Migration, ishandutta2007/Awesome-Database-Schema-Migration, DBAJamey/awesome-database-tools, yangtao309/awesome-migrations and others.
- Web search "awesome list github database migrations tools" surfaced mgramin/awesome-db-tools and agarcialeon/awesome-database.
- Language list via the awesome index https://github.com/sindresorhus/awesome (Programming Languages section lists https://github.com/avelino/awesome-go ).

## Shortlist with rule check
| List | Stars | Activity evidence | Fit section |
|---|---|---|---|
| https://github.com/avelino/awesome-go | 202,469 | latest commit 2026-12-28 (https://github.com/avelino/awesome-go/commits/HEAD.atom), 93 open PRs | "Database Schema Migration" (lists atlas, dbmate, goose, migrate and others) |
| https://github.com/mgramin/awesome-db-tools | 5,389 | latest commit 2026-10-03 (https://github.com/mgramin/awesome-db-tools/commits/HEAD.atom), 112 open PRs | "Schema" > "Changes" (lists Atlas, flyway, liquibase, gh-ost) |

### awesome-go rules (https://github.com/avelino/awesome-go/blob/main/CONTRIBUTING.md and .github/PULL_REQUEST_TEMPLATE.md)
| Rule | Lattice | Verdict |
|---|---|---|
| One item per PR | planned | ok |
| Correct category, alphabetical | would sit between `gormigrate` and `libschema` in Database Schema Migration | ok |
| Link text is the exact project name | `lattice` | ok |
| Description concise, non-promotional, ends with a period | drafted below | ok |
| At least 5 months of history since first commit | first commit date not verified | FAIL until confirmed |
| Open source licence | Apache-2.0 (sample) | ok |
| go.mod and at least one SemVer release (vX.Y.Z) | v0.9.3 exists (sample); go.mod not verified | needs check |
| README in English and pkg.go.dev doc comments | README is sample; doc comments not verified | needs check |
| Coverage 80 percent or more, with a coverage service link in the PR | no coverage data | FAIL until confirmed |
| Issues and PRs answered within about 2 weeks | issue export shows unlabelled issues from 2026-11 (sample); response times not in the data | not verified |
| PR body links: forge, pkg.go.dev, coverage | pkg.go.dev page and coverage link not available | blocked |

Decision: HOLD. Do not submit until history, coverage and pkg.go.dev page are verified. Recheck 2027-02-01.

### awesome-db-tools rules (https://github.com/mgramin/awesome-db-tools/blob/master/contributing.md)
| Rule | Lattice | Verdict |
|---|---|---|
| One tool per PR, correct category, alphabetical | would sit after `gh-ost` and before `liquibase` in Schema > Changes | ok |
| Entry shape `- [Name](url) - Description.` ending in a period, neutral, no words such as powerful or blazing-fast | drafted below | ok |
| Open source: about 6 months of history since first commit | not verified | FAIL until confirmed |
| A tagged release or demonstrable usage | v0.9.3 and 11 design partners (sample) | ok |
| Actively maintained (commits in last 12 months) | sample release diff lists merged PRs #498 to #512 between v0.9.3 and v1.0.0-rc1 (dates not given, so recency of commits not verified) | ok (sample) |
| Open source licence | Apache-2.0 | ok |
| Self-submission allowed if disclosed in the PR | yes, disclosure drafted | ok |
| Not freshly published to bootstrap traction | stars 1,900 and design partners suggest real use, but repo age unverified | needs check |
| Not already listed or previously removed | the list page was searched for Lattice: not found (the project is fictional); removed-project issues not checked for the name | needs check |

Decision: HOLD pending the age check; this list is the better first target (self-submission is explicitly allowed with disclosure).

## Rejected lists and reasons
| List | Reason | Evidence URL |
|---|---|---|
| https://github.com/sindresorhus/awesome | It indexes lists, not tools, and its description says pull requests are temporarily disabled | https://github.com/sindresorhus/awesome |
| https://github.com/agarcialeon/awesome-database | The README points to CONTRIBUTING.md and that file returns 404 (also in the README the Contributing section links to a different repo, awesome-unity); it is a fork of numetriclabz/awesome-db; no usable rules, so no compliant submission is possible | https://github.com/agarcialeon/awesome-database |
| https://github.com/ishandutta2007/Awesome-Database-Schema-Migration | 0 stars, no CONTRIBUTING file (404 on master and main), no section structure for outside tools | https://github.com/ishandutta2007/Awesome-Database-Schema-Migration |
| https://github.com/DBAJamey/awesome-database-tools | 1 star, no CONTRIBUTING file (404 on master and main); too small to bring qualified traffic | https://github.com/DBAJamey/awesome-database-tools |
| Any list with Lattice listed as a hosted SaaS | Lattice Cloud (paid) is not the open source core; only the Apache-2.0 repo should be submitted | sample |

## Drafted entries and PR text
### 1. mgramin/awesome-db-tools (Schema > Changes, after gh-ost, before liquibase)
Entry line:
`- [Lattice](https://github.com/lattice-sample/lattice) - Database migration CLI for PostgreSQL and MySQL that plans a change, runs it in a shadow copy and rolls back automatically.`
PR title: `Add Lattice to Schema > Changes`
PR body:
```
I am a maintainer of Lattice (disclosure: this is a self-submission).

Lattice is an open source (Apache-2.0) command line tool written in Go. It plans a schema migration, runs it in a shadow copy, reports lock risk and estimated duration, and applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL; SQLite support is in beta.

Checklist from contributing.md:
- One tool, placed alphabetically in Schema > Changes (after gh-ost).
- Description is neutral and ends with a period.
- Not already listed (searched README on <date>).
- Repository age, latest release tag and recent commits: <fill in verified values before submitting>.
```
### 2. avelino/awesome-go (Database Schema Migration, between gormigrate and libschema)
Entry line:
`- [lattice](https://github.com/lattice-sample/lattice) - CLI that plans database migrations, runs them in a shadow copy and rolls back on failed checks.`
PR title: `Add lattice to Database Schema Migration`
PR body (follows the template's required links):
```
Forge link: https://github.com/lattice-sample/lattice
pkg.go.dev: <verify and paste>
Coverage: <verify and paste>
I am a maintainer of this project.
```
Do not submit until the coverage and history checks pass. Also check 3 to 5 neighbouring entries against the quality standards, as the template asks.

## Submission order
1. mgramin/awesome-db-tools, once repository age is verified at 6 months or more.
2. avelino/awesome-go, once coverage is 80 percent or more and the pkg.go.dev page exists.
At most one submission per week, one PR per list.

## Tracker
| List | Status | Submitted | PR URL | Feedback | Recheck |
|---|---|---|---|---|---|
| mgramin/awesome-db-tools | drafted, held | none | none | none | 2027-01-15 |
| avelino/awesome-go | drafted, held | none | none | none | 2027-02-01 |

## Sources
All URLs above, plus raw files https://raw.githubusercontent.com/avelino/awesome-go/main/CONTRIBUTING.md , https://raw.githubusercontent.com/avelino/awesome-go/main/.github/PULL_REQUEST_TEMPLATE.md , https://raw.githubusercontent.com/mgramin/awesome-db-tools/master/contributing.md , https://raw.githubusercontent.com/avelino/awesome-go/main/README.md and https://raw.githubusercontent.com/mgramin/awesome-db-tools/master/README.md .
