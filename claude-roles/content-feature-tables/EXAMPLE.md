# Example run: Feature Tables

A recorded run of `/content-feature-tables` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Sales keeps asking for a feature matrix versus Flyway, Liquibase, Atlas and Alembic. Build the table for the website. We want to know what we can honestly say we do better, but every cell has to survive a check by those vendors.

## The result

# Feature table: Lattice vs Flyway, Liquibase, Atlas, Alembic

Access date for every source: 2026-12-29. Edition compared: the free edition of each tool. "paid-only" means the feature exists but only in a paid edition (named in the cell notes). Lattice cells are based on sample data (`product-brief.md`, a FICTIONAL product); the brief contains no docs links, so Lattice cells carry "sample" as their source.

Allowed values: yes, no, partial, paid-only, not documented, not verified. Cell format: value, then a note key in brackets where a note exists.

## Versions and access dates (per column)

| Column | Version or page date | Accessed |
|---|---|---|
| Flyway | Flyway 13.15.0 listed Dec 16, 2026 (Community page); feature summary page last updated 15 December 2026 | 2026-12-29 |
| Liquibase | v5.0.5, December 9, 2026 (repo README) | 2026-12-29 |
| Atlas | Pricing page banner: Atlas v1.4 (blog dated 2026-11-17) | 2026-12-29 |
| Alembic | Documentation version 1.20.1 (tutorial page title) | 2026-12-29 |
| Lattice | Pre-1.0 (1.0 planned in six weeks per the brief); sample | 2026-12-29 |

## Row definitions (neutral)

1. Permissive open source license: the open source repo is under Apache-2.0, MIT or similar.
2. Plain SQL migration files: you can write migrations as SQL files.
3. Preview SQL before applying: prints the statements that would run, without running them.
4. Scratch-copy run: executes the migration on a throwaway or shadow copy before production.
5. Automated safety checks: rules or analyzers run on migration files before applying.
6. On-demand undo: reverses an already-applied migration with a command.
7. Automatic rollback on failure: a failed migration is rolled back by the tool.
8. PostgreSQL support.
9. MySQL support.
10. SQLite support.
11. SQL Server and Oracle support.
12. Declarative planning: describe the desired schema and the tool plans the change.
13. Hosted dashboard, approvals or audit log (a vendor-hosted or vendor-licensed feature).
14. Standalone binary: runs without installing a language runtime.

## Table

Row order: format and license first, then safety and rollback, then databases, then governance. Within a group rows go by what a buyer asks first, not by where Lattice leads. Value meanings: "not documented" = the pages read do not mention it; "not verified" = the page that could answer was not opened or did not load.

| # | Feature | Flyway | Liquibase | Atlas | Alembic | Lattice (sample) |
|---|---|---|---|---|---|---|
| 1 | Permissive open source license | yes [N1] | no [N2] | yes | yes | yes |
| 2 | Plain SQL migration files | yes | yes | yes | no [N3] | not documented |
| 3 | Preview SQL before applying | paid-only [N4] | not verified | yes [N35] | yes [N5] | not documented |
| 4 | Scratch-copy run | paid-only [N6] | partial [N7] | partial [N8] | not documented | yes [N9] |
| 5 | Automated safety checks | partial [N10] | paid-only [N11] | not verified [N12] | not documented | yes [N13] |
| 6 | On-demand undo | paid-only [N14] | partial [N15] | not verified | yes [N16] | not documented |
| 7 | Automatic rollback on failure | not verified | not verified | partial [N17] | partial [N18] | yes [N19] |
| 8 | PostgreSQL | yes | yes [N34] | yes | yes | yes |
| 9 | MySQL | yes | yes [N34] | yes | yes [N20] | yes |
| 10 | SQLite | yes | partial [N21] | yes | yes | partial [N22] |
| 11 | SQL Server and Oracle | yes | yes [N34] | paid-only [N23] | yes [N24] | no [N25] |
| 12 | Declarative planning | paid-only [N26] | not verified | yes | partial [N27] | not documented |
| 13 | Hosted dashboard, approvals or audit log | paid-only [N28] | paid-only [N29] | paid-only [N30] | not documented | paid-only [N31] |
| 14 | Standalone binary | not verified | not verified | not verified | no [N32] | yes |

