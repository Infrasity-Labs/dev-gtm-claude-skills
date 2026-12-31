# Example run: Alternatives Pages

A recorded run of `/content-alternatives-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People search 'flyway alternatives'. Write our 'Alternatives to Flyway' page. Lattice should be on it, but it has to read like a real survey, not an ad. Give me the page draft, the criteria, and the facts sheet.

## The result

# Alternatives to Flyway: page draft

Researched 2026-12-29. Disclosure: this page is published by the maker of Lattice, which is one of the options listed. Lattice is a FICTIONAL test product, so every Lattice line is "based on sample data" (`product-brief.md`). Entries are in alphabetical order. The order is not a ranking.

## Why people look for a Flyway alternative

Three public Hacker News threads show these recurring reasons. They are old (2018 to 2020), so each one was checked against Redgate's current feature summary where possible.

1. Rollback and previews cost extra. On Hacker News in 2018 a user wrote: "Liquibase is an alternative to FlywayDB. Unfortunately, FlywayDB changed their feature scope for the free version." Asked what was missing, they answered: "Dry-runs and rollbacks (Flyway's undos). Especially rollbacks are useful for development." (https://news.ycombinator.com/item?id=16666440, 2018-03-24). The claim about a past change is the user's and is not verified. The current state is verified: Redgate's feature summary (last updated 15 December 2026) lists undo migrations and "Dry Run Script" under Flyway Teams and Enterprise, not Community (https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary).
2. No automatic rollback. "The only down-side is that this tool doesn't perform roll-back operations automatically. You can always do them by writing another migration that goes forward to the past." (https://news.ycombinator.com/item?id=19880334, 2019-05-10, user smoyer).
3. Down migrations need a license. "With flyway you need to pay for a license to get down migrations. You can always write the down migrations anyway and apply manually when needed." (https://news.ycombinator.com/item?id=21405501, 2019-10-31, user rodelrod). The thread also shows confusion about cost: the asker wrote that Flyway and Liquibase "are not completely free and seem proprietary", and another user replied that Flyway is "licensed under the Apache License 2.0" with proprietary pro and enterprise editions on top (user BjoernKW). This page therefore says which edition each feature belongs to.
4. Raw SQL files lack a higher-level language. "Flyway was not as good for me because it lacked a domain language, raw SQL makes it less easy to interpret but I know developers who preferred that." (https://news.ycombinator.com/item?id=19880334, user elken, 2019-05-10).

## Criteria used

1. License of the open source part.
2. Databases supported.
3. Rollback or undo.
4. Preview before applying, or safety checks.
5. Price and editions (with date).
6. Fit: language and how changes are written.

## The options

### Alembic
- Positioning: migration tool for Python projects that use SQLAlchemy.
- Best for: Python teams that want migrations generated from SQLAlchemy models.
- Trade-offs: tied to Python and SQLAlchemy. Its README says autogeneration produces "candidate" migrations that the developer must edit. `downgrade()` is optional: "only needed if down-revision capability is desired" (tutorial). Databases beyond the SQLAlchemy dialects were not verified.
- Price and license (2026-12-29): free, MIT license (https://github.com/sqlalchemy/alembic).
- Safety: runs migrations in a transaction where the database supports transactional DDL ("Postgresql, Microsoft SQL Server"), and can emit SQL scripts instead of running them (README).
- Official page: https://alembic.sqlalchemy.org/en/latest/tutorial.html

### Atlas
- Positioning: schema-as-code tool with declarative and versioned workflows, written in Go.
- Best for: teams that want migrations planned from a desired schema and linted in CI.
- Trade-offs: the free Starter plan lists MySQL, MariaDB, PostgreSQL and SQLite only (pricing page); wider engine support and CI features sit in Pro. The pricing page is ambiguous on whether migration linting is in Starter, so check before relying on it. The repo README says it does not accept public pull requests.
- Price and license (2026-12-29): Starter free; Pro "$9 per developer, per month" plus usage-based pricing; Enterprise custom (https://atlasgo.io/pricing). Repo license shown by GitHub: Apache License 2.0.
- Safety: README lists "50+ built-in analyzers" that flag destructive changes and table locks; `atlas migrate apply --dry-run` prints pending SQL without running it (https://atlasgo.io/versioned/apply). Default is one transaction per migration file, rolled back on a failed statement; MySQL cannot be fully rolled back because of implicit commits (same page).
- Official page: https://atlasgo.io/pricing

### dbmate
- Positioning: lightweight, framework-agnostic migration tool in Go, a single binary.
- Best for: teams in any language that want plain SQL files and nothing else.
- Trade-offs: README command list shows no dry-run or lint command. Supports MySQL, MariaDB, PostgreSQL, SQLite and ClickHouse, a shorter list than Flyway.
- Price and license (2026-12-29): free, MIT license (https://github.com/amacneil/dbmate). README: "Doesn't try to upsell you on a SaaS service".
- Safety: "Migrations are run atomically inside a transaction"; `dbmate rollback` rolls back the most recent migration (README).
- Official page: https://github.com/amacneil/dbmate

### goose
- Positioning: migration tool in Go, both a CLI and a library, with SQL migrations or Go functions.
- Best for: Go services that want migrations written as Go code or embedded in the binary.
- Trade-offs: the `validate` command checks "migration file structure, not SQL queries" (README); no lock-risk analysis documented in the README. License shown by GitHub as "Other"; the LICENSE file was not opened, so the license is not stated here.
- Price and license (2026-12-29): free to install with `go install`; license not verified (https://github.com/pressly/goose).
- Safety: `down`, `down-to`, `redo` and `reset` commands exist (README help output).
- Official page: https://github.com/pressly/goose (the project docs site linked from the README was not opened).

### Lattice (ours, sample data)
- Positioning: open source Go CLI that plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail.
- Best for: backend teams on PostgreSQL or MySQL that want a pre-apply risk report.
- Trade-offs: supports PostgreSQL and MySQL, SQLite in beta; a small team (3 people) and 11 design partners; no verified benchmark; quickstart takes about 25 minutes per user reports. Fewer databases than Flyway or Liquibase.
- Price and license (2026-12-29, sample): Apache-2.0 core; Lattice Cloud 40 USD per seat per month; 3-month pilot at a flat 600 USD.
- Safety: see positioning. Docs link not available in the sample.
- Official page: github.com/lattice-sample/lattice (fictional).

### Liquibase
- Positioning: changelog-based tool; changes written in SQL, YAML, JSON or XML.
- Best for: teams that want one changelog format and tracked rollbacks, and are fine with the license terms.
- Trade-offs: Community is under the Functional Source License (README), not Apache-2.0. Community rollback is "Basic: Revert the last change or roll back to a tag or date"; policy checks are "Not available" in Community; governance features need Liquibase Secure, which is quote-only and each plan "requires a Professional Services package" (https://www.liquibase.com/community-vs-secure, https://www.liquibase.com/pricing).
- Price and license (2026-12-29): Community free under FSL; latest release shown in the README: v5.0.5, December 9, 2026 (https://github.com/liquibase/liquibase).
- Safety: rollback as above; preview command not verified.
- Official page: https://www.liquibase.com/pricing

## Quick-pick table

| If you need | Look at |
|---|---|
| Python and SQLAlchemy | Alembic |
| Planned migrations from a desired schema with CI lint | Atlas |
| Plain SQL, one binary, any language | dbmate |
| Migrations as Go code | goose |
| PostgreSQL or MySQL pre-apply risk report | Lattice (ours) |
| One changelog format and rollback in the free edition | Liquibase |

## Stay with Flyway if

- You run a database outside the lists above. Flyway's README says "Supports 50+ DBMS" (https://github.com/flyway/flyway).
- Your team is JVM-based and uses Maven or Gradle: the README lists both as supported build tools.
- Plain SQL files are what your reviewers want. Redgate's Community page says: "Version control your plain SQL scripts. No proprietary XML formats, no lock-in." (https://www.red-gate.com/products/flyway/community/). A 2020 commenter agrees: "I've always preferred Flyway since SQL is the natural language to interact with your RDBMS." (https://news.ycombinator.com/item?id=24577462, user rickette, 2020-09-24).
- You do not need undo or dry runs, or you will pay for Teams or Enterprise (prices not verified).

## Switching cost

We did not verify the effort to move migration history from Flyway to any option above and make no claim about it. Test on a copy of your database first.

## Facts sheet (pages opened 2026-12-29)

- Flyway: https://github.com/flyway/flyway ("License: Apache License 2.0", 10266 stars); https://www.red-gate.com/products/flyway/community/; https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary
- Alembic: https://github.com/sqlalchemy/alembic (MIT, 4517 stars); https://alembic.sqlalchemy.org/en/latest/tutorial.html
- Atlas: https://github.com/ariga/atlas (Apache License 2.0, 8887 stars); https://atlasgo.io/pricing; https://atlasgo.io/versioned/apply
- dbmate: https://github.com/amacneil/dbmate (MIT, 7611 stars)
- goose: https://github.com/pressly/goose (11909 stars, license "Other")
- Liquibase: https://github.com/liquibase/liquibase (5668 stars, FSL); https://www.liquibase.com/pricing; https://www.liquibase.com/community-vs-secure; https://www.liquibase.com/supported-databases (lists PostgreSQL, MySQL and SQLite)
- Hacker News threads quoted: https://news.ycombinator.com/item?id=16666440, https://news.ycombinator.com/item?id=19880334, https://news.ycombinator.com/item?id=21405501, https://news.ycombinator.com/item?id=24577462 (the last one is used in the stay section).
- Result pages read for survey order and criteria: https://encore.dev/articles/database-migration-tools (Flyway, Liquibase, Atlas, golang-migrate, goose, dbmate, Prisma, Drizzle; criteria: style, down migrations, license), https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 (criteria: license, rollback, databases, paid tier), https://awesome-alternatives.com/alternatives/flyway (Atlas, dbmate, Liquibase, migrate, Bytebase, pgroll, Alembic, Refinery), https://www.farasat.me/blog/database-migration-tools, https://goodlisticle.com/blog/database-schema-management-software (Flyway ranked first), https://dupple.com/learn/best-database-migration-tools (Flyway ranked first)
- Maintenance check: repo activity (last push, latest release) for Alembic, Atlas, dbmate and Liquibase comes from https://awesome-alternatives.com/alternatives/flyway (third-party, last pushes 2026-12-20 to 2026-12-28) and the Liquibase README. Goose activity was not checked in a primary source. None of the listed tools is treated as unmaintained.

## Not verified

- goose license text; goose project docs site (linked, not opened).
- Prices of Flyway Teams and Enterprise (quote or not shown).
- Whether Atlas Starter includes migration linting.
- Liquibase preview-SQL command and exact rollback behaviour beyond the Community-vs-Secure page.
- Lock-risk checks in dbmate, goose and Alembic: not documented in the pages read, so not claimed either way.
- Any cost or effort of switching from Flyway.
- The 2018 claim that Flyway changed its free feature scope.
- All Lattice documentation links (sample only).
