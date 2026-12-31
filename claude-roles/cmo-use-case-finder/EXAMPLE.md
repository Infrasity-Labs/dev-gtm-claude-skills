# Example run: Use-Case Finder

A recorded run of `/cmo-use-case-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What should we write about? Build our content backlog for Lattice, we publish by guesswork.

## The result

# Use-case finder: Lattice (FICTIONAL product, real public evidence)

Date: 2026-12-29. Product facts from product-brief.md (fictional).

## Method

- Seeds: 20 problem phrases derived from the brief (plan, shadow run, lock risk, duration estimate, rollback; PostgreSQL, MySQL, SQLite beta).
- Evidence: Stack Exchange public API (https://api.stackexchange.com/2.3/search/advanced), queried 2026-12-29 for each seed, sorted by votes. View count, score and last activity date are copied from the API response for each question. Direct stackoverflow.com page loads were blocked by a Cloudflare challenge in this run, so the API response is the page I opened; question links are shown for the reader.
- Not searched: Reddit, Hacker News, GitHub issues, Google autocomplete (not opened in this run). Demand is therefore from Stack Overflow only.
- Candidates that the product cannot demonstrate were dropped (for example an ORM autogenerate question, https://stackoverflow.com/questions/12409724/).
- Coverage: no sitemap was provided, so the assumption is no coverage except the 2023 sample post (index migration, stale). Marked partial where it applies.
- Scores: demand D, fit F, winnability W, each 1 to 3. Demand is judged from the view count on the page (1 under 5,000; 2 under 20,000; 3 above); winnability is judged from last activity date and answer age. Both are judgments, only the counts are page data.
- A single forum post is evidence of a question, not proof of broad demand; rows under 5,000 views are flagged low signal.

## Backlog table

| # | Use case | Evidence (views, votes, last activity) | Coverage | D | F | W | Total | Format | Angle |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Add a NOT NULL column to a big Postgres table without doubling disk | https://stackoverflow.com/questions/2087520/how-to-add-a-not-null-column-to-postgresql-table-without-doubling-its-size-on-di - "How to add a not null column to postgresql table without doubling its size on disk" - 3,722 views, 3 votes, 2017-02-16 (low signal) | no | 2 | 3 | 3 | 8 | tutorial | Show lattice plan flagging the table rewrite and shadow run size |
| 2 | Rename a column or table on a live Postgres system | https://stackoverflow.com/questions/72278957/how-to-practically-rename-tables-and-columns-in-postgresql-on-a-production-syste - "How to practically rename tables and columns in PostgreSQL on a production system?" - 14,800 views, 22 votes, 2025-03-10 | no | 3 | 3 | 2 | 8 | tutorial | Expand and contract rename planned and rolled back by Lattice |
| 3 | Create an index concurrently inside a migration tool | https://stackoverflow.com/questions/20091380/concurrent-db-table-indexing-through-alembic-script - "Concurrent db table indexing through alembic script" - 9,598 views, 29 votes, 2024-10-18 | partial (2023 blog post covers plain CREATE INDEX, stale) | 2 | 3 | 3 | 8 | answer page | Contrast plain index lock risk with CONCURRENTLY in lattice plan |
| 4 | Why an ALTER or trigger migration hangs on table locks | https://stackoverflow.com/questions/57681970/psqlexception-and-lock-issue-when-trigger-added-on-table - "PSQLException and lock issue when trigger added on table" - 4,382 views, 13 votes, 2019-09-06 (low signal) | no | 2 | 3 | 2 | 7 | answer page | Read the lock risk report before apply |
| 5 | Add a unique constraint to a large MySQL table | https://stackoverflow.com/questions/44786328/adding-unique-constraint-to-large-mysql-table - "Adding unique constraint to large MySQL table" - 2,592 views, 2 votes, 2018-11-14 (low signal) | no | 1 | 3 | 3 | 7 | tutorial | Estimate duration in shadow copy first |
| 6 | Throttle ALTER TABLE disk and IO load on MySQL | https://stackoverflow.com/questions/43256401/throttle-alter-table-disk-utilization - "Throttle ALTER TABLE disk utilization" - 574 views, 10 votes, 2017-04-20 (low signal) | no | 1 | 2 | 3 | 6 | answer page | Duration and load estimate before running |
| 7 | CREATE INDEX with pt-online-schema-change | https://stackoverflow.com/questions/26167066/how-do-i-do-a-create-index-with-perconas-pt-online-schema-change-tool - "How do I do a `CREATE INDEX` with Percona's `pt-online-schema-change` tool?" - 14,008 views, 14 votes, 2018-05-23 | no | 2 | 2 | 3 | 7 | comparison | Shadow run vs external online schema change tool |
| 8 | Shrink a varchar column length in Postgres | https://stackoverflow.com/questions/7729287/postgresql-change-the-size-of-a-varchar-column-to-lower-length - "Postgresql - change the size of a varchar column to lower length" - 493,649 views, 249 votes, 2024-03-27 | no | 3 | 3 | 2 | 8 | answer page | Check data fits in shadow copy before apply |
| 9 | Drop multiple columns in Postgres safely | https://stackoverflow.com/questions/13474537/how-to-drop-multiple-columns-in-postgresql - "How to drop multiple columns in PostgreSQL" - 100,750 views, 170 votes, 2023-01-22 | no | 3 | 3 | 2 | 8 | answer page | Destructive change warning in plan |
| 10 | Add ON DELETE CASCADE to an existing constraint | https://stackoverflow.com/questions/10356484/how-to-add-on-delete-cascade-constraints - "How to add "on delete cascade" constraints?" - 224,803 views, 265 votes, 2023-05-19 | no | 3 | 2 | 2 | 7 | answer page | Constraint swap lock risk |
| 11 | Preview the DDL a migration will run before running it | https://stackoverflow.com/questions/61374034/anyway-in-gorm-to-preview-the-schema-ddl-that-will-run-during-migration-before-r - "Anyway in GORM to preview the schema DDL that will run during migration before running it?" - 434 views, 0 votes, 2020-05-14 (low signal) | no | 1 | 3 | 3 | 7 | answer page | lattice plan as a preview step |
| 12 | Dry-run a migration before upgrade | https://stackoverflow.com/questions/51556996/do-a-dry-run-of-an-alembic-upgrade - "Do a dry-run of an Alembic upgrade" - 11,084 views, 23 votes, 2022-06-18 | no | 3 | 3 | 2 | 8 | tutorial (pillar) | Shadow run as a real dry run, with output |
| 13 | Roll back a failed migration | https://stackoverflow.com/questions/686852/rolling-back-a-failed-rails-migration - "Rolling back a failed Rails migration" - 41,537 views, 85 votes, 2017-02-06 | no | 3 | 3 | 2 | 8 | tutorial (pillar) | Automatic rollback when a check fails |
| 14 | Hotfix migrations when versions collide | https://stackoverflow.com/questions/46808993/managing-hotfixes-with-flyway - "Managing hotfixes with Flyway" - 2,574 views, 6 votes, 2019-07-12 (low signal) | no | 1 | 2 | 3 | 6 | answer page | Safe ordering with plan |
| 15 | Run migrations after the database container is ready in Docker | https://stackoverflow.com/questions/52000903/how-to-start-flyway-after-database-initialization-in-docker - "How to start flyway after database initialization in Docker" - 21,948 views, 20 votes, 2019-10-10 | no | 3 | 2 | 2 | 7 | tutorial | Docker compose with Lattice init |
| 16 | Migrations during Kubernetes rolling deployments | https://stackoverflow.com/questions/48877182/kubernetes-rolling-deployments-and-database-migrations - "Kubernetes rolling deployments and database migrations" - 17,800 views, 51 votes, 2021-05-23 | no | 3 | 3 | 2 | 8 | tutorial (pillar) | Run plan as a pre-deploy job |
| 17 | Run schema migrations as part of an AWS CDK deploy | https://stackoverflow.com/questions/64837984/how-to-do-database-schema-migrations-as-part-of-aws-cdk-deploy - "How to do database schema migrations as part of AWS CDK deploy?" - 2,244 views, 9 votes, 2020-11-16 (low signal) | no | 2 | 2 | 3 | 7 | tutorial | Single binary as a deploy step |
| 18 | Fail CI when migrations are missing or unreviewed | https://stackoverflow.com/questions/61374525/how-do-i-check-if-alembic-migrations-need-to-be-generated - "How do I check if Alembic migrations need to be generated?" - 7,730 views, 14 votes, 2025-03-14 | no | 2 | 3 | 3 | 8 | tutorial | lattice plan as a CI gate |
| 19 | SQLite lacks ALTER support so a migration fails | https://stackoverflow.com/questions/30378233/sqlite-lack-of-alter-support-alembic-migration-failing-because-of-this-solutio - "Sqlite lack of ALTER support, Alembic migration failing because of this. Solutions?" - 22,453 views, 29 votes, 2024-07-31 | no | 3 | 2 | 3 | 8 | answer page | Label SQLite beta honestly |
| 20 | Add or delete a column in SQLite | https://stackoverflow.com/questions/8442147/how-to-delete-or-add-column-in-sqlite - "How to delete or add column in SQLITE?" - 463,202 views, 362 votes, 2024-02-04 | no | 3 | 2 | 3 | 8 | answer page | Table rebuild with plan output |
| 21 | Add multiple columns in one SQLite ALTER | https://stackoverflow.com/questions/6172815/sqlite-alter-table-add-multiple-columns-in-a-single-statement - "sqlite alter table add MULTIPLE columns in a single statement" - 98,431 views, 206 votes, 2022-08-17 | no | 3 | 1 | 2 | 6 | answer page | Low fit |
| 22 | ADD COLUMN IF NOT EXISTS in SQLite | https://stackoverflow.com/questions/3604310/alter-table-add-column-if-not-exists-in-sqlite - "ALTER TABLE ADD COLUMN IF NOT EXISTS in SQLite" - 188,051 views, 130 votes, 2023-08-13 | no | 3 | 2 | 3 | 8 | answer page | Idempotent migrations |
| 23 | Safely rename tables that use serial primary keys | https://stackoverflow.com/questions/14649682/safely-rename-tables-using-serial-primary-key-columns - "Safely rename tables using serial primary key columns" - 26,254 views, 26 votes, 2019-03-19 | no | 3 | 3 | 2 | 8 | tutorial | Sequences after rename shown in plan |
| 24 | Use pt-online-schema-change from a migration framework | https://stackoverflow.com/questions/30235230/phinx-and-pt-online-schema-change - "Phinx and pt-online-schema-change" - 509 views, 1 votes, 2015-07-22 (low signal) | no | 1 | 2 | 3 | 6 | comparison | Built-in vs wrapped external tool |
| 25 | Clean or reset the database between tests when using migrations | https://stackoverflow.com/questions/41928924/spring-mvc-cleaning-the-database-between-tests-using-flyway - "Spring MVC - Cleaning the database between tests using Flyway" - 7,523 views, 13 votes, 2019-03-05 | no | 2 | 2 | 3 | 7 | tutorial | Shadow copies as test databases |

## Clusters

Pillar = highest total in the cluster (ties: broadest topic).

- **Migration safety**: rows 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 23, 24. Pillar: row 1 (Add a NOT NULL column to a big Postgres table without doubling disk, total 8).
- **Plan and dry run**: rows 11, 12. Pillar: row 12 (Dry-run a migration before upgrade, total 8).
- **Rollback**: rows 13, 14. Pillar: row 13 (Roll back a failed migration, total 8).
- **Environments**: rows 15. Pillar: row 15 (Run migrations after the database container is ready in Docker, total 7).
- **CI and deploy**: rows 16, 17, 18, 25. Pillar: row 16 (Migrations during Kubernetes rolling deployments, total 8).
- **SQLite (beta)**: rows 19, 20, 21, 22. Pillar: row 19 (SQLite lacks ALTER support so a migration fails, total 8).

## Top 12 for next quarter

| Rank | Row | Use case | Total | Format | Angle |
|---|---|---|---|---|---|
| 1 | 1 | Add a NOT NULL column to a big Postgres table without doubling disk | 8 | tutorial | Show lattice plan flagging the table rewrite and shadow run size |
| 2 | 2 | Rename a column or table on a live Postgres system | 8 | tutorial | Expand and contract rename planned and rolled back by Lattice |
| 3 | 3 | Create an index concurrently inside a migration tool | 8 | answer page | Contrast plain index lock risk with CONCURRENTLY in lattice plan |
| 4 | 8 | Shrink a varchar column length in Postgres | 8 | answer page | Check data fits in shadow copy before apply |
| 5 | 9 | Drop multiple columns in Postgres safely | 8 | answer page | Destructive change warning in plan |
| 6 | 12 | Dry-run a migration before upgrade | 8 | tutorial (pillar) | Shadow run as a real dry run, with output |
| 7 | 13 | Roll back a failed migration | 8 | tutorial (pillar) | Automatic rollback when a check fails |
| 8 | 16 | Migrations during Kubernetes rolling deployments | 8 | tutorial (pillar) | Run plan as a pre-deploy job |
| 9 | 18 | Fail CI when migrations are missing or unreviewed | 8 | tutorial | lattice plan as a CI gate |
| 10 | 19 | SQLite lacks ALTER support so a migration fails | 8 | answer page | Label SQLite beta honestly |
| 11 | 20 | Add or delete a column in SQLite | 8 | answer page | Table rebuild with plan output |
| 12 | 22 | ADD COLUMN IF NOT EXISTS in SQLite | 8 | answer page | Idempotent migrations |

## Competitor gap check

- Atlas has a Migration Safety Checks section covering destructive changes and table locks, and a CI/CD guide (https://atlasgo.io/guides, opened). Lock and safety content is contested; the edge to test is the shadow run with duration estimate, a Lattice 1.0 feature per the sample brief.
- https://atlasgo.io/lint/analyzers was opened; only the page header was read, so analyzer details are not verified.
- Flyway documents undo migrations as a Teams edition feature (https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations, page last updated 21 May 2026, opened). Opening for the rollback cluster: open-source tool with automatic rollback.
- Liquibase docs home (https://docs.liquibase.com/home.html) was opened; no gap analysis done, not verified.

## Sources opened

- https://api.stackexchange.com/2.3/search/advanced (many queries, results above)
- https://atlasgo.io/guides
- https://atlasgo.io/lint/analyzers
- https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations
- https://docs.liquibase.com/home.html
