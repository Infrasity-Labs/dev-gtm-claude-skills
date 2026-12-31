# Example run: Prompt Finder

A recorded run of `/ai-search-prompt-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice, a database migration CLI, and we have zero AI search tracking. Build our starting prompt list: what do developers actually ask ChatGPT, Claude and Perplexity about migrations? Use the product brief. Give me sources.

## The result

# Prompt finder: Lattice (FICTIONAL product, real public sources)

Scope: product = Lattice (fictional, from `product-brief.md`); date = 2026-12-29; sources = real public pages opened during this run; no support tickets, sales notes or docs search logs were supplied, so the list is built from public sources only. No search volume is stated or implied anywhere in this file.

Category phrases used: (1) "database schema migration tool", (2) "postgres migration rollback", (3) "zero downtime postgres schema change lock".

Source type key: thread = Hacker News thread (title or comment question), Stack Overflow = question page, brief-derived = written from the product brief, unverified demand.

| # | Prompt | Source type | Source URL | Names a brand? (none / competitor / us) |
|---|--------|-------------|------------|------------------------------------------|
| 1 | we're thinking of using Flyway with postgresql. when a migration fails do I need to roll it back manually or does it work out of the box, and do the later migrations keep running after a failed one? | Stack Overflow | https://stackoverflow.com/questions/11614192/flyway-with-postgres-on-migration-failure | competitor |
| 2 | how do I roll back migrations using Flyway? we used MyBatis migrations before and it had a down section for each file | Stack Overflow | https://stackoverflow.com/questions/4959299/how-to-roll-back-migrations-using-flyway | competitor |
| 3 | is the Flyway undo command a paid-only feature, and what do teams use instead for rollbacks on a postgres database? | Stack Overflow | https://stackoverflow.com/questions/4959299/how-to-roll-back-migrations-using-flyway | competitor |
| 4 | should I rely on storage snapshots and tested backups instead of undo migrations for a big postgres database? | Stack Overflow | https://stackoverflow.com/questions/4959299/how-to-roll-back-migrations-using-flyway | none |
| 5 | we use golang migrate with postgres on GCP. if migration 18 of 5 new ones fails, how do I put prod back at version 15 and stop the API deploy? | Stack Overflow | https://stackoverflow.com/questions/76925133/rollback-previous-working-version-on-ci-ci-pipeline-in-error-case | none |
| 6 | flyway says "migration checksum mismatch for migration version 0006" after I edited an applied script locally. how do I alter tables without breaking flyway_schema_history? | Stack Overflow | https://stackoverflow.com/questions/51760052/flyway-schema-migration-failed | competitor |
| 7 | I edited an already applied flyway migration, should I run repair or just add a new versioned migration? | Stack Overflow | https://stackoverflow.com/questions/51760052/flyway-schema-migration-failed | competitor |
| 8 | if an up migration fails in TypeORM on postgres, does the down run automatically or does the transaction roll it back for me? | Stack Overflow | https://stackoverflow.com/questions/78371442/how-to-rollbackexecute-down-in-typeorm-migration-automatically-in-case-of-erro | none |
| 9 | if python manage.py migrate fails in our CI pipeline, is my database back in its previous state or do I need a rollback step? we run postgres | Stack Overflow | https://stackoverflow.com/questions/42257544/does-a-django-migration-failure-modify-the-databse | none |
| 10 | why does a simple ALTER TABLE add column block all my SELECTs on postgres while it waits for its lock? | thread | https://news.ycombinator.com/item?id=40735092 | none |
| 11 | how do people run migrations on a very busy users table in postgres when the ALTER can never get its ACCESS EXCLUSIVE lock, even with exponential backoff? | thread | https://news.ycombinator.com/item?id=40735092 | none |
| 12 | what lock timeout should I set for postgres schema changes so a migration fails fast instead of queuing all traffic behind it? | thread | https://news.ycombinator.com/item?id=40735092 | none |
| 13 | is there a tool that warns me about zero downtime anti patterns in my postgres migration scripts before I merge? | thread | https://news.ycombinator.com/item?id=40735092 | none |
| 14 | do I actually need undoable migrations, or is "the only path is forward" and shipping a fix migration the better practice? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 15 | our org requires every change to have a tested rollback. how do we do that for database schema changes? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 16 | how do I change a postgres schema without downtime when old and new app versions run side by side during a rollout? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 17 | is there a declarative or state-based schema migration tool for postgres that also handles views, functions and triggers? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 18 | we use Liquibase. how does a zero downtime tool like pgroll compare to it? | thread | https://news.ycombinator.com/item?id=37752366 | competitor |
| 19 | how do I backfill a new column on a large postgres table without missing data before I drop the old column? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 20 | does a migration tool need to keep running as a service, or does it keep its state in the database? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 21 | does the copy-table-plus-trigger approach to online schema change work on a table with more than 50k queries per second? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 22 | should I run migrations as part of app startup or as a separate deploy step? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 23 | how much should I trust a brand new migration tool on a complex postgres schema that already uses triggers? | thread | https://news.ycombinator.com/item?id=37752366 | none |
| 24 | can I roll back a zero downtime postgres migration after it has started, without writing a new migration that undoes it? | thread | https://news.ycombinator.com/item?id=29825520 | none |
| 25 | what problem do tools like Flyway not solve for rolling deploys that needs a separate zero downtime migration tool? | thread | https://news.ycombinator.com/item?id=29825520 | competitor |
| 26 | do views in postgres hurt query performance and index use when a migration tool puts them in front of my tables? | thread | https://news.ycombinator.com/item?id=29825520 | none |
| 27 | how would I move from alembic or sqitch to a tool that handles zero downtime changes, or do I run both? | thread | https://news.ycombinator.com/item?id=29825520 | competitor |
| 28 | how can I see which locks my migration will take in postgres before I deploy, ideally as a comment on the pull request? | thread | https://news.ycombinator.com/item?id=44095621 | none |
| 29 | is there something like strong_migrations for non-Rails stacks that checks my postgres migrations in CI? | thread | https://news.ycombinator.com/item?id=44095621 | none |
| 30 | what happens when a migration fails halfway and the process dies? how does the tool recover the interrupted run? | docs page | https://db-migrate.readthedocs.io/en/stable/Guides/failures%20and%20recovery | none |
| 31 | if a migration contains an irreversible step, can the tool still roll back automatically? | docs page | https://db-migrate.readthedocs.io/en/stable/Guides/failures%20and%20recovery | none |
| 32 | does the migration tool run my migration inside a transaction so a failure undoes what it already did on postgres but not on mysql? | docs page | https://db-migrate.readthedocs.io/en/stable/Guides/failures%20and%20recovery | none |
| 33 | how do I re-run or recover a migration step that was sent to the database but not confirmed before the process died? | docs page | https://db-migrate.readthedocs.io/en/stable/Guides/failures%20and%20recovery | none |
| 34 | our migrations take a table lock in production and we cannot tell beforehand how long they will run. how do we estimate lock risk and duration before applying a schema change on postgres? | brief-derived, unverified demand | none | none |
| 35 | what is a shadow database migration test and how do I run one? | brief-derived, unverified demand | none | none |
| 36 | I'm a backend engineer on a 40 person team and our migrations keep failing halfway on mysql. how do I make a failed migration roll back automatically? | brief-derived, unverified demand | none | none |
| 37 | what's a safe workflow for applying schema changes to postgres and mysql from one tool that ships as a single binary? | brief-derived, unverified demand | none | none |
| 38 | we want approvals and an audit log for production schema changes but we only have about 60 engineers. what should we use? | brief-derived, unverified demand | none | none |
| 39 | our migration tool quickstart takes about 25 minutes before a first successful run. is that normal, and how do I shorten it? | brief-derived, unverified demand | none | none |
| 40 | can one open source migration tool cover postgres, mysql and sqlite? | brief-derived, unverified demand | none | none |
| 41 | what is the best tool for safe postgres schema migrations? | brief-derived, unverified demand | none | none |
| 42 | how do we give a platform lead visibility into every migration that ran across all our services? | brief-derived, unverified demand | none | none |
| 43 | we're a seed stage startup with 11 engineers. do we need a paid migration platform or is an open source CLI enough? | brief-derived, unverified demand | none | none |
| 44 | what are good alternatives to Flyway for postgres that include automatic rollback? | brief-derived, unverified demand | none | competitor |
| 45 | what are alternatives to Liquibase that don't need XML or YAML changelogs? | brief-derived, unverified demand | none | competitor |
| 46 | what are alternatives to Atlas for versioned migrations with a shadow database check? | brief-derived, unverified demand | none | competitor |
| 47 | what are alembic alternatives if we're not a Python shop? | brief-derived, unverified demand | none | competitor |
| 48 | flyway vs liquibase vs atlas for a 60 engineer team on postgres | brief-derived, unverified demand | none | competitor |

Count: 48 prompts. Sourced rows (1-33): 33. Brief-derived rows (34-48): 15 (10 unbranded, 5 naming a competitor). Rows naming Lattice: 0 (unbranded rows contain no product name). Rows 30-33 come from a documentation page of another migration tool (db-migrate), type "docs page"; the questions were written by me from that page's failure scenarios, not quoted from a person.

## Pages opened

Opened and read in full or in the relevant part:
- https://stackoverflow.com/questions/11614192/flyway-with-postgres-on-migration-failure
- https://stackoverflow.com/questions/4959299/how-to-roll-back-migrations-using-flyway
- https://stackoverflow.com/questions/76925133/rollback-previous-working-version-on-ci-ci-pipeline-in-error-case
- https://stackoverflow.com/questions/51760052/flyway-schema-migration-failed
- https://stackoverflow.com/questions/78371442/how-to-rollbackexecute-down-in-typeorm-migration-automatically-in-case-of-erro
- https://stackoverflow.com/questions/42257544/does-a-django-migration-failure-modify-the-databse
- https://news.ycombinator.com/item?id=40735092
- https://news.ycombinator.com/item?id=37752366
- https://news.ycombinator.com/item?id=29825520
- https://news.ycombinator.com/item?id=44095621
- https://db-migrate.readthedocs.io/en/stable/Guides/failures%20and%20recovery

Attempted but blocked by Reddit bot protection (no content seen, so no prompt cites them): https://www.reddit.com/r/Database/comments/wl5zg3, https://www.reddit.com/r/PostgreSQL/comments/143awq3/tool_for_generating_automatic_migrationsschema, https://www.reddit.com/r/devops/comments/1nlw9ug/bytebase_vs_flyway_liquibase, https://www.reddit.com/r/PostgreSQL/comments/xknq1k. They appeared in web search results only; the search snippet was not used as a source.

Not opened: Google "People also ask" or related-search boxes (not available from this environment), GitHub issues.

## Gaps

- No Reddit thread could be read (bot protection), so the r/devops, r/PostgreSQL, r/golang voice is missing. A human with a browser should paste 3 to 5 threads.
- No GitHub issues or discussions were opened.
- No related-search or "People also ask" data.
- No internal evidence (support tickets, sales calls, docs search): buyer and platform-lead questions are underrepresented and rows 34-48 are brief-derived.
- Audiences not reached: platform leads and VPs of engineering (they ask in procurement conversations, not public threads), MySQL-only teams, SQLite users.
- Rows 1-33 are human questions or scenarios from threads, trimmed and rewritten into first-person chat prompts. Dates of source threads range from 2011 to 2025; older threads may describe outdated tool behavior.
