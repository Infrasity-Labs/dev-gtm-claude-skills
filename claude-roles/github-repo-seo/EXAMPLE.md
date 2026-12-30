# Example run: Repo SEO

A recorded run of `/github-repo-seo` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> SEO for our repo. Will AI assistants find Lattice when someone asks about database migration tools? Make our README citable. I can edit the README and repo settings.

## The result

# Repo SEO audit for Lattice (discovery/repo-seo-2026-12-29.md)

Sample run notes: Lattice, its repo and docs site are FICTIONAL. Everything about Lattice is "based on supplied data" (sample files). Search results, the llms.txt convention and GitHub docs are real pages opened on 2026-12-29.

## Query rank table
The search tool available in this run returns a synthesized answer plus the sources it cited, not a ranked results page. Positions below are "cited order, not a true rank". The repo is not live, so it cannot appear.

| Query | Lattice repo or docs seen | Sources cited, in order (first 3) | AI answer cites Lattice? |
|---|---|---|---|
| database migration tool cli | not ranking, repo not live | https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ ; https://www.bytebase.com/blog/top-open-source-mysql-migration-tools/ ; https://zairalabs.ai/guide/guides/open-source-db-migration/ (one GitHub repo cited: https://github.com/faizkhairi/migra-cli) | no |
| flyway alternative | not ranking, repo not live | https://encore.dev/articles/database-migration-tools ; https://devtoollab.com/blog/best-database-migration-tools ; https://codelit.io/blog/database-migration-tools-comparison | no |
| safe database migrations | not ranking, repo not live | https://designgurus.substack.com/p/the-complete-guide-to-database-schema ; https://dev.to/practiceoverflow/how-i-took-down-prod-with-a-400ms-migration-and-the-playbook-i-use-now-302j ; https://dev.to/ayinedjimi-consultants/how-to-do-database-migrations-without-downtime-at-scale-37pg | no |
| zero downtime schema change | not ranking, repo not live | https://xata.io/postgres-schema-changes ; https://neon.com/guides/pgroll ; https://www.pingcap.com/blog/effective-online-ddl-database-schema-changes-zero-downtime/ | no |
| database migration rollback | not ranking, repo not live | https://github.com/amacneil/dbmate ; https://encore.dev/articles/database-migration-tools ; https://laravel.com/framework/docs/migrations (also https://atlasgo.io/versioned/down) | no |

Note: the exact queries typed into the search tool were slightly longer variants ("database migration tool cli open source", "flyway alternative database migration tools" was auto-expanded by the tool, "safe database migrations postgres mysql lock risk", "zero downtime schema change tool", "database migration rollback tool").

Observation useful for the plan: for "database migration rollback" and "database migration tool cli" the cited pages include repo pages and vendor docs (dbmate on GitHub, Atlas docs), so a well written README and docs page can be cited. For "flyway alternative" and "safe database migrations" the cited pages are comparison articles and blog posts, so Lattice needs mentions in those, not only a README.
AI search product asked: the same search tool (an AI answer product); it did not cite Lattice. Another AI product: not available.

## Audit checklist (based on supplied data; live-page items not verified)
| Check | Result | Evidence |
|---|---|---|
| README H1 = product name + category phrase | FAIL | H1 is `lattice` only (sample README) |
| First paragraph says what it is and who it is for | FAIL | "A tool for database stuff." |
| Headings reflect user questions | FAIL | Installation, Usage, Features, Contributing, License only |
| Alt text on images | not applicable | the sample README has no images |
| Absolute links to the docs site | FAIL | the README has no link to lattice-sample.example |
| About description | not verified | live repo not openable |
| Topics | not verified | see the github-topic-tags test for the proposed list |
| Website field | not verified | set to the docs site (proposal) |
| Social preview image | not verified | GitHub docs: PNG, JPG or GIF under 1 MB, at least 640 by 320 px, 1280 by 640 px recommended (https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) |
| llms.txt or clear docs structure | not verified | docs site not openable. Convention per https://llmstxt.org/ : a markdown file at /llms.txt with an H1 (the only required part), a blockquote summary, and H2 sections holding link lists; plus .md versions of pages. It is a proposal that many docs platforms generate, so it is optional, low effort |
| Inbound links: docs, blog, package registry, awesome lists | not verified | cannot count. Known from the brief: a docs site and a blog with 14 posts exist; no awesome-list entries yet (see github-awesome-lists test, held). pkg.go.dev page not checked |
| Licence | pass (supplied data) | README says Apache-2.0 |
| SECURITY.md | not verified | |
| CITATION.cff | not verified | GitHub supports it at repo root (https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-citation-files); low value for a CLI, optional |
| Releases | pass (supplied data) | v0.9.3 release exists, issue 445; v1.0.0-rc1 change list in the release diff |

## Prioritised fixes (impact vs effort)
1. README H1 and first paragraph (high impact, 5 minutes).
2. Link the docs site and add FAQ block (high, 30 minutes).
3. Set About, website, topics (high, 10 minutes; see github-topic-tags).
4. Upload a 1280 by 640 px social preview with a solid background (medium, 1 hour).
5. Add `llms.txt` to the docs site if the docs platform supports it (low to medium, 30 minutes).
6. Add SECURITY.md after verifying it is absent (trust signal, 20 minutes).

### Exact replacement text
H1: `# Lattice: database migration CLI for PostgreSQL and MySQL`

Intro paragraph (uses only sample facts):
> Lattice is an open source (Apache-2.0) command line tool that runs database schema migrations safely. It plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail. It is built for backend and platform engineers who run PostgreSQL or MySQL in production; SQLite support is in beta. Docs: https://lattice-sample.example

Heading changes: `## Installation` to `## Install Lattice`, `## Usage` to `## Run your first migration`, `## Features` to `## What Lattice checks before it applies a migration`, plus `## FAQ`.

## FAQ block (written from the sample issues; items marked need a maintainer fact before publishing)
**How do I run a shadow run in CI?** (issues 421 and 441) `lattice plan --shadow` runs the migration against a copy and reports lock risk and estimated duration (v1.0.0-rc1 change list). Lattice is a single Go binary, so a CI job can download it and run the command. [Maintainer: add a verified GitHub Actions snippet before publishing; none is in the supplied data.]

**Does Lattice support SQLite?** (issue 447) SQLite support is in beta; PostgreSQL and MySQL are supported. [Maintainer: list what is missing in beta; not in the supplied data.]

**Does Lattice support CockroachDB?** (issue 412) CockroachDB is not on the supported list (PostgreSQL, MySQL, SQLite beta). [Maintainer: state whether it is planned or untested.]

**Is there a Windows binary?** (issue 445) The v0.9.3 release had no windows_amd64 asset; the v1.0.0-rc1 change list says the Windows amd64 asset was restored in the release pipeline.

**How long does the quickstart take?** (issue 430) Users reported about 25 minutes to a first run (product brief); the quickstart was rewritten in v1.0.0-rc1 and `lattice init` takes a `--db` flag. [Maintainer: re-time the new quickstart before claiming a number.]

## Remeasure plan
Date: 2027-01-26 (4 weeks). Method: re-run the five queries in the same search tool, record cited order and whether lattice-sample/lattice or the docs site appears; ask the same AI search product the five questions; recount inbound links (docs, blog, registry, awesome lists) from pages opened. Success is a change versus this baseline of 0 of 5. No ranking is promised.

## Sources
https://llmstxt.org/ ; https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview ; https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-citation-files ; the search result source URLs in the first table.
