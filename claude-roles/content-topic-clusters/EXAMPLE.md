# Example run: Topic Clusters

A recorded run of `/content-topic-clusters` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I have the keyword list from the keyword finder and the use-case ideas from mining. Turn them into pillar and spoke clusters for the Lattice blog, map our existing posts, and give me a 12-week calendar and an internal link plan.

## The result

# Topic clusters: Lattice (FICTIONAL product, based on sample data)

Intended path: `topic-research/topic-clusters-2026-12-29.md`. Run date 2026-12-29.

## Assumptions

- Keyword list: the 41 rows of the keyword finder test (an earlier sample run, numbered #1 to #41), plus 2 keywords found in this run's search checks (#42, #43, marked NEW below). Use-case ideas from the use-case mining test (J1 to J12) are used as extra topic ideas where a cluster needed a fifth supporting post; those have no researched keyword yet and say "keyword to research".
- Product: FICTIONAL Lattice from `product-brief.md` (Go CLI; PostgreSQL, MySQL, SQLite beta; shadow run in 1.0 in six weeks). Fit judgements use only that brief.
- Existing posts: only 7 blog URLs are known, taken from the FICTIONAL exports `search-console-export.csv` and `analytics-export.csv`. The brief says the blog has 14 posts, so 7 posts are unknown to me and not listed. No other URL is invented.
- Capacity: not given. Assumed 4 posts per month, run as 1 post per week, so 12 posts in 12 weeks. Refreshes count as posts.
- Google's results page cannot be fetched here. SERP checks use the web search tool's result lists; the order is that tool's order.
- Planned URLs are labelled "planned" and are proposals, not existing pages.

## Normalised keyword list

Merged on step 1: #13 and #14 (flyway alternative, liquibase alternative) share results (https://devtoollab.com/blog/best-database-migration-tools appeared in both result sets) so they target one post. #18 and #19 share the same pages (https://schemadrawer.com/blog/alembic-autogenerate-pitfalls, the Alembic docs, https://github.com/sqlalchemy/alembic/discussions/1856). #7, #8 and #9 share https://dev.to/code_with_kyryl/create-index-is-a-write-outage-in-disguise-4abo. #5 and #6 share the ALTER TABLE results (https://schemity.com/blog/postgres-add-not-null-column-large-table, https://www.postgresql.org/docs/current/sql-altertable.html). #2 and #10 share https://aidtoolstack.com/how-it-works/zero-downtime-migrations and https://encore.dev/articles/zero-downtime-migration. #34 and #35 share https://gopherforge.app/news/go-sqlite-schema-migrations-alter-table-rebuild. No case, plural or word-order duplicates remained in the 41 rows.

Added in this run (NEW):
- #42 flyway undo vs liquibase rollback: results seen at https://www.bytebase.com/blog/flyway-vs-liquibase/, https://stevenpg.com/posts/flyway-vs-liquibase-2026/, https://www.jusdb.com/blog/liquibase-vs-flyway-database-migration-comparison, https://gregale.dev/articles/liquibase-vs-flyway. Different pages from the "flyway vs liquibase" results, so it gets its own post.
- #43 mysql online ddl vs gh-ost: https://adaptdatabase.com/comparison-tools/comparison-1.html titled "gh-ost, pt-online-schema-change or Native Online DDL?" in the gh-ost results.

## SERP checks (what decided the groupings)

- Disjoint results, so separate pages: "flyway vs liquibase" (https://cloudinfraweekly.com/compare/flyway-vs-liquibase, https://atlasgo.io/guides/flyway-vs-liquibase, https://codewithsql.com/compare/flyway-vs-liquibase) versus "flyway undo vs liquibase rollback" (the Bytebase, Gregale and JusDB pages above).
- "postgres zero downtime migration" results (https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide, https://encore.dev/articles/zero-downtime-migration, https://wowsql.com/blog/postgres-schema-migrations-zero-downtime, https://ramansaini.in/blog/zero-downtime-postgres-migrations, https://ferdousazad.com/blog/postgres-zero-downtime-migrations) overlap with the expand and contract, lock_timeout, rename and backfill topics, so those are spokes of one pillar, not separate hubs. "postgres alter table lock" has different pages (http://coroot.com/sre-lab/postgres-alter-table-lock, https://www.phenomic.io/adding-a-column-to-a-large-postgresql-table-safely, https://andriiboyko.com/articles/migrating-large-table-without-locking-production), so it is its own spoke.
- "flyway alternative" and "liquibase alternative" results (https://encore.dev/articles/database-migration-tools, https://encore.dev/articles/liquibase-alternatives, https://devtoollab.com/blog/best-database-migration-tools, https://alternativeto.net/software/flyway) overlap partly, so one post covers both.
- Test-in-CI results (https://encore.dev/articles/test-database-migrations, https://www.warpbuild.com/solutions/database-migrations-github-actions, https://postgres.ai/docs/db-migration-checker, https://schemadrawer.com/blog/testing-database-migrations-with-docker) are all vendor guides on the same theme, so one hub fits.
- Go, SQLite and MySQL results are in the sources list below.

## Cluster table

Cluster summary: 6 clusters, 6 pillars (3 existing, 3 new), 31 supporting posts (29 new planned, 2 existing). Status: existing posts are mapped by URL; "planned" URLs do not exist yet.

| Cluster | Role | Page | Target keyword | Type | Stage | Status | URL |
|---|---|---|---|---|---|---|---|
| C1 Postgres schema changes without downtime | Pillar P1 | Zero-downtime Postgres migrations (pillar) | #1 postgres zero downtime migration | tutorial (long form) | consideration | existing, REFRESH | /blog/postgres-zero-downtime-migrations |
| C1 Postgres schema changes without downtime | Supporting S1.1 | How ALTER TABLE locks a Postgres table: lock levels and what to check first | #4 postgres alter table lock | troubleshooting | awareness | new | planned: /blog/postgres-alter-table-lock |
| C1 Postgres schema changes without downtime | Supporting S1.2 | lock_timeout and retries for Postgres migrations | #3 postgres lock_timeout migration | troubleshooting | awareness | new | planned: /blog/postgres-lock-timeout-migrations |
| C1 Postgres schema changes without downtime | Supporting S1.3 | Add a NOT NULL or default column to a big Postgres table | #5 add not null column to large table postgres; #6 postgres add column with default lock | tutorial | awareness | new | planned: /blog/postgres-add-not-null-column |
| C1 Postgres schema changes without downtime | Supporting S1.4 | CREATE INDEX CONCURRENTLY: failures, invalid indexes and transactions | #7 create index concurrently postgres; #8 create index concurrently invalid index; #9 create index concurrently inside transaction migration | troubleshooting | awareness | new | planned: /blog/postgres-create-index-concurrently |
| C1 Postgres schema changes without downtime | Supporting S1.5 | Rename a column with expand and contract | #2 expand and contract migration pattern; #10 rename column zero downtime postgres | tutorial | awareness | new | planned: /blog/postgres-rename-column-expand-contract |
| C1 Postgres schema changes without downtime | Supporting S1.6 | Backfill a large Postgres table in batches | #11 backfill large table postgres batches | tutorial | awareness | new | planned: /blog/postgres-backfill-in-batches |
| C2 Test migrations before production | Pillar P2 | Test database migrations in CI (pillar) | #25 test database migrations in ci | tutorial (long form) | consideration | new | planned: /blog/test-database-migrations |
| C2 Test migrations before production | Supporting S2.1 | Run database migrations in GitHub Actions | #26 database migrations github actions | tutorial | consideration | new | planned: /blog/database-migrations-github-actions |
| C2 Test migrations before production | Supporting S2.2 | Test a migration against production-sized data | #27 test migration against production data | tutorial | consideration | new | planned: /blog/test-migration-production-data |
| C2 Test migrations before production | Supporting S2.3 | Preview migration SQL: dry run and plan before apply | #28 preview migration sql before running | tutorial | consideration | new | planned: /blog/preview-migration-sql-dry-run |
| C2 Test migrations before production | Supporting S2.4 | Tools that analyse Postgres migration locks, compared | #39 postgres migration lock analysis | comparison | decision | new | planned: /blog/postgres-migration-lock-analysis-tools |
| C2 Test migrations before production | Supporting S2.5 | Check the schema after the migration, not only the SQL (topic from use-case mining J11, keyword to research) | none yet (keyword to research) | tutorial | consideration | new | planned: /blog/check-schema-after-migration |
| C3 Rollback and recovery | Pillar P3 | Database migration rollback (pillar) | #22 database migration rollback | explainer (long form) | consideration | existing, REFRESH | /blog/migration-rollback-guide |
| C3 Rollback and recovery | Supporting S3.1 | Flyway undo migrations: what they do and what they cost | #23 flyway undo migrations | tutorial | consideration | new | planned: /blog/flyway-undo-migrations |
| C3 Rollback and recovery | Supporting S3.2 | Roll back or roll forward a failed migration | #24 rollback vs roll forward database migration | explainer | awareness | new | planned: /blog/rollback-vs-roll-forward |
| C3 Rollback and recovery | Supporting S3.3 | Flyway undo vs Liquibase rollback | #42 flyway undo vs liquibase rollback | comparison | decision | new | planned: /blog/flyway-undo-vs-liquibase-rollback |
| C3 Rollback and recovery | Supporting S3.4 | A migration died halfway: get back to a known state (use-case J2, keyword to research) | none yet (keyword to research) | troubleshooting | awareness | new | planned: /blog/failed-migration-recovery |
| C3 Rollback and recovery | Supporting S3.5 | Down migrations you have never run are not a rollback plan (use-case J3, keyword to research) | none yet (keyword to research) | tutorial | consideration | new | planned: /blog/test-down-migrations |
| C4 Choosing a migration tool | Pillar P4 | Database migration tools compared (pillar) | #16 best database migration tools | comparison (long form) | decision | new | planned: /blog/database-migration-tools-compared |
| C4 Choosing a migration tool | Supporting S4.1 | Flyway vs Liquibase | #12 flyway vs liquibase | comparison | decision | existing, REFRESH | /blog/flyway-vs-liquibase |
| C4 Choosing a migration tool | Supporting S4.2 | Flyway and Liquibase alternatives | #13 flyway alternative; #14 liquibase alternative | comparison | decision | new | planned: /blog/flyway-liquibase-alternatives |
| C4 Choosing a migration tool | Supporting S4.3 | Lattice vs Atlas | #15 atlas vs flyway | comparison | decision | new | planned: /blog/lattice-vs-atlas |
| C4 Choosing a migration tool | Supporting S4.4 | Single-binary open source migration tools | #17 open source database migration tool single binary | comparison | decision | new | planned: /blog/single-binary-migration-tools |
| C4 Choosing a migration tool | Supporting S4.5 | Versioned or declarative migrations: how to choose (use-case J9, keyword to research) | none yet (keyword to research) | explainer | consideration | new | planned: /blog/versioned-vs-declarative-migrations |
| C5 Go and SQLite migrations | Pillar P5 | Go database migration tools (pillar) | #33 go database migration tools | comparison (long form) | consideration | new | planned: /blog/go-database-migration-tools |
| C5 Go and SQLite migrations | Supporting S5.1 | golang-migrate vs goose | #32 golang-migrate vs goose | comparison | decision | new | planned: /blog/golang-migrate-vs-goose |
| C5 Go and SQLite migrations | Supporting S5.2 | SQLite migrations in Go | #34 sqlite migrations go; #35 sqlite alter table rebuild 12 step | tutorial | awareness | existing, KEEP and extend | /blog/sqlite-migrations-go |
| C5 Go and SQLite migrations | Supporting S5.3 | golang-migrate dirty database: how to fix it | #36 golang-migrate dirty database | troubleshooting | awareness | new | planned: /blog/golang-migrate-dirty-database |
| C5 Go and SQLite migrations | Supporting S5.4 | Duplicate migration versions across branches (goose and any tool; use-case J8) | #37 goose create duplicate migration versions | troubleshooting | awareness | new | planned: /blog/duplicate-migration-versions |
| C5 Go and SQLite migrations | Supporting S5.5 | Move from golang-migrate or goose to Lattice (topic idea, keyword to research) | none yet (keyword to research) | tutorial | decision | new | planned: /blog/migrate-from-golang-migrate-goose |
| C6 MySQL online schema change | Pillar P6 | MySQL online schema change (pillar) | #29 mysql online schema change | tutorial (long form) | consideration | existing, KEEP | /blog/mysql-online-schema-change |
| C6 MySQL online schema change | Supporting S6.1 | gh-ost vs pt-online-schema-change | #30 gh-ost vs pt-online-schema-change | comparison | decision | new | planned: /blog/gh-ost-vs-pt-osc |
| C6 MySQL online schema change | Supporting S6.2 | gh-ost fails with "ghc table does not exist" | #31 gh-ost ghc table does not exist | troubleshooting | awareness | new | planned: /blog/gh-ost-ghc-table-does-not-exist |
| C6 MySQL online schema change | Supporting S6.3 | MySQL native online DDL vs gh-ost | #43 mysql online ddl vs gh-ost | comparison | consideration | new | planned: /blog/mysql-online-ddl-vs-gh-ost |
| C6 MySQL online schema change | Supporting S6.4 | Change a column on a table with a hundred million rows (use-case J6, keyword to research) | none yet (keyword to research) | tutorial | awareness | new | planned: /blog/mysql-large-table-column-change |
| C6 MySQL online schema change | Supporting S6.5 | Check MySQL lock risk with a shadow run (topic idea, keyword to research) | none yet (keyword to research) | tutorial | consideration | new | planned: /blog/mysql-lock-risk-shadow-run |

## Keyword accounting (every keyword appears once)

| # | Keyword | Assigned to |
|---|---|---|
| 1 | postgres zero downtime migration | C1 P1 |
| 2 | expand and contract migration pattern | C1 S1.5 |
| 3 | postgres lock_timeout migration | C1 S1.2 |
| 4 | postgres alter table lock | C1 S1.1 |
| 5 | add not null column to large table postgres | C1 S1.3 |
| 6 | postgres add column with default lock | C1 S1.3 |
| 7 | create index concurrently postgres | C1 S1.4 |
| 8 | create index concurrently invalid index | C1 S1.4 |
| 9 | create index concurrently inside transaction migration | C1 S1.4 |
| 10 | rename column zero downtime postgres | C1 S1.5 |
| 11 | backfill large table postgres batches | C1 S1.6 |
| 12 | flyway vs liquibase | C4 S4.1 |
| 13 | flyway alternative | C4 S4.2 |
| 14 | liquibase alternative | C4 S4.2 |
| 15 | atlas vs flyway | C4 S4.3 |
| 16 | best database migration tools | C4 P4 |
| 17 | open source database migration tool single binary | C4 S4.4 |
| 18 | alembic autogenerate | UNASSIGNED |
| 19 | alembic autogenerate not detecting changes | UNASSIGNED |
| 20 | alembic multiple heads | UNASSIGNED |
| 21 | alembic autogenerate in ci cd | UNASSIGNED |
| 22 | database migration rollback | C3 P3 |
| 23 | flyway undo migrations | C3 S3.1 |
| 24 | rollback vs roll forward database migration | C3 S3.2 |
| 25 | test database migrations in ci | C2 P2 |
| 26 | database migrations github actions | C2 S2.1 |
| 27 | test migration against production data | C2 S2.2 |
| 28 | preview migration sql before running | C2 S2.3 |
| 29 | mysql online schema change | C6 P6 |
| 30 | gh-ost vs pt-online-schema-change | C6 S6.1 |
| 31 | gh-ost ghc table does not exist | C6 S6.2 |
| 32 | golang-migrate vs goose | C5 S5.1 |
| 33 | go database migration tools | C5 P5 |
| 34 | sqlite migrations go | C5 S5.2 |
| 35 | sqlite alter table rebuild 12 step | C5 S5.2 |
| 36 | golang-migrate dirty database | C5 S5.3 |
| 37 | goose create duplicate migration versions | C5 S5.4 |
| 38 | flyway validateOnMigrate slow | UNASSIGNED |
| 39 | postgres migration lock analysis | C2 S2.4 |
| 40 | lattice migration tool | UNASSIGNED |
| 41 | ai generated sql migration validation | UNASSIGNED |
| 42 (NEW) | flyway undo vs liquibase rollback | C3 S3.3 |
| 43 (NEW) | mysql online ddl vs gh-ost | C6 S6.3 |

### Unassigned list with reasons

- #18 alembic autogenerate: Alembic is Python and ORM-bound; the brief gives Lattice no Alembic or model-autogenerate answer, so no pillar. Existing /blog/alembic-autogenerate-pitfalls keeps its stable traffic (sample export: 380 to 390 clicks).
- #19 alembic autogenerate not detecting changes: Same results as #18 (schemadrawer, Alembic docs, GitHub discussion). Handled by the same existing page.
- #20 alembic multiple heads: Python-only, one Hacker News post as evidence, no product answer.
- #21 alembic autogenerate in ci cd: Alembic-specific CI question; SERP not checked in this run and fit is weak. Revisit after cluster C2 ships.
- #38 flyway validateOnMigrate slow: Flyway on the JVM; the evidence is a single GitHub issue and Lattice has no answer.
- #40 lattice migration tool: Brand query. Served by the docs home and /blog/lattice-quickstart; not a content cluster keyword.
- #41 ai generated sql migration validation: Fit unclear: the brief says nothing about AI agents. Do not build a pillar on it.

## Existing URLs mapped (keep, refresh or merge)

Evidence for decisions is the FICTIONAL Search Console export (clicks and position, previous 90 days then last 90 days).

| Existing URL | Cluster | Decision | Why (sample data) |
|---|---|---|---|
| /blog/postgres-zero-downtime-migrations | C1 pillar | REFRESH | clicks 640 to 410, position 4.1 to 6.8. The sample `draft-post.md` ("How to run a zero-downtime Postgres migration", published 2024-02-10, updated never) looks like this post (not confirmed). It says Postgres 14 is the newest, while https://www.postgresql.org/docs/current/sql-altertable.html is the Documentation: 19 page at run time; it also claims Lattice is "the fastest migration tool available" with no evidence and links to /docs/old-cli. Fix those in the refresh. |
| /blog/migration-rollback-guide | C3 pillar | REFRESH | clicks 300 to 120, position 5.5 to 11.2, the largest drop. Official Flyway doc on this topic was updated 18 August 2026 (https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy). |
| /blog/flyway-vs-liquibase | C4 supporting | REFRESH | clicks 520 to 260, position 3.9 to 7.4. In the attribution sample, first-touch from this page gave 2 signups, both paid. |
| /blog/mysql-online-schema-change | C6 pillar | KEEP | stable: clicks 210 to 205, position 6.3 to 6.2. Atlas published a MySQL online schema change post on 2026-12-14 (https://atlasgo.io/blog); review in the backlog. |
| /blog/sqlite-migrations-go | C5 supporting | KEEP and extend | stable: 90 to 95 clicks, position 8.0 to 7.8; add the ALTER TABLE rebuild section (#35). SQLite is beta in the brief, so do not oversell. |
| /blog/alembic-autogenerate-pitfalls | none (unassigned #18, #19) | KEEP | stable: 380 to 390 clicks. No cluster because Lattice has no Alembic answer. Do not link to it as if Lattice replaces Alembic. |
| /blog/lattice-quickstart | none (brand) | KEEP | brand query "lattice migration tool" at position 2.1 to 1.9. It is a link target for every cluster. |
| /docs/quickstart, /pricing, / | none | KEEP | link targets and conversion pages, not cluster content. |
| Merge candidates | | none | No existing posts target the same query. Unknown: the 7 posts not in the exports. |

## Cannibalisation list

1. Pillar P1 (/blog/postgres-zero-downtime-migrations) versus new S1.1 to S1.6: the pillar must keep the head term "postgres zero downtime migration"; each spoke owns its own task keyword and none may use the head term as its title.
2. P3 (/blog/migration-rollback-guide) versus S3.1 to S3.3: rollback is the head term of P3; Flyway-specific and comparison keywords belong to the spokes.
3. /blog/lattice-quickstart versus /docs/quickstart: both are last-touch pages in the attribution sample. Possible overlap on first-run queries; not verified in Search Console (the export has no query for /docs/quickstart). Decide which owns "lattice quickstart" after checking.
4. S4.2 (flyway and liquibase alternatives) versus S4.1 (flyway vs liquibase): different intent (choose versus compare); keep titles distinct.
5. P4 (tools compared) versus P5 (Go tools): P4 must not drift into Go-only tools; P5 owns them.

## Link map

Rule: each spoke links up to its pillar; the pillar links down to every spoke; each spoke has 2 to 3 sideways links. Every page links to /docs/quickstart once.

- C1 Postgres schema changes without downtime: pillar P1 Zero-downtime Postgres migrations (pillar)
  - P1 links down to: S1.1, S1.2, S1.3, S1.4, S1.5, S1.6
  - S1.1 links up to P1; sideways to S1.2, S1.3
  - S1.2 links up to P1; sideways to S1.1, S1.4
  - S1.3 links up to P1; sideways to S1.1, S1.6
  - S1.4 links up to P1; sideways to S1.2, S1.3
  - S1.5 links up to P1; sideways to S1.3, S1.6
  - S1.6 links up to P1; sideways to S1.3, S1.5
- C2 Test migrations before production: pillar P2 Test database migrations in CI (pillar)
  - P2 links down to: S2.1, S2.2, S2.3, S2.4, S2.5
  - S2.1 links up to P2; sideways to S2.2, S2.3
  - S2.2 links up to P2; sideways to S2.1, S2.4, S2.5
  - S2.3 links up to P2; sideways to S2.1, S2.2
  - S2.4 links up to P2; sideways to S2.2, S2.3
  - S2.5 links up to P2; sideways to S2.2, S2.3
- C3 Rollback and recovery: pillar P3 Database migration rollback (pillar)
  - P3 links down to: S3.1, S3.2, S3.3, S3.4, S3.5
  - S3.1 links up to P3; sideways to S3.2, S3.3
  - S3.2 links up to P3; sideways to S3.1, S3.4
  - S3.3 links up to P3; sideways to S3.1, S3.5
  - S3.4 links up to P3; sideways to S3.2, S3.5
  - S3.5 links up to P3; sideways to S3.4, S3.3
- C4 Choosing a migration tool: pillar P4 Database migration tools compared (pillar)
  - P4 links down to: S4.1, S4.2, S4.3, S4.4, S4.5
  - S4.1 links up to P4; sideways to S4.2, S4.3
  - S4.2 links up to P4; sideways to S4.1, S4.4
  - S4.3 links up to P4; sideways to S4.1, S4.5
  - S4.4 links up to P4; sideways to S4.2, S4.5
  - S4.5 links up to P4; sideways to S4.3, S4.4
- C5 Go and SQLite migrations: pillar P5 Go database migration tools (pillar)
  - P5 links down to: S5.1, S5.2, S5.3, S5.4, S5.5
  - S5.1 links up to P5; sideways to S5.2, S5.5
  - S5.2 links up to P5; sideways to S5.1, S5.3
  - S5.3 links up to P5; sideways to S5.2, S5.4
  - S5.4 links up to P5; sideways to S5.3, S5.1
  - S5.5 links up to P5; sideways to S5.1, S5.4
- C6 MySQL online schema change: pillar P6 MySQL online schema change (pillar)
  - P6 links down to: S6.1, S6.2, S6.3, S6.4, S6.5
  - S6.1 links up to P6; sideways to S6.2, S6.3
  - S6.2 links up to P6; sideways to S6.1, S6.4
  - S6.3 links up to P6; sideways to S6.1, S6.4
  - S6.4 links up to P6; sideways to S6.3, S6.5
  - S6.5 links up to P6; sideways to S6.4, S6.1
- Cross-cluster links (one each, kept few): S1.1 to S2.3 (lock check then dry run), S3.4 to S1.4 (failed concurrent index), S4.3 to S5.1 (Go tools), S6.5 to S2.2 (shadow run walk-through).

## 12-week publishing calendar

Capacity: 1 post per week (4 per month), refreshes count. Order: C1 first (existing pillar is sliding and the keyword SERPs for its spokes are weak to medium), then C2 (best fit with the shadow run launching in six weeks), then C3. Pillars publish or refresh only after 3 spokes are live. Posts: 12 of 12 capacity used. Note: week 1 post S1.1 matches the keyword finder's recommended first page (ALTER TABLE lock); the shadow-run angle for it should be reviewed against the Lattice 1.0 date.

| Week | Post | Cluster | Page | Action |
|---|---|---|---|---|
| W1 | S1.1 | C1 | How ALTER TABLE locks a Postgres table: lock levels and what to check first | new |
| W2 | S1.3 | C1 | Add a NOT NULL or default column to a big Postgres table | new |
| W3 | S1.4 | C1 | CREATE INDEX CONCURRENTLY: failures, invalid indexes and transactions | new |
| W4 | P1 | C1 | Zero-downtime Postgres migrations (pillar) | pillar refresh (3 spokes live) |
| W5 | S2.2 | C2 | Test a migration against production-sized data | new |
| W6 | S2.3 | C2 | Preview migration SQL: dry run and plan before apply | new |
| W7 | S2.1 | C2 | Run database migrations in GitHub Actions | new |
| W8 | P2 | C2 | Test database migrations in CI (pillar) | pillar (3 spokes live) |
| W9 | S3.1 | C3 | Flyway undo migrations: what they do and what they cost | new |
| W10 | S3.2 | C3 | Roll back or roll forward a failed migration | new |
| W11 | S3.4 | C3 | A migration died halfway: get back to a known state (use-case J2, keyword to research) | new |
| W12 | P3 | C3 | Database migration rollback (pillar) | pillar refresh (3 spokes live) |

## Backlog (after week 12, in order)

Order: finish the rest of C1, C2 and C3; then C4 (tool choice, after the product has shipped 1.0 and the comparison facts can be rechecked), then C5, then C6. Pillars sit after their third spoke. P6 is an existing page: only update its links once S6.1 to S6.3 are live.

1. S1.2 lock_timeout and retries for Postgres migrations
2. S1.5 Rename a column with expand and contract
3. S1.6 Backfill a large Postgres table in batches
4. S2.4 Tools that analyse Postgres migration locks, compared
5. S2.5 Check the schema after the migration, not only the SQL (topic from use-case mining J11, keyword to research)
6. S3.3 Flyway undo vs Liquibase rollback
7. S3.5 Down migrations you have never run are not a rollback plan (use-case J3, keyword to research)
8. S4.1 Flyway vs Liquibase
9. S4.2 Flyway and Liquibase alternatives
10. S4.3 Lattice vs Atlas
11. P4 Database migration tools compared (pillar)
12. S4.4 Single-binary open source migration tools
13. S4.5 Versioned or declarative migrations: how to choose (use-case J9, keyword to research)
14. S5.2 SQLite migrations in Go
15. S5.1 golang-migrate vs goose
16. S5.3 golang-migrate dirty database: how to fix it
17. P5 Go database migration tools (pillar)
18. S5.4 Duplicate migration versions across branches (goose and any tool; use-case J8)
19. S5.5 Move from golang-migrate or goose to Lattice (topic idea, keyword to research)
20. S6.1 gh-ost vs pt-online-schema-change
21. S6.2 gh-ost fails with "ghc table does not exist"
22. S6.3 MySQL native online DDL vs gh-ost
23. P6 MySQL online schema change (pillar)
24. S6.4 Change a column on a table with a hundred million rows (use-case J6, keyword to research)
25. S6.5 Check MySQL lock risk with a shadow run (topic idea, keyword to research)

## Sources opened

Search result lists and extracts reused from the keyword finder run (same day) and three searches made in this run ("flyway alternative", "liquibase alternative", "flyway undo migrations rollback liquibase rollback comparison"). URLs actually used for decisions are quoted inline above. Additional pages: https://www.postgresql.org/docs/current/sql-altertable.html, https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy, https://atlasgo.io/blog. Samples read: `product-brief.md`, `search-console-export.csv`, `analytics-export.csv`, `draft-post.md`. Result lists for MySQL (https://www.bytebase.com/blog/gh-ost-vs-pt-online-schema-change, https://www.vincentschmalbach.com/choose-between-gh-ost-and-pt-online-schema-change-for-a-large-mysql-table, https://github.com/github/gh-ost/issues/1622), Go (https://clis.dev/compare/golang-migrate-vs-goose, https://schemadrawer.com/blog/go-migration-tools-compared, https://www.zero-downtime-schema.com/database-migration-fundamentals-tool-selection/migration-tool-comparison/choosing-a-migration-tool-for-go-services, https://github.com/pressly/goose/issues/1116) and SQLite (https://dev.to/ouma_ouma/mastering-database-migrations-in-go-with-golang-migrate-and-sqlite-3jhb) are from the same run.

## Not verified

- Search volume and difficulty (no export beyond the 7 FICTIONAL queries).
- Google rankings (search tool order only). SERP overlap was judged from visible titles and extracts, not from full ranking lists.
- The 7 unknown existing posts; any of them could cannibalise a planned page.
- Whether the Lattice facts in the brief (shadow run, MySQL support depth) hold: FICTIONAL.
- Planned URLs and slugs are proposals.
