# Example run: Awesome Lists

A recorded run of `/cmo-awesome-lists` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Get Lattice onto the awesome lists developers actually read. Tell us which ones we qualify for, what each one requires, and draft the pull requests. Be honest where we do not qualify yet.

## The result

# Awesome lists plan for Lattice (2026-12-29)

Lattice facts are sample data (FICTIONAL; repo `lattice-sample/lattice` does not exist): Apache-2.0, Go, PostgreSQL and MySQL, SQLite beta, 1,900 stars, version 0.9.4, 1.0 planned in about 6 weeks, project older than 12 months (blog post about Lattice 0.4 dated 2023-03-14, "from sample, not verified"). Unknown: go.mod, semver tag name, pkg.go.dev page, coverage report, contributor count. Submitting account: assumed "founder of the project", confirm before use.

All list data below was fetched on 2026-12-29 through the GitHub API (read-only, `gh` CLI): repo metadata, README, contribution file, PR template and PR lists. "Active" = not archived and pushed in the last 6 months (after 2026-06-29). Push date is the repo's last push, which can include non-content commits.

## 1. Candidate table (16 opened: 14 lists plus 2 data repos)

| # | List | URL | Stars | Last push | Archived | Active | Competitor already listed |
|---|---|---|---|---|---|---|---|
| 1 | awesome-go | https://github.com/avelino/awesome-go | 202,470 | 2026-12-28 | no | yes | Atlas, goose and golang-migrate (as "migrate") among 24 entries in "Database Schema Migration" |
| 2 | awesome-postgres | https://github.com/dhamaniasad/awesome-postgres | 12,207 | 2026-12-01 | no | yes | Atlas (CLI), Flyway (Utilities) |
| 3 | awesome-mysql | https://github.com/shlomi-noach/awesome-mysql | 2,619 | 2026-12-14 | no | yes | Flyway, Liquibase (Development) |
| 4 | awesome-sqlite | https://github.com/planetopendata/awesome-sqlite | 414 | 2026-08-22 | no | yes | none found |
| 5 | awesome-selfhosted | https://github.com/awesome-selfhosted/awesome-selfhosted | 350,858 | 2026-12-28 | no | yes | none found |
| 6 | awesome-sysadmin | https://github.com/awesome-foss/awesome-sysadmin | 36,050 | 2026-12-28 | no | yes | none found |
| 7 | awesome-docker | https://github.com/veggiemonk/awesome-docker | 37,442 | 2026-12-28 | no | yes | none found |
| 8 | awesome-platform-engineering | https://github.com/shospodarets/awesome-platform-engineering | 544 | 2026-12-27 | no | yes | none found |
| 9 | awesome-database-design | https://github.com/sujeet-agrahari/awesome-database-design | 857 | 2026-10-04 | no | yes | Flyway, Liquibase, Alembic (Migration Tools) |
| 10 | awesome-sre | https://github.com/dastergon/awesome-sre | 13,844 | 2025-08-28 | no | no (16 months) | none found |
| 11 | awesome-database-learning | https://github.com/pingcap/awesome-database-learning | 11,300 | 2024-08-29 | no | no | none found |
| 12 | awesome-db | https://github.com/numetriclabz/awesome-db | 1,381 | 2024-03-04 | no | no | none found |
| 13 | awesome-cli-apps | https://github.com/agarrharr/awesome-cli-apps | 20,710 | 2026-10-12 | yes | no (archived) | none found |
| 14 | awesome-migrations | https://github.com/yangtao309/awesome-migrations | 0 | 2016-01-07 | no | no | Flyway, Liquibase (2016 list) |
| 15 | awesome-selfhosted-data (rules for #5) | https://github.com/awesome-selfhosted/awesome-selfhosted-data | 1,298 | 2026-12-28 | no | yes | n/a |
| 16 | awesome-sysadmin-data (rules for #6) | https://github.com/awesome-foss/awesome-sysadmin-data | 19 | 2026-12-28 | no | yes | n/a |

"Competitor found" is from searching each README text for Flyway, Liquibase, Atlas, Alembic and goose. None found means no match in that README.

## 2. Rules per list

| List | Rules read (URL) | Format | Minimum criteria and notes |
|---|---|---|---|
| awesome-go | https://github.com/avelino/awesome-go/blob/main/CONTRIBUTING.md and `.github/PULL_REQUEST_TEMPLATE.md` | `- [name](url) - Description.` alphabetical in category, link text is the exact project name, ends with a period, non-promotional, one item per PR | 5 months of history since first commit, open source licence, `go.mod`, at least one SemVer release `vX.Y.Z`, pkg.go.dev link and coverage report link in PR body, coverage 80% or more, English docs, maintained (issues answered within about 2 weeks), CI checks run automatically |
| awesome-postgres | https://github.com/dhamaniasad/awesome-postgres/blob/master/CONTRIBUTING.md | `[item](link) - description.` one link, no docs links, description not capitalised, no superlatives, one PR per item | free and open source, "reasonably recognized and adopted", "active in some production environment and ... reasonably GA quality", not abandoned. Removal by issue |
| awesome-mysql | https://github.com/shlomi-noach/awesome-mysql/blob/master/CONTRIBUTING.md | same format, alphabetical (utf8_general_ci), one PR per item | free and open source with a recognised licence, recognised and adopted, production active and GA quality. Non-production projects with traction or substance go under `## Incubating` |
| awesome-sqlite | https://github.com/planetopendata/awesome-sqlite (README only, no contribution file) | free-form bullets by category | README says "Contributions welcome". Categories are SQLite tools, books, schemas; no migration section found |
| awesome-selfhosted | https://github.com/awesome-selfhosted/awesome-selfhosted-data/blob/master/CONTRIBUTING.md | YAML file `software/<kebab-case>.yml` | list scope: "Free Software network services and web applications which can be hosted on your own server(s)" (README). CONTRIBUTING has a block aimed at AI agents: do not open PRs or issues, do not write entry text, do not tick the "done by a human" box. Objective checks it allows an agent to do: first release older than 4 months, actively maintained, working install instructions, not already listed |
| awesome-sysadmin | https://github.com/awesome-foss/awesome-sysadmin-data/blob/master/CONTRIBUTING.md and `.github/PULL_REQUEST_TEMPLATE.md` | YAML file `software/<kebab-case>.yml` (the markdown repo says do not submit PRs there) | free software, intended for professional setups, first released more than 12 months ago, actively maintained, working install instructions, "not your own software unless you have a healthy ecosystem with a few contributors". "Machine/LLM-generated contributions that do not respect project guidelines are not allowed and will result in a ban". An open PR (#136) proposes an outright LLM ban. Template violations are rejected and the submitter banned |
| awesome-docker | https://github.com/veggiemonk/awesome-docker/blob/master/.github/CONTRIBUTING.md | list entry | "for Docker" test: if you removed the Docker integration would the project still exist? Yes means reject |
| awesome-platform-engineering | https://github.com/shospodarets/awesome-platform-engineering/blob/main/CONTRIBUTING.md | `- [Descriptive Name](URL) - Optional short description.`; lint with `npm install` then `npm test` | tools need at least 50 real GitHub stars or at least 5 real public user feedbacks, with the evidence linked; "disclose your affiliation"; reviewed by an AI reviewer bot; marketing pages and SEO comparison posts declined |
| awesome-database-design | https://github.com/sujeet-agrahari/awesome-database-design (README "Contributing") | `- [Name](url) - Description`, add to the right category, links working | no stated criteria beyond relevance. Fork, branch, edit README, PR |
| awesome-sre, awesome-database-learning, awesome-db, awesome-cli-apps, awesome-migrations | not needed | n/a | inactive or archived: not read further |

## 3. Eligibility verdicts

| List | Verdict | Reasons |
|---|---|---|
| awesome-go | eligible, conditional | Fits "Database Schema Migration" next to Atlas, goose and others. Meets by sample: Go, Apache-2.0, older than 5 months, still in development. Unknown, user must confirm before submitting: `go.mod` present, a `vX.Y.Z` tag exists, a working pkg.go.dev page, a coverage report link (the old README shows an 87% coverage badge, which is unverified and the CI needs a real service link) |
| awesome-postgres | not yet eligible | "reasonably GA quality" is not honestly met by 0.9.4. Re-check after 1.0 ships (planned about 2027-02-09), so on 2027-02-16 |
| awesome-mysql | eligible, conditional, under Incubating | Licence fine. Version 0.9.4 is pre-GA, so the honest section is `## Incubating` ("non-production with traction or substance"; 1,900 stars is traction). Confirm MySQL support is real in 0.9.4 before submitting (brief says supported) |
| awesome-sqlite | not yet eligible | SQLite support is beta and only some checks exist; the list has no migration category. Re-check when SQLite support leaves beta (no date known) |
| awesome-selfhosted | not suitable | scope is network services and web applications you host; Lattice is a CLI. The list also bans machine-written submissions. Human must write if the user disagrees about scope |
| awesome-sysadmin | not yet eligible, human must write | submitting your own software needs "a healthy ecosystem with a few contributors"; Lattice is a 3 person team and outside contributors are unknown. Template also needs first release older than 12 months (sample says yes) and working install instructions (the quickstart takes 25 minutes, brief). Machine-written submissions are banned or about to be |
| awesome-docker | not suitable | fails the "for Docker" test: Lattice has a reason to exist without Docker |
| awesome-platform-engineering | eligible | tools need 50 stars or 5 public user feedbacks; sample says 1,900 stars (organic status unknown). Fits "change management" |
| awesome-database-design | eligible (low confidence) | "Migration Tools" lists Flyway, Liquibase, Alembic; no formal criteria. The list's own PRs sit unmerged for weeks (see section 5) |
| awesome-sre | not suitable | last push 2025-08-28, inactive; the list is about SRE resources |
| awesome-database-learning | not suitable | inactive since 2024-08-29; papers and learning material |
| awesome-db | not suitable | inactive since 2024-03-04 |
| awesome-cli-apps | not suitable | archived (read only) |
| awesome-migrations | not suitable | abandoned since 2016, 0 stars |

## 4. Entry and PR drafts (for a human to submit; nothing was submitted)

Affiliation line to use in every PR body: "Disclosure: I am a founder of Lattice (assumed, confirm)."

### awesome-go (section: Database Schema Migration)
Place between `gormigrate` and `libschema` (alphabetical; neighbours checked in the README).

```markdown
- [lattice](https://github.com/lattice-sample/lattice) - Database migration tool that rehearses each migration on a shadow copy, reports lock risk and rolls back automatically when checks fail.
```

PR title: `Add lattice`

PR body (matches the repo's template; items in brackets must be filled and confirmed first):
```markdown
Disclosure: I am a founder of Lattice (confirm).

Forge link: https://github.com/lattice-sample/lattice
pkg.go.dev: [confirm: https://pkg.go.dev/github.com/lattice-sample/lattice]
Coverage: [confirm: codecov or coveralls URL for the repo]

- [ ] go.mod present and a vX.Y.Z release exists: [confirm]
- [ ] Packages around the addition (atlas, gormigrate, libschema) still meet the Quality Standards: [I checked 3 above and 3 below, delete one line of the template]
```

### awesome-mysql (section: Incubating)
Place between `InnoDump` and `masume` (case-insensitive alphabetical). Existing entries use sentence case, so the description starts with a capital letter; no superlatives; no docs link.

```markdown
- [Lattice](https://github.com/lattice-sample/lattice) - Plans a schema migration, rehearses it on a shadow copy, reports lock risk and estimated duration, and rolls back automatically if checks fail. Supports MySQL and PostgreSQL.
```

PR title: `Add Lattice to Incubating`. PR body: "Disclosure: I am a founder of Lattice (confirm). Apache-2.0, Go. Link: https://github.com/lattice-sample/lattice. Placed under Incubating because the project is 0.9.x and not yet GA. MySQL support: [confirm the supported MySQL versions]."

### awesome-platform-engineering (section: "Tooling- Feature flags, environments and change management"; the list writes that dash as a different character)
Add at the bottom of that section (the contribution file gives no ordering rule). Use the format from CONTRIBUTING, not the older entries' style.

```markdown
- [Lattice](https://github.com/lattice-sample/lattice) - Open source database migration tool: plan, rehearse on a shadow copy, report lock risk, roll back on failed checks.
```

PR title: `Add Lattice to Tooling - Feature flags, environments and change management`. PR body: "Disclosure: I am a founder of Lattice (confirm). Evidence: about 1,900 GitHub stars (from the brief; confirm the count on the day), Apache-2.0, Go. Public user feedback links: [none yet, add if any exist]. `npm test` passed: [confirm, run it first]."

### awesome-database-design (section: Migration Tools)
The list is not alphabetical; add at the end of the section.

```markdown
- [Lattice](https://github.com/lattice-sample/lattice) - Open source migration tool that rehearses each migration on a shadow copy and reports lock risk before applying it
```
(No trailing period, matching neighbours.) PR title: `Add Lattice to Migration Tools`. Body: "Disclosure: I am a founder of Lattice (confirm)."

### Lists with no draft
- awesome-selfhosted and awesome-sysadmin: no entry text and no PR text were written, because their rules forbid machine-written submissions. Human must write from the rules in section 2, using their YAML template.
- awesome-postgres, awesome-sqlite: not yet eligible, see the roadmap. The skill's drafts start after the criterion is met.

## 5. Review behaviour (last PRs read from each list on 2026-12-29)

| List | What the last PRs show |
|---|---|
| awesome-go | last 12: merged "Add clio" in 0.3 days, "Add hedge" 0.3, "Add go-ua-parser" 0.1; 93 open PRs, many are tooling fixes. Fast for entries that pass the automatic checks |
| awesome-postgres | the 12 newest PRs (#728 to #742, 2026-12-22 to 12-28) are all open; 100 or more open PRs in total (the count stopped at the 100 I requested). Last merged entry PR: #559, opened 2026-08-31, merged 2026-11-05 (66 days). Expect weeks to months |
| awesome-mysql | 42 open PRs. Merged: #224 in 20 days, #223 in 7, #220 in 7. Two PRs closed within 12 hours (#236, #228) |
| awesome-sqlite | 66 open PRs; last merges 2026-08-09 to 08-22 (0 to 2 days then); latest 6 PRs from 2026-12-26 to 12-28 are all open |
| awesome-platform-engineering | 0 open PRs; merged PRs close the same day (bot reviewer); several PRs were closed the same day too, so the bar is applied strictly |
| awesome-database-design | 13 open PRs; last merges were 2026-10-03 (several in one batch, after 5 to 10 days); latest PRs since 2026-12-14 open |
| awesome-sysadmin-data | recent PRs: "Add Clamshell" closed after 8 days, "Add Nightbell" closed in 1 day, "add Capgo" open since 2026-12-16 |

## 6. Tracker (status left blank on purpose)

| List | PR URL | Date opened | Status | Maintainer feedback |
|---|---|---|---|---|
| awesome-go | | | | |
| awesome-mysql (Incubating) | | | | |
| awesome-platform-engineering | | | | |
| awesome-database-design | | | | |
| awesome-postgres (after 1.0) | | | | |
| awesome-sqlite (after SQLite GA) | | | | |
| awesome-sysadmin (human submits, after ecosystem exists) | | | | |

## 7. Later-eligible roadmap

| List | Missing criterion | Re-check |
|---|---|---|
| awesome-postgres | GA quality: wait for 1.0 (planned about 2027-02-09) and a first production reference the team can name | 2027-02-16 |
| awesome-mysql (main Development section) | moving from Incubating to the main section needs GA and production use; revisit after 1.0 | 2027-02-16 |
| awesome-sqlite | SQLite support out of beta, and a section that fits | when SQLite leaves beta (date unknown) |
| awesome-sysadmin | a healthy ecosystem with a few outside contributors; a quickstart that works in minutes, not 25 | 2027-04-01 (about one quarter after 1.0), check contributor count first |
| awesome-go | if the 4 unknown items are not met today: add `go.mod`, tag `vX.Y.Z`, a pkg.go.dev page and a coverage badge, then submit | as soon as done |

Method note: there are no star-for-star or upvote requests anywhere in this plan.
