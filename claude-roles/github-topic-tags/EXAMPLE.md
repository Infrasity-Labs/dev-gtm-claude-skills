# Example run: Topic Tags

A recorded run of `/github-topic-tags` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are launching Lattice 1.0 in six weeks. Which topics should we set on our GitHub repo, and fix our About box so people can find us?

## The result

# Topic tags for Lattice (discovery/topic-tags-2026-12-29.md)

Sample run notes: Lattice (github.com/lattice-sample/lattice) is FICTIONAL and cannot be opened. Lattice facts below are "based on sample data". Topic pages and competitor repos are real and were opened on 2026-12-29.

## Current state
- Topics: not verified (repo not openable). The sample README is "A tool for database stuff." which suggests none or generic topics (inference, not observed).
- About description: not verified. Website field: not verified. Social preview image: not verified.
- Sample facts: Go single binary, PostgreSQL and MySQL, SQLite beta, Apache-2.0, 1,900 stars (based on sample data).

## Topic rules (current GitHub docs)
Source: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics
- Use lowercase letters, numbers and hyphens; 50 characters or less; no more than 20 topics per repo. Suggested topics are generated from public repo content and can be accepted or declined.

## Competitor and neighbour topics (repo pages opened)
| Repo (URL) | Topics seen |
|---|---|
| https://github.com/flyway/flyway | aurora, continuous-delivery, continuous-deployment, database, database-administration, database-deployment, database-management, database-migrations, db2, devops, flyway, java, java-library, mariadb, mysql, postgresql, redgate, sql, sqlserver |
| https://github.com/liquibase/liquibase | continuous-delivery, continuous-deployment, database, database-administration, database-management, database-migrations, db2, devops, hacktoberfest, java, java-library, liquibase, mariadb, mysql, oracle, sql, sqlserver |
| https://github.com/sqlalchemy/alembic | python, sql, sqlalchemy |
| https://github.com/golang-migrate/migrate | aws-s3, cassandra, database, databases, go, golang, google-cloud-spanner, google-cloud-storage, hacktoberfest, mariadb, migration, migrations, mongodb, mysql, neo4j, postgres, spanner, sql, sqlite |
| https://github.com/pressly/goose | database, database-migrations, go, golang, migration, migrations, mysql, postgres, postgresql, schema, sql, sqlite |
| https://github.com/ariga/atlas | none (page data shows an empty topics list; a gap) |

Frequency across the 6 repos: sql 5, database 4, mysql 4, database-migrations 3, postgresql 2, golang 2, go 2, migrations 2, migration 2, devops 2, sqlite 2, postgres 2.

## Topic evidence table
Topic page counts are the "N public repositories" shown on 2026-12-29 at https://github.com/topics/<topic>. Curated = page shows Created by / Released / Wikipedia fields.

| Topic | Repos on topic page | Curated page | Used by competitors | Decision |
|---|---|---|---|---|
| database-migrations | 1,149 | no | 3 of 6 (flyway, liquibase, goose) | KEEP: category term, browsable size, direct competitors share it |
| schema-migration | 234 | no | 0 of 6 | KEEP: category term users type; small page means Lattice can reach the top of it |
| migrations | 1,953 | no | 2 of 6 | KEEP: short use-case term |
| database-migration | 418 | no | 0 of 6 | DROP: near duplicate of database-migrations, same intent |
| db-migration | 81 | no | 0 of 6 | DROP: too small to be browsed |
| schema-management | 70 | no | 0 of 6 | DROP: too small |
| golang | 167,645 | yes | 2 of 6 | KEEP: language |
| go | 115,188 | yes | 2 of 6 | KEEP: language, goose and migrate both use go and golang |
| postgresql | 179,834 | yes | 2 of 6 | KEEP: supported database (sample) |
| mysql | 129,358 | yes | 4 of 6 | KEEP: supported database (sample) |
| sqlite | 91,983 | yes | 2 of 6 | DROP for now: SQLite is beta (sample); add at 1.0 if stable |
| devops | 61,566 | no | 2 of 6 | KEEP: platform leads browse it (sample buyer persona) |
| cli | 202,489 | yes | 0 of 6 | DROP: over-broad, no competitor uses it |
| database | 58,574 | no | 4 of 6 | DROP: over-broad |
| sql | 107,722 | yes | 5 of 6 | DROP: over-broad, Lattice is migration tooling not a SQL library |
| lattice | 496 | not checked | n/a | DROP: shared with unrelated projects, page not checked for relevance |
| lattice-cli | no repository count shown on the page | n/a | n/a | KEEP as brand topic: unclaimed name |

Sources for counts: https://github.com/topics/database-migrations , /schema-migration , /migrations , /database-migration , /db-migration , /schema-management , /golang , /go , /postgresql , /mysql , /sqlite , /devops , /cli , /database , /sql , /lattice , /lattice-cli .

## Final topic list (9 of the 20 allowed)
Category (2): `database-migrations`, `schema-migration`
Language or runtime (2): `golang`, `go`
Ecosystem or integration (2): `postgresql`, `mysql`
Use case (2): `migrations`, `devops`
Brand (1): `lattice-cli`

## About text (sample-based, 92 characters)
`Safe database migrations for Postgres and MySQL: plan, shadow-run and auto-rollback. Go CLI.`
Website field: the docs site, https://lattice-sample.example (FICTIONAL, not verified). It names the use (safe database migrations) and the key terms (Postgres, MySQL, migrations, rollback). It does not copy any competitor description (golang-migrate: "Database migrations. CLI and Golang library."; goose: "A database migration tool. Supports SQL migrations and Go functions.").

## Commands to apply (repo owner only)
```
gh repo edit lattice-sample/lattice \
  --description "Safe database migrations for Postgres and MySQL: plan, shadow-run and auto-rollback. Go CLI." \
  --homepage "https://lattice-sample.example" \
  --add-topic database-migrations --add-topic schema-migration \
  --add-topic golang --add-topic go \
  --add-topic postgresql --add-topic mysql \
  --add-topic migrations --add-topic devops --add-topic lattice-cli
```
Not run: the repo is fictional. Not applied to any real repo.
UI path: repo main page, gear icon next to About, Topics field, Save changes (per the GitHub docs page above).

## Recheck date
2027-01-28 (30 days): re-open the topic pages, recount, and check whether the repo appears in https://github.com/topics/schema-migration .

## Sources
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics
- Topic pages listed above (github.com/topics/...), repo pages listed in the competitor table.
