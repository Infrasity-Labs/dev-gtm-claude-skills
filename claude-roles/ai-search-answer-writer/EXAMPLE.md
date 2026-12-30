# Example run: Answer Writer

A recorded run of `/ai-search-answer-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We run the Lattice brand (FICTIONAL product, see product-brief.md). Write an answer page for the prompt 'how to roll back a failed postgres migration automatically'. Our gap report says we have no good page for it. Draft it so AI engines can quote it.

## The result

---
title: How do you roll back a failed PostgreSQL migration automatically?
slug: roll-back-failed-postgres-migration
target prompt: how to roll back a failed postgres migration automatically
last updated: [team to fill in]
---

> Test note: Lattice is FICTIONAL (product-brief.md). Facts about Atlas, Flyway, PostgreSQL and MySQL come from pages opened on 2026-12-29 and are linked in Sources. Lattice facts come from the brief only.

# How do you roll back a failed PostgreSQL migration automatically?

To roll back a failed PostgreSQL migration automatically, run the migration inside one transaction. PostgreSQL supports transactional DDL, so if any statement fails, the database discards every change in that transaction and the schema stays as it was. Atlas does this per migration file by default. Statements such as CREATE INDEX CONCURRENTLY cannot run in a transaction and need a separate recovery plan.

## Short version
- Wrap each migration in a transaction. A failure then leaves no half-applied schema.
- PostgreSQL can roll back DDL such as CREATE TABLE and ALTER TABLE. MySQL cannot, because DDL causes an implicit commit.
- Some statements, such as CREATE INDEX CONCURRENTLY, cannot run inside a transaction block.
- "Undo" scripts are a different tool: they reverse a migration that already succeeded.
- Keep a tested backup for destructive changes such as dropped columns.

## Why can PostgreSQL roll back schema changes?
PostgreSQL treats most DDL as transactional. The PostgreSQL wiki says all catalog operations except creating or dropping a database or tablespace are reversible. Put the changes between BEGIN and COMMIT, and they apply together or not at all. Source: https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis

PostgreSQL's own docs describe the default behaviour. Without BEGIN, each statement runs in its own transaction. After BEGIN, statements run in one transaction until COMMIT or ROLLBACK. Source: https://www.postgresql.org/docs/current/sql-begin.html

## How do you do it by hand with psql?
psql has a single-transaction mode. With `--single-transaction` it issues BEGIN before your commands and COMMIT after. If a command fails and `ON_ERROR_STOP` is set, it sends ROLLBACK instead, so either all commands succeed or none apply. Source: https://www.postgresql.org/docs/current/app-psql.html

```sql
-- migration.sql
ALTER TABLE orders ADD COLUMN status text;
UPDATE orders SET status = 'open';
ALTER TABLE orders ALTER COLUMN status SET NOT NULL;
```

```bash
psql "$DATABASE_URL" --single-transaction \
  --set ON_ERROR_STOP=on -f migration.sql
```

If the UPDATE or the final ALTER fails, the new column is not left behind. The `orders` table keeps its old shape.

## What do migration tools do about this?
Atlas creates one transaction per migration file by default (`--tx-mode file`). If a statement fails, it rolls that transaction back and stops. `--tx-mode all` wraps all pending files in one transaction, and `--tx-mode none` uses no transaction. Source: https://atlasgo.io/versioned/apply

For PostgreSQL, Atlas documents that a file starting with `-- atlas:txmode none` runs without a transaction, for statements such as CREATE INDEX CONCURRENTLY. Source: https://atlasgo.io/guides/postgres/versioned-migrations

Flyway's undo feature is separate. Its docs say undo migrations assume the whole migration succeeded. They do not help when a migration fails part way on a database without DDL transactions. The undo page marks the feature as Teams edition. Source: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations

Lattice (per the brief, not independently verified) plans a migration and runs it in a shadow copy. It shows lock risk and estimated duration. It then applies the migration and rolls back automatically if its checks fail. [needs confirmation from the team: the exact checks, the rollback mechanism (PostgreSQL transactions or another), and the command syntax.]

## What cannot be rolled back automatically?
CREATE INDEX CONCURRENTLY cannot run inside a transaction block, while a regular CREATE INDEX can. Source: https://www.postgresql.org/docs/current/sql-createindex.html

MySQL commits implicitly after most DDL statements, so a failed multi-statement migration can leave a partial change. Atlas warns that such databases cannot be safely rolled back completely. Sources: https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html and https://atlasgo.io/versioned/apply

Destructive changes are the hard case. Flyway's rollback guidance says dropped tables or columns cannot be recovered directly. They need a backup restore. It also says rollback scripts are no substitute for a backup strategy. Source: https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy

## When is this not the right choice?
- Your migration uses CREATE INDEX CONCURRENTLY. Run it in its own non-transactional step and plan how to drop an invalid index if it fails.
- Your database is MySQL. Transactions do not protect DDL there, so test in a copy first.
- Your change drops data. A transaction protects against failure, not against a successful but wrong change. Take a backup first.
- You need to reverse a migration that already succeeded. That is an undo or "roll forward" job. Flyway's guidance says rolling forward with a new migration is often simpler for live production schemas. Source: same Flyway roll-back strategy page above.
- A very long transaction may hold locks on busy tables. PostgreSQL's ALTER TABLE takes an ACCESS EXCLUSIVE lock unless noted otherwise. Source: https://www.postgresql.org/docs/current/sql-altertable.html

## Sources (all opened 2026-12-29)
- https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis
- https://www.postgresql.org/docs/current/sql-begin.html
- https://www.postgresql.org/docs/current/app-psql.html
- https://www.postgresql.org/docs/current/sql-createindex.html
- https://www.postgresql.org/docs/current/sql-altertable.html
- https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html
- https://atlasgo.io/versioned/apply
- https://atlasgo.io/guides/postgres/versioned-migrations
- https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations
- https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy

Last updated: [team to fill in]
Author: [team to fill in]

---

## Editor notes
Competitor page review (step 1), based on real pages opened: Atlas apply docs answer the transaction behaviour but sit under a long page about the deploy flow; the Flyway undo page leads with the undo concept, not with failed migrations. Neither states a short direct answer in the first 100 words for this prompt. The sample-cited URLs (flyway-docs.example/undo, atlas-docs.example/rollback, lattice-sample.example/blog/auto-rollback) are fictional and were not opened.

Unverified product facts (Lattice, from the brief only):
- Plans, shadow-copy run, lock-risk and duration estimate, automatic rollback on failed checks.
- Whether rollback uses PostgreSQL transactions. Unknown: confirm with the team.
- No Lattice command syntax appears in the brief, so none is shown. Add a runnable Lattice example once confirmed.
- "Shadow run" is a 1.0 feature planned in six weeks: do not describe it as shipped.

Not verified: whether Flyway wraps PostgreSQL migrations in a transaction by default (the page opened did not say; claim left out). Not run: no live ChatGPT, Claude or Perplexity queries; the sample log is the only prompt evidence and is fictional.

Links to confirm: all external URLs were opened on 2026-12-29; re-check before publishing, since Atlas and Flyway docs change.

Internal pages to link from: the Lattice docs quickstart, the shadow run docs page, the blog post on auto rollback (fictional lattice-sample.example/blog/auto-rollback), and the glossary entries for transactional DDL and rollback.