## Cell notes (every partial, paid-only, no, and not verified cell with a caveat)

- N1: license is for the open source repo github.com/flyway/flyway. Redgate's README says its Community and Enterprise editions "are not part of the Flyway open source project", and the license of the Community edition was not checked.
- N2: Liquibase Community is under the Functional Source License (source available), not Apache-2.0 or MIT.
- N3: Alembic migrations are Python revision scripts (files like `3512b954651e_add_account.py` in the tutorial). Running raw SQL from inside a Python script was not verified.
- N4: Redgate feature summary lists "Dry Run Script" and "Preview deployment script" for Flyway Teams and Enterprise, blank for Community.
- N5: Alembic can write migrations into a textual SQL file instead of running them (README, offline SQL scripts).
- N6: nearest listed items are Enterprise-only ("Verifying migration script execution", "CI database build", and script validation against a shadow database); what exactly each does was not compared to Lattice's shadow run.
- N7: Liquibase's Community-vs-Secure page marks "Local Validation" as "Manual" for Community and "Included" for Secure.
- N8: Atlas docs use a `--dev-url` database for linting and planning (README commands). Running a migration against a copy of production data is not documented in the pages read.
- N9: the brief says Lattice runs a migration in a shadow copy. The brief also lists "shadow run" as the new feature in the 1.0 release, six weeks away. Confirm it ships today before publishing.
- N10: Flyway Community code review is "SQLFluff only" (style rules); custom rules and policy-as-code (95+ rules) are Enterprise.
- N11: Liquibase "Policy Checks and Custom Checks": Community "Not available, Manual review only"; Secure "Included".
- N12: the Atlas repo README says "50+ built-in analyzers", but the pricing page lists "Migration linting & safety checks" under Pro ("Everything in Starter, plus") while also listing "Migration linting" in the feature table. The sources do not agree on what the free tier includes.
- N13: Lattice shows lock risk and estimated duration before applying (brief).
- N14: "Undo migrations" and "Undo (command)": blank for Community, checked for Teams and Enterprise.
- N15: Liquibase Community rollback is "Basic": revert the last change or roll back to a tag or date. Targeted rollback is a Secure feature.
- N16: Alembic `downgrade()` functions exist; the tutorial says it "is only needed if down-revision capability is desired", so it is optional per migration.
- N17: Atlas wraps each migration file in a transaction by default and rolls it back if a statement fails; MySQL "can not be safely rolled back completely" because of implicit commits (versioned apply docs).
- N18: Alembic README: transactional DDL "for those databases which support this (Postgresql, Microsoft SQL Server)". Not claimed for MySQL.
- N19: brief: "applies it with automatic rollback if checks fail". That is a check failure, not necessarily a mid-statement failure.
- N20: not from a docs page: the Alembic repository contains `alembic/ddl/mysql.py` (file listing opened). The README names Postgresql and SQL Server explicitly.
- N21: Liquibase's supported-databases page lists SQLite but links it to the extensions directory. Liquibase's README says databases outside Community "require extensions that you can download for free". Whether SQLite works with no extra download was not confirmed.
- N22: SQLite is in beta (brief).
- N23: Atlas Starter lists "MySQL, MariaDB, PostgreSQL and SQLite"; "All" engines are on Pro and Enterprise. The README lists SQL Server and Oracle as supported databases.
- N24: README names SQL Server; the repository contains `alembic/ddl/mssql.py` and `alembic/ddl/oracle.py`.
- N25: the brief lists only PostgreSQL, MySQL and SQLite (beta). "no" means not in the brief's list, not a statement about a future release.
- N26: Flyway "Choice of migrations or state-based projects" and "State-based deployments": blank for Community, checked for Teams and Enterprise.
- N27: Alembic `--autogenerate` produces "candidate" migrations from a model comparison. The developer edits them. This is not a desired-state planner.
- N28: Flyway Enterprise: "Complete deployment audit trail"; Flyway Insights dashboard is "(preview)" in Enterprise.
- N29: Liquibase "Traceability and Audit History": Community "Limited, changelog history table only; no reports"; Secure "Included".
- N30: Atlas Pro list: "Audit trails & change history", "Drift detection & monitoring".
- N31: Lattice Cloud (hosted dashboards, approvals, audit log), 40 USD per seat per month (sample).
- N32: Alembic is a Python package; the tutorial installs it in a virtual environment.
- N34: Liquibase's supported-databases page lists these engines but does not say which are built into Community and which need a free extension (its README says databases outside Community "require extensions that you can download for free").
- N35: the Atlas apply page marks some options with an "Atlas Pro" badge; the dry-run section has none, and no edition is stated for it.

