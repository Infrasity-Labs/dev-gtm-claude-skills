# Example run: Search Keywords

A recorded run of `/github-search-keywords` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice does not show up when people search for the problem we solve. Build us a keyword map for GitHub search and web search, and tell us where to put the terms.

## The result

# Search keyword map for Lattice (discovery/search-keywords-2026-12-29.md)

Sample run notes: Lattice is FICTIONAL (repo not live), so its rank is "not applicable, repo not live". Lattice facts are "based on sample data". Searches were run on 2026-12-29. Search volume: not provided, no tool gave numbers, none reported. Search Console queries: not provided.

## How GitHub search matches (official docs)
Source: https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories . Without an `in:` qualifier only the repository name, description and topics are searched. README text is searched only with `in:readme`. So the About text, name and topics carry the default repo-search ranking; the README matters for web search and for `in:readme` searches.

## Term table
Autosuggest = Google suggest endpoint (https://suggestqueries.google.com/complete/search?client=firefox&q=TERM) returned related completions (Y) or none (N). "People also ask": not available (could not be opened). GitHub rank = Lattice position in the first 30 results of https://github.com/search?type=repositories&q=TERM (pages 1 to 3). Score = relevance + (4 - competition); higher is better. Competition 3 = the top results are established tools (goose, golang-migrate, dbmate, alembic); 2 = mixed; 1 = top results are small or unrelated repos.

| # | Term | Bucket | Autosuggest | Rel | Comp | Lattice rank | Top 3 repos (github.com/...) | Score | Kept |
|---|---|---|---|---|---|---|---|---|---|
| 1 | database migration tool | category | Y | 3 | 3 | n/a, repo not live | pressly/goose, sqlalchemy/alembic, amacneil/dbmate | 4 | yes |
| 2 | database migration cli | category | Y | 3 | 3 | n/a | golang-migrate/migrate, supabase/cli, mattes/migrate | 4 | yes |
| 3 | schema migration tool | category | Y | 3 | 3 | n/a | github/gh-ost, rubenv/sql-migrate, pressly/goose | 4 | yes |
| 4 | postgres migration tool | category | Y | 3 | 3 | n/a | prisma/prisma1, pressly/goose, supabase/pg-toolbelt | 4 | yes |
| 5 | golang migration tool | category | Y | 3 | 3 | n/a | pressly/goose, amacneil/dbmate, scylladb/gocqlx | 4 | yes |
| 6 | database migrations go | category | Y | 3 | 3 | n/a | pressly/goose, golang-migrate/migrate, go-pg/migrations | 4 | yes |
| 7 | safe database migrations | problem | Y | 3 | 1 | n/a | dataplat/dbatools, medz/dart-orm, YasserShkeir/django-safe-migrations | 6 | yes |
| 8 | zero downtime schema change | problem | Y | 2 | 1 | n/a | Shweta-bit58/ShadowBase--Zero-Downtime-Schema-Mitigation-Sandbox, Gaurav-J-Lad/ShadowBase-Zero-Downtime-Schema-Migration-Sandbox, Sam-Farooq/pg-zero-downtime-migrations | 5 | yes |
| 9 | database migration rollback | problem | Y | 3 | 2 | n/a | ensignsheikhhunt/sqlite-migration-workbench, jdboisvert/django-migration-rollback, maxim-oleinik/blade-migrations-laravel | 5 | yes |
| 10 | migration lock risk | problem | N | 3 | 1 | n/a | fr3on/laravel-forecast, Aastha008/migration-hazard-analyzer, zhaizhoux/miglock | 6 | yes |
| 11 | shadow database migration | problem | N | 3 | 1 | n/a | Aditya31032006/agent-safe-migrate, Rajan3103/ShadowBase, srscalzo/shadow-db | 6 | yes |
| 12 | migrations dry run postgres | problem | N | 3 | 1 | n/a | Kinshukmishra1661/gha-dry-run-deploy, NickCirv/migration-dry-run, propugnatorrr-droid/pg-migrate-lock-guard | 6 | yes |
| 13 | flyway alternative | competitor | Y | 2 | 1 | n/a | opentext-idol/myway, AnkBurov/database-update-plugin, traagel/deriddl-rs | 5 | yes |
| 14 | mysql schema migration | category | Y | 3 | 2 | n/a | aimeos/upscheme, howyi/conv, haskell-github-trust/dbmigrations | 5 | yes |
| 15 | database schema management | category | Y | 2 | 2 | n/a | Snowflake-Labs/schemachange, schemahero/schemahero, pgcodekeeper/pgcodekeeper | 4 | yes |
| 16 | liquibase alternative | competitor | Y | 2 | 1 | n/a | AnkBurov/database-update-plugin, aringadre76/sqlshift, saselvan/lakebase-cicd-blueprint | 5 | no: only 5 results; same page and message as term 13 |
| 17 | alembic alternative | competitor | Y | 1 | 1 | n/a | oliverlambson/how2managedb, mehdiben7/openfriendsnewsletter, saselvan/lakebase-cicd-blueprint | 4 | no: Python ORM audience, off-target |
| 18 | atlas alternative database | competitor | N | 2 | 1 | n/a | Marczelloo/atlashub (1 result) | 5 | no: only 1 result, term is ambiguous |
| 19 | sqlite migration tool | category | Y | 1 | 3 | n/a | pressly/goose, amacneil/dbmate, taylorwilsdon/open-webui-postgres-migration | 2 | no: SQLite is beta (sample) |
| 20 | online schema change mysql | problem | Y | 1 | 1 | n/a | konrness/mysql-online-schema-change, winebarrel/activerecord-mysql-online-schema-change, lejpower/MySQL_online_schema_change | 4 | no: Lattice is not an online schema change tool |
| 21 | rollback failed database migration | problem | N | 3 | not searched | n/a | not searched | n/a | no: considered, no GitHub search run, no suggest result |
| 22 | postgres alter table lock timeout | problem | N | 2 | not searched | n/a | not searched | n/a | no: considered, not searched |
| 23 | how to test database migrations before production | problem | N | 3 | not searched | n/a | not searched | n/a | no: blog topic, not a repo field |
| 24 | database migration ci github actions | task | N | 2 | not searched | n/a | not searched | n/a | no: considered, not searched |
| 25 | cockroachdb migration tool | task | Y | 1 | not searched | n/a | not searched | n/a | no: CockroachDB is not supported (sample issue 412) |
| 26 | migrate mysql schema without downtime | problem | N | 2 | not searched | n/a | not searched | n/a | no: considered, not searched |
| 27 | lock_timeout migration | error/task | N | 2 | not searched | n/a | not searched | n/a | no: considered, not searched |
| 28 | schema drift detection tool | task | N | 1 | not searched | n/a | not searched | n/a | no: not a Lattice feature in the brief |
| 29 | database migration lint | task | N | 1 | not searched | n/a | not searched | n/a | no: not a Lattice feature in the brief |
| 30 | estimate migration duration postgres | task | N | 3 | not searched | n/a | not searched | n/a | no: considered, not searched (a real Lattice feature; use in docs headings) |

Comparable repo (real) to show the method on a live repo: https://github.com/pressly/goose ranks 1st for "golang migration tool", 1st for "sqlite migration tool", 1st for "database migrations go", 1st for "database migration tool", 2nd for "postgres migration tool", 3rd for "schema migration tool", and not in the first 30 for "database migration rollback", "safe database migrations" and "database schema management". Its About text is "A database migration tool. Supports SQL migrations and Go functions." and its topics include database-migrations, golang, postgres, mysql, sqlite (https://github.com/pressly/goose). That fits the docs: name, description and topics drive default search (inference, not proven).

## Top 15 (kept terms, in score order)
safe database migrations (6), migration lock risk (6), shadow database migration (6), migrations dry run postgres (6), database migration rollback (5), zero downtime schema change (5), flyway alternative (5), mysql schema migration (5), database migration tool (4), database migration cli (4), schema migration tool (4), postgres migration tool (4), golang migration tool (4), database migrations go (4), database schema management (4).
Read: the head terms are crowded by goose, dbmate, golang-migrate and alembic. The problem-led terms (safe, rollback, lock risk, shadow, dry run) return small or off-topic repos, so a repo that uses them in its About text can reach page 1. Terms with no autosuggest result (lock risk, shadow, dry run) have no demand evidence; use them as feature words, not as the main bet.

## Placement edits
| Term | Field |
|---|---|
| safe database migrations | About text, README H1 line 2, docs H1 of the quickstart |
| database migration rollback | README section heading "Automatic rollback", docs heading, topic `database-migrations` |
| migration lock risk | README feature bullet, docs heading "Read the lock risk report" |
| shadow database migration | README heading for the shadow run feature, example repo name `lattice-examples-shadow-run` |
| migrations dry run postgres | docs heading, README paragraph under "Plan mode" |
| zero downtime schema change | docs FAQ only; Lattice's brief claims lock risk and rollback, not zero downtime, so do not put it in About |
| flyway alternative | docs page "Lattice vs Flyway" with factual comparison, not in About, name or topics (trademark) |
| mysql schema migration | About text, topic `mysql`, README intro |
| database migration tool, cli | repo About text, README H1 (`Lattice: database migration CLI`), topic `database-migrations` |
| schema migration tool | topic `schema-migration`, docs heading |
| postgres migration tool | topic `postgresql`, README intro |
| golang migration tool, database migrations go | topics `golang` and `go`, README install section ("written in Go, single binary") |
| database schema management | docs site title tag |

## Placement changes for the top 5 terms
1. safe database migrations: About becomes "Safe database migrations for Postgres and MySQL: plan, shadow-run and auto-rollback. Go CLI." and README H1 becomes "Lattice: database migration CLI for PostgreSQL and MySQL".
2. database migration rollback: new README H2 "Automatic rollback when checks fail".
3. migration lock risk: README H2 "See lock risk and estimated duration before you apply".
4. shadow database migration: README H2 "Run a migration in a shadow copy first".
5. migrations dry run postgres: docs page "Dry-run a Postgres migration with plan mode".
Each is written once, in a heading or the first sentence, not repeated.

## Recheck plan
Re-run the same 15 GitHub searches (pages 1 to 3) and the suggest checks on 2027-01-26 (4 weeks after edits), record Lattice's position or "not in the first 30 results", and compare with this baseline of "repo not live". GitHub's own ranking can change; no ranking is promised.

## Sources
https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories ; https://github.com/search?type=repositories&q=<term> for each term above; https://suggestqueries.google.com/complete/search?client=firefox&q=<term> ; https://github.com/pressly/goose
