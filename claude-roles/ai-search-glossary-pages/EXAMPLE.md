# Example run: Glossary Pages

A recorded run of `/ai-search-glossary-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft glossary pages for the category terms developers ask AI to define around database migrations, e.g. 'what is a shadow database migration test'.

## The result

# Glossary pages draft (FICTIONAL brief for Lattice; definitions from real docs opened 2026-12-29)

## Entry template and URL pattern
URL pattern: `/glossary/<term-slug>`. Each entry has: H1 term, one definition (at most 45 words, "X is a ... that ..."), Why it matters (one sentence), Example, Common confusion, How this works in Lattice (only when the brief supports it), Related terms, Sources, Last reviewed, Reviewer.

## Schema migration
URL: /glossary/schema-migration

**Definition:** A schema migration is a scripted change to a database's structure, such as adding a table or column, that is kept in version control and run in the same order in every environment.

**Why it matters:** Scripted changes make deployments repeatable and reviewable instead of hand-edited.

**Example:**
```sql
ALTER TABLE users ADD COLUMN email text;
```
Saved as a numbered file, this statement is one migration.

**Common confusion:** A schema migration changes structure; a data migration changes rows. Many tools run both kinds of script.

**How this works in Lattice:** Lattice plans a migration, runs it in a shadow copy, then applies it with automatic rollback if checks fail (per brief).

**Related terms:** [versioned-migration](/glossary/versioned-migration), [repeatable-migration](/glossary/repeatable-migration), [declarative-migration](/glossary/declarative-migration)

**Sources:** https://documentation.red-gate.com/flyway/flyway-concepts/migrations

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Versioned migration
URL: /glossary/versioned-migration

**Definition:** A versioned migration is a migration script with a unique version number that a tool applies to a database exactly once, in version order, and records in a history table with a checksum.

**Why it matters:** The history table lets the tool know what has already run and detect edited files.

**Example:**
```text
V001__create_users.sql
V002__add_email_to_users.sql
```
The tool runs V002 only after V001, and never runs either again.

**Common confusion:** Not the same as a repeatable migration, which re-runs when its content changes.

**Related terms:** [schema-migration](/glossary/schema-migration), [repeatable-migration](/glossary/repeatable-migration), [undo-migration](/glossary/undo-migration)

**Sources:** https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations; https://atlasgo.io/guides/postgres/versioned-migrations

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Repeatable migration
URL: /glossary/repeatable-migration

**Definition:** A repeatable migration is a script with no version number that a tool re-applies whenever its checksum changes, after all pending versioned migrations have run.

**Why it matters:** It keeps objects such as views or procedures defined in one file in version control.

**Example:**
```text
R__SetDefaults.sql
```
Edit the file and the next migrate run applies it again.

**Common confusion:** Do not confuse it with a script that is safe to run twice. The author must make it re-runnable.

**Related terms:** [versioned-migration](/glossary/versioned-migration), [schema-migration](/glossary/schema-migration)

**Sources:** https://documentation.red-gate.com/flyway/flyway-concepts/migrations/repeatable-migrations

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Undo migration
URL: /glossary/undo-migration

**Definition:** An undo migration is a script that reverses the effects of one specific versioned migration, so a tool can return the schema to the earlier version after that migration has succeeded.

**Why it matters:** It gives a planned way back for changes that were applied correctly but turned out wrong.

**Example:**
```sql
-- V001__addCarTable.sql creates table car
-- U001__undoAddCarTable.sql:
DROP TABLE car;
```

**Common confusion:** An undo script does not repair a migration that failed half way. Atlas computes its down plan from live state instead of a pre-written file.

**Related terms:** [rollback](/glossary/rollback), [roll-forward](/glossary/roll-forward), [versioned-migration](/glossary/versioned-migration)

**Sources:** https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations; https://atlasgo.io/versioned/down

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Rollback
URL: /glossary/rollback

**Definition:** A rollback is the cancelling of the current database transaction so that every change it made is discarded and the data returns to its state before the transaction began.

**Why it matters:** It is the standard way to make a failed multi-statement change leave no partial result.

**Example:**
```sql
BEGIN;
DELETE FROM orders;
ROLLBACK;
```
After ROLLBACK the deleted rows are still there.

**Common confusion:** Tool docs also say "rollback" for undo scripts. A transaction rollback happens before commit; an undo runs after a migration succeeded.

**How this works in Lattice:** Lattice rolls back automatically if its checks fail (per brief; mechanism needs engineer confirmation).

**Related terms:** [transactional-ddl](/glossary/transactional-ddl), [undo-migration](/glossary/undo-migration), [roll-forward](/glossary/roll-forward)

**Sources:** https://www.postgresql.org/docs/current/sql-rollback.html

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Roll forward
URL: /glossary/roll-forward

**Definition:** Rolling forward is fixing a bad database change by deploying a new migration that returns the schema to an earlier shape, instead of restoring the earlier version as if the bad change never happened.

**Why it matters:** It keeps the full deployment history, which matters for audits on live production databases.

**Example:**
```text
v3 -> v4 (bad change) -> v5 (new migration that matches v3's shape)
```

**Common confusion:** Rolling back restores the earlier version number; rolling forward moves to a new version.

**Related terms:** [rollback](/glossary/rollback), [undo-migration](/glossary/undo-migration), [versioned-migration](/glossary/versioned-migration)

**Sources:** https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Transactional DDL
URL: /glossary/transactional-ddl

**Definition:** Transactional DDL is a database's ability to run schema-changing statements, such as CREATE TABLE, inside a transaction so that they can be committed together or rolled back together.

**Why it matters:** A failed migration on such a database can leave the schema untouched.

**Example:**
```sql
BEGIN;
CREATE TABLE foo (bar int);
ROLLBACK;
SELECT * FROM foo;  -- error: relation "foo" does not exist
```
This sequence is adapted from the PostgreSQL wiki.

**Common confusion:** PostgreSQL has it. MySQL commits implicitly around most DDL, so it does not behave this way.

**Related terms:** [rollback](/glossary/rollback), [implicit-commit](/glossary/implicit-commit), [schema-migration](/glossary/schema-migration)

**Sources:** https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis; https://atlasgo.io/versioned/apply

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Implicit commit
URL: /glossary/implicit-commit

**Definition:** An implicit commit is a MySQL behaviour in which certain statements, including most DDL, end the active transaction as if COMMIT had been run first, so earlier changes in it can no longer be rolled back.

**Why it matters:** A migration with several DDL statements can stop half done and stay half done.

**Example:**
```sql
START TRANSACTION;
INSERT INTO t VALUES (1);
ALTER TABLE t ADD COLUMN c int;  -- commits the INSERT first
ROLLBACK;  -- nothing left to roll back
```

**Common confusion:** Different from autocommit, which commits each ordinary statement when autocommit is on.

**Related terms:** [transactional-ddl](/glossary/transactional-ddl), [rollback](/glossary/rollback)

**Sources:** https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Shadow database
URL: /glossary/shadow-database

**Definition:** A shadow database is a temporary, separate database that a migration tool builds from your migration files to check them, for example to detect drift or problems in a new migration, without touching real data.

**Why it matters:** It lets a tool test migrations safely before production.

**Example:**
```text
replay all migrations into an empty shadow database
compare its schema with the development database
report the differences
```
This is the flow Prisma and Redgate describe.

**Common confusion:** Atlas calls its sandbox a dev database. Tools differ on whether the shadow is empty, a copy or an ephemeral container.

**How this works in Lattice:** Lattice runs a migration in a shadow copy before applying it (per brief). A dedicated shadow run feature is planned for 1.0.

**Related terms:** [schema-drift](/glossary/schema-drift), [schema-migration](/glossary/schema-migration)

**Sources:** https://www.prisma.io/docs/orm/v7/prisma-migrate/understanding-prisma-migrate/shadow-database; https://documentation.red-gate.com/fd/shadow-and-build-environments-273973434.html; https://atlasgo.io/concepts/dev-database

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Schema drift
URL: /glossary/schema-drift

**Definition:** Schema drift is when a live database's structure no longer matches its intended, version-controlled definition, usually because someone changed it directly instead of through a migration.

**Why it matters:** Drift can break queries, constraints and later migrations.

**Example:**
```text
migrations say: users has columns id, name
production has:  id, name, nickname (added by hand)
```

**Common confusion:** Drift is about structure differing from the code, not about data changing.

**Related terms:** [schema-migration](/glossary/schema-migration), [shadow-database](/glossary/shadow-database)

**Sources:** https://atlasgo.io/monitoring/drift-detection; https://documentation.red-gate.com/flyway/flyway-concepts/drift-analysis

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Table lock
URL: /glossary/table-lock

**Definition:** A table lock is a restriction a database places on a table while a statement runs, making other sessions wait if their operations conflict; the strictest PostgreSQL mode, ACCESS EXCLUSIVE, blocks even SELECT.

**Why it matters:** A schema change that takes a strict lock on a busy table can stall an application.

**Example:**
```sql
ALTER TABLE orders ADD COLUMN token uuid DEFAULT gen_random_uuid();
```
Atlas documents that a volatile default like this rewrites the table under an ACCESS EXCLUSIVE lock.

**Common confusion:** A lock held until the transaction ends is not the same as a slow query; the statement may be quick but the lock lasts as long as the transaction.

**How this works in Lattice:** Lattice shows lock risk and estimated duration before applying a migration (per brief).

**Related terms:** [transactional-ddl](/glossary/transactional-ddl), [schema-migration](/glossary/schema-migration)

**Sources:** https://www.postgresql.org/docs/current/explicit-locking.html; https://atlasgo.io/guides/postgres/table-locks

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Declarative migration
URL: /glossary/declarative-migration

**Definition:** A declarative migration, also called state-based, is an approach where you describe the desired schema and the tool works out and runs the changes needed to reach it, instead of you writing each step.

**Why it matters:** It removes hand-written ALTER statements, but the generated plan still needs review.

**Example:**
```text
desired state: schema.sql (users has an email column)
tool compares it with the database and plans the ALTER
```

**Common confusion:** The opposite of a versioned workflow, though some tools, such as Atlas, support both.

**Related terms:** [versioned-migration](/glossary/versioned-migration), [schema-migration](/glossary/schema-migration)

**Sources:** https://atlasgo.io/concepts/declarative-vs-versioned

**Last reviewed:** 2026-12-29 | **Reviewer:** [engineer to fill in]

## Term table

| Term | Slug | Words in definition | Source URLs (opened) | Internal links |
|---|---|---|---|---|
| Schema migration | /glossary/schema-migration | 33 | https://documentation.red-gate.com/flyway/flyway-concepts/migrations | /glossary/versioned-migration, /glossary/repeatable-migration, /glossary/declarative-migration |
| Versioned migration | /glossary/versioned-migration | 33 | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations ; https://atlasgo.io/guides/postgres/versioned-migrations | /glossary/schema-migration, /glossary/repeatable-migration, /glossary/undo-migration |
| Repeatable migration | /glossary/repeatable-migration | 25 | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/repeatable-migrations | /glossary/versioned-migration, /glossary/schema-migration |
| Undo migration | /glossary/undo-migration | 31 | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations ; https://atlasgo.io/versioned/down | /glossary/rollback, /glossary/roll-forward, /glossary/versioned-migration |
| Rollback | /glossary/rollback | 29 | https://www.postgresql.org/docs/current/sql-rollback.html | /glossary/transactional-ddl, /glossary/undo-migration, /glossary/roll-forward |
| Roll forward | /glossary/roll-forward | 34 | https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy | /glossary/rollback, /glossary/undo-migration, /glossary/versioned-migration |
| Transactional DDL | /glossary/transactional-ddl | 28 | https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis ; https://atlasgo.io/versioned/apply | /glossary/rollback, /glossary/implicit-commit, /glossary/schema-migration |
| Implicit commit | /glossary/implicit-commit | 36 | https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html | /glossary/transactional-ddl, /glossary/rollback |
| Shadow database | /glossary/shadow-database | 35 | https://www.prisma.io/docs/orm/v7/prisma-migrate/understanding-prisma-migrate/shadow-database ; https://documentation.red-gate.com/fd/shadow-and-build-environments-273973434.html ; https://atlasgo.io/concepts/dev-database | /glossary/schema-drift, /glossary/schema-migration |
| Schema drift | /glossary/schema-drift | 26 | https://atlasgo.io/monitoring/drift-detection ; https://documentation.red-gate.com/flyway/flyway-concepts/drift-analysis | /glossary/schema-migration, /glossary/shadow-database |
| Table lock | /glossary/table-lock | 33 | https://www.postgresql.org/docs/current/explicit-locking.html ; https://atlasgo.io/guides/postgres/table-locks | /glossary/transactional-ddl, /glossary/schema-migration |
| Declarative migration | /glossary/declarative-migration | 34 | https://atlasgo.io/concepts/declarative-vs-versioned | /glossary/versioned-migration, /glossary/schema-migration |

## Links to answer pages
- /glossary/rollback, /glossary/transactional-ddl, /glossary/undo-migration, /glossary/roll-forward, /glossary/implicit-commit -> /answers/roll-back-failed-postgres-migration (answer page drafted in the sibling test).
- /glossary/shadow-database -> shadow run docs page and the prompt "what is a shadow database migration test" (P4 in the sample log).
- /glossary/table-lock -> the Lattice lock-risk docs page (team to supply path).

## Where the terms came from
Prompts P1 to P4 in the sample log (FICTIONAL) gave: safe postgres schema migrations, rollback, shadow database migration test. The brief and the cited real pages added versioned, repeatable, undo, roll forward, drift, implicit commit, lock and declarative terms. No term list was supplied, so this extraction is the skill fallback.

## Editor notes (engineer review needed)
- Source notes per term:
  - Schema migration: Flyway migrations page describes migrations as SQL scripts capturing schema and data changes, tracked in version control, run in the same order per environment. Definition reworded.
  - Versioned migration: Flyway: applied in order exactly once, tracked in flyway_schema_history with checksum. Atlas: files applied in order, recorded in atlas_schema_revisions.
  - Repeatable migration: Flyway page: re-applied when checksum changes, applied last, example name R__SetDefaults.sql; it is the author's responsibility to make the script re-runnable.
  - Undo migration: Flyway page marks undo as Teams edition and states it assumes the whole migration succeeded. Atlas down page: computes the plan from the current database state.
  - Rollback: PostgreSQL ROLLBACK doc: rolls back the current transaction and discards all updates made by it.
  - Roll forward: Flyway roll-back strategy page defines rolling back vs rolling forward, with the v3/v4/v5 example.
  - Transactional DDL: PostgreSQL wiki: transactional DDL via the WAL design; creating or dropping a database or tablespace cannot be recovered.
  - Implicit commit: MySQL 8.4 manual: listed statements, including DDL, implicitly end any active transaction as if COMMIT preceded them. The example is ours; engineer should run it on MySQL to confirm before publishing.
  - Shadow database: Prisma: second, temporary database created and deleted each time migrate dev runs, used to detect drift and data loss. Redgate: separate database only needed in dev. Atlas: dev database is a temporary isolated sandbox.
  - Schema drift: Atlas: live schema deviates from its intended version-controlled state. Flyway: target deviates from the codebase used to deploy.
  - Table lock: PostgreSQL docs: ACCESS EXCLUSIVE conflicts with all modes and is the only mode that blocks a plain SELECT. Atlas guide: volatile-default ADD COLUMN rewrites the table under ACCESS EXCLUSIVE.
  - Declarative migration: Atlas page: desired state is the input; the engine plans and executes the actions.
- Definitions are written in our own words from the opened pages; confirm none reads too close to a source before publishing.
- The MySQL implicit commit example and the "shadow database" tool variations (Prisma, Redgate, Atlas) should be checked by an engineer.
- Lattice lines come only from the fictional brief: shadow copy, lock-risk estimate, automatic rollback. The rollback mechanism and the 1.0 shadow run feature date need team confirmation.
- Terms deliberately without a Lattice line: schema migration details beyond the brief, versioned, repeatable, undo, roll forward, implicit commit, drift, declarative. The brief does not say how Lattice treats them.
- Not run: no live ChatGPT, Claude or Perplexity queries.