## Source index (URL and quote per cell, access date 2026-12-29)

S1 https://github.com/flyway/flyway | S2 https://www.red-gate.com/products/flyway/community/ | S3 https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary | S4 https://github.com/liquibase/liquibase | S5 https://www.liquibase.com/community-vs-secure | S6 https://www.liquibase.com/supported-databases | S7 https://github.com/ariga/atlas | S8 https://atlasgo.io/pricing | S9 https://atlasgo.io/versioned/apply | S10 https://github.com/sqlalchemy/alembic | S11 https://alembic.sqlalchemy.org/en/latest/tutorial.html | S12 https://www.red-gate.com/products/flyway/features/ | S13 `product-brief.md` (sample)

| Cell (row, column) | Source and quote |
|---|---|
| 1 Flyway | S1 "License: Apache License 2.0" |
| 1 Liquibase | S4 "Liquibase Community is licensed under the Functional Source License (FSL)." |
| 1 Atlas | S7 "License: Apache License 2.0" |
| 1 Alembic | S10 "Alembic is distributed under the MIT license." |
| 1 Lattice | S13 "Open source core (Apache-2.0)" |
| 2 Flyway | S2 "Version control your plain SQL scripts." |
| 2 Liquibase | S5 "Changes are authored in SQL, YAML, JSON, or XML" |
| 2 Atlas | S7 "Define your desired database schema using SQL, HCL, or your chosen ORM"; repo shows `.sql` migration files under `atlasexec/testdata/migrations/` |
| 2 Alembic | S11 file list `versions/3512b954651e_add_account.py` |
| 2 Lattice | S13 does not state the migration file format |
| 3 Flyway | S3 rows "Dry Run Script" and "Preview deployment script": blank under Flyway Community |
| 3 Liquibase | no page opened that documents a preview command |
| 3 Atlas | S9 "By using the dry-run option, Atlas prints the migration files and their SQL statements that are pending to be applied without executing them." |
| 3 Alembic | S10 "Full support for migrations generated as SQL scripts." |
| 3 Lattice | S13 does not say it prints SQL |
| 4 Flyway | S3 rows "Verifying migration script execution", "CI database build": Enterprise only; S12 "Scripts are built and verified against a shadow database before saving." |
| 4 Liquibase | S5 "Local Validation ... Manual" (Community) |
| 4 Atlas | S7 `atlas migrate lint --dev-url "docker://postgres/16/dev"` |
| 4 Alembic | nothing found in README or tutorial |
| 4 Lattice | S13 "runs it in a shadow copy" |
| 5 Flyway | S3 "Code review ... SQLFluff only" (Community) |
| 5 Liquibase | S5 "Policy Checks and Custom Checks ... Not available" (Community) |
| 5 Atlas | S7 "Atlas ships with 50+ built-in analyzers"; S8 "Migration linting & safety checks" listed under Pro |
| 5 Alembic | nothing found |
| 5 Lattice | S13 "shows lock risk and estimated duration" |
| 6 Flyway | S3 "Undo migrations" blank under Community |
| 6 Liquibase | S5 "Basic: Revert the last change or roll back to a tag or date" |
| 6 Atlas | no primary page opened on down migrations |
| 6 Alembic | S11 "downgrade() is only needed if down-revision capability is desired" |
| 6 Lattice | S13 does not mention on-demand undo |
| 7 Flyway | transaction behavior page not opened |
| 7 Liquibase | not opened |
| 7 Atlas | S9 "will roll back that transaction if a statement in the wrapped migration fails to execute" |
| 7 Alembic | S10 "all migrations occur within a transaction - for those databases which support this (Postgresql, Microsoft SQL Server)" |
| 7 Lattice | S13 "automatic rollback if checks fail" |
| 8 to 11 Flyway | S1 README "Supports 50+ DBMS, including: Oracle, SQL Server, MySQL, PostgreSQL, MariaDB, MongoDB ... SQLite" (rows 8, 9, 10, 11) |
| 8 to 11 Liquibase | S6 entries "PostgreSQL", "MySQL", "SQLite", "Oracle Database", "Microsoft SQL Server (MSSQL)" (rows 8, 9, 10, 11) |
| 8 to 11 Atlas | S7 "PostgreSQL ... MySQL ... MariaDB ... SQL Server ... SQLite ... Oracle" (rows 8 to 11); S8 Starter "Databases engines: MySQL, MariaDB, PostgreSQL and SQLite" (why row 11 is paid-only) |
| 8 to 11 Alembic | S10 "(Postgresql, Microsoft SQL Server)" and "bring SQLite ... into the fold ... 'batch' migration" (rows 8, 10, 11 partly); repo files `alembic/ddl/mysql.py`, `mssql.py`, `oracle.py` (rows 9, 11) |
| 8 to 11 Lattice | S13 "Supports PostgreSQL and MySQL. SQLite in beta." (rows 8, 9, 10, 11) |
| 12 Flyway | S3 "Choice of migrations or state-based projects": Teams and Enterprise |
| 12 Atlas | S7 "Declarative: Similar to Terraform, Atlas compares the current state of the database to the desired state" |
| 12 Alembic | S10 "generate a series of 'candidate' migrations" |
| 12 Liquibase, Lattice | not documented in pages read |
| 13 Flyway | S12 "Complete deployment audit trail"; S3 "Flyway Insights ... (preview)" Enterprise |
| 13 Liquibase | S5 "Traceability and Audit History" Community "Limited ... no reports" |
| 13 Atlas | S8 "Audit trails & change history" under Pro |
| 13 Lattice | S13 "Lattice Cloud (hosted dashboards, approvals, audit log) at 40 USD per seat per month" |
| 13 Alembic | nothing found in the README or tutorial |
| 14 Alembic | S11 virtual environment install |
| 14 Lattice | S13 "Go, single binary" |
| 14 Flyway, Liquibase, Atlas | S2 offers a command line tool for "non-JVM users" and Atlas offers `curl` install, but no page opened states that no runtime is needed |

## Unresolved cells

Flyway: rows 7 and 14. Liquibase: rows 3, 7, 12, 14. Atlas: rows 5, 6, 14. Alembic: rows 4, 5, 13 (not documented in the pages read, which is different from "no"). Lattice: rows 2, 3, 6, 12 need the product docs. Lattice row 4 needs a decision on shadow-run availability before 1.0.

## What we can honestly say (from this table)

- Lattice documents a scratch-copy run and a lock-risk check in its own free edition (based on sample data). Flyway lists comparable items only in paid editions, and Liquibase marks local validation as manual in Community. We have not shown that Lattice's checks are better, only where each tool places them.
- Where Lattice is not ahead: database breadth (row 11), SQLite maturity (row 10), documented on-demand undo (row 6, where Alembic and Liquibase Community document one).
