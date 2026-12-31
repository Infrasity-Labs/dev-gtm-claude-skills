# Example run: Reply Drafts

A recorded run of `/reddit-reply-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft replies for three threads from our queue. Mara and Dev will post under their own accounts after review. Mention Lattice only where it is allowed and relevant.

## The result

# Reply drafts, 2026-12-29

Nothing here is posted; Dev and Mara review, edit and send their own replies. D2 and D3 respond to FICTIONAL pasted threads (based on sample data). Product statements about Lattice come from the FICTIONAL brief.

## D1: r/mysql, "A deploy failed a migration 3 times (killed, 1205, 1061). The first try had already worked."
Thread read in full on 2026-12-28 (URL above): 4 comments. Already answered: do not kill a migration unseen; test on similar-size data; IF NOT EXISTS exists on MariaDB but not for MySQL indexes (so only 1061 on re-run).
Poster need: MySQL 8.4.13 and 8.0.46, a 10M-row orders table; the deploy tool killed a 3-second job while the server kept building the index, the retry hit 1205 then 1061; wants a safe retry story.
Facts used, with pages opened:
- A metadata lock prevents changes to a table's structure and its release is deferred until the transaction ends: https://dev.mysql.com/doc/refman/8.4/en/metadata-locking.html (opened 2026-12-29).
- "The CREATE INDEX statement only finishes after all transactions that are accessing the table are completed": https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html (opened 2026-12-29).
- The poster's own measurement that metadata_locks showed all 4 sessions (post body).
Mention decision: NO product mention. Reason: rules verdict RED (rule 2 "No Self Promotion"); help only.
Short draft (about 100 words):
> The 1205 on try 2 is the first ALTER still running: killing your deploy job closes the client, but the server can keep going, exactly what you saw. Your own metadata_locks output shows why a retry is dangerous. Per the MySQL docs, a metadata lock blocks structure changes and is held until the transaction ends, and CREATE INDEX only completes after the transactions touching the table finish. So an idle transaction anywhere stretches the whole thing. Before any retry, make the deploy job check whether the earlier ALTER is still running and whether the index already exists, instead of re-running blindly.
Full draft (about 190 words):
> The 1205 on try 2 is the first ALTER still running: killing the deploy job closes the client connection, but your own timings show the server kept building the index and finished 20 seconds later. A retry then queues behind it.
>
> Two details from the MySQL docs that matter here. A metadata lock on a table prevents changes to its structure and is released only when the transaction that holds it ends (https://dev.mysql.com/doc/refman/8.4/en/metadata-locking.html). And CREATE INDEX only finishes after all transactions that are accessing the table are completed (https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html). So a single idle transaction can make a 3-second budget meaningless, which fits the 2 of 4 blockers you saw in innodb_trx.
>
> What I would change: give the DDL step its own timeout that is longer than the realistic build time, and on a failed or killed attempt have the job look for a running ALTER on that table and for the index before retrying. That also avoids the 1061 you hit on try 3. A retry that can see the previous attempt's state is safer than a retry that assumes a clean slate.
>
> Caveat: I only tested on 8.0, not 8.4.
Follow-up line: "If you can share how many of the four sessions were idle in a transaction, I can say which one to chase first."
Self-check: answer first, yes; no unsupported claims, yes (two doc links, one poster measurement; "I only tested on 8.0" is Dev's stated experience and must be true when posted: CONFIRM with Dev); disclosure present when product named, n/a (no mention); nothing a mod could read as an ad, yes; not repeated from another reply, the metadata lock explanation and doc links are new, "don't kill a script" is not repeated.

## D2: T1 (FICTIONAL), r/sample_postgres, "Adding a NOT NULL column on a 200M row table without downtime?"
Thread read: pasted row only (no live page). Already answered: unknown (6 comments, contents not given).
Poster need: Postgres 15 with Flyway, 200M rows, paged last time when a migration held a lock for 90 seconds; wants a safe pattern.
Facts used (PostgreSQL 15 docs, opened 2026-12-29, https://www.postgresql.org/docs/15/sql-altertable.html unless noted):
- Adding a column with a non-volatile DEFAULT, or no DEFAULT, does not require a table rewrite.
- Adding a NOT NULL constraint requires scanning the table, but SET NOT NULL skips the scan if a valid CHECK constraint proves no NULL exists.
- ADD CONSTRAINT with NOT VALID skips the scan and can commit immediately; VALIDATE CONSTRAINT scans later and takes a SHARE UPDATE EXCLUSIVE lock, so writes are not locked out.
- ALTER TABLE acquires an ACCESS EXCLUSIVE lock unless noted.
- lock_timeout aborts a statement that waits too long for a lock: https://www.postgresql.org/docs/15/runtime-config-client.html
Mention decision: no mention. Rules verdict unchecked, so default no mention.
Short draft (about 100 words):
> Do it in steps so the lock-holding statements are short. 1) `ALTER TABLE t ADD COLUMN c type;` (no rewrite on 15). 2) Backfill in small batches. 3) `ALTER TABLE t ADD CONSTRAINT c_nn CHECK (c IS NOT NULL) NOT VALID;` returns without a scan. 4) `ALTER TABLE t VALIDATE CONSTRAINT c_nn;` scans without blocking writes. 5) `ALTER TABLE t ALTER COLUMN c SET NOT NULL;` skips the scan because a valid check exists; then drop the check. Run each with `SET lock_timeout = '3s';` so it fails instead of queuing behind long transactions and blocking everything behind it.
Full draft (about 190 words):
> Do it in steps so every statement that takes a strong lock is short.
>
> 1. `ALTER TABLE t ADD COLUMN c type;` The docs say adding a column with no default, or a non-volatile default, does not rewrite the table. A volatile default does rewrite it, so avoid that form.
> 2. Backfill `c` in small batches (for example by primary key range), committing between batches.
> 3. `ALTER TABLE t ADD CONSTRAINT c_nn CHECK (c IS NOT NULL) NOT VALID;` With NOT VALID there is no table scan, so it can commit immediately.
> 4. `ALTER TABLE t VALIDATE CONSTRAINT c_nn;` This scans the table but takes a SHARE UPDATE EXCLUSIVE lock, so normal writes continue.
> 5. `ALTER TABLE t ALTER COLUMN c SET NOT NULL;` Postgres skips the scan when a valid CHECK already proves there are no NULLs. Then drop `c_nn`.
>
> Most ALTER TABLE forms take an ACCESS EXCLUSIVE lock, so run steps 1, 3 and 5 with `SET lock_timeout = '3s';`. The statement then aborts if it cannot get the lock, instead of waiting behind a long transaction; retry at a quieter moment. Test the sequence on a copy with realistic row counts first. I have not run this on your schema.
>
> Docs: https://www.postgresql.org/docs/15/sql-altertable.html and https://www.postgresql.org/docs/15/runtime-config-client.html
Follow-up line: "Which Flyway version and are the statements in one transaction? That changes how to split them."
Self-check: answer first, yes; no unsupported claims, yes (every statement comes from the two PostgreSQL pages opened; the "I have not run this on your schema" line is true by construction); disclosure, n/a (no mention); ad-like, no; not copied from another reply, unknown because the pasted comments were not given.

## D3: T5 (FICTIONAL), r/sample_selfhosted, "Is there a lock-risk checker for schema changes?"
Thread read: pasted row only. 2 comments, contents not given.
Poster need: a tool that estimates lock time before running a schema change; database and version not stated.
Facts used: ALTER TABLE lock levels differ by subform and ACCESS EXCLUSIVE is the default unless noted (PostgreSQL 15 ALTER TABLE page above); product facts from the FICTIONAL brief: Lattice plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies with automatic rollback if checks fail; open-source core (Apache-2.0); PostgreSQL and MySQL supported.
Mention decision: ALLOWED as an optional last paragraph (assumed Green with disclosure) and directly relevant to a direct tool question.
Short draft (about 100 words):
> Which database and version? On Postgres the lock a statement takes depends on the subform and ACCESS EXCLUSIVE is the default unless the docs note otherwise (docs: https://www.postgresql.org/docs/15/sql-altertable.html), so the cheapest check is reading that table, then timing the change on a restored copy of similar size. Optional, with disclosure: I work on Lattice, an open-source (Apache-2.0) CLI that runs a migration in a shadow copy and reports lock risk and estimated duration; PostgreSQL and MySQL are supported. It may not fit your setup, so test it on a copy.
Full draft (about 150 words):
> Which database and version are you on? On Postgres, the lock a schema change takes depends on the form of ALTER TABLE, and ACCESS EXCLUSIVE is the default unless the docs note otherwise (https://www.postgresql.org/docs/15/sql-altertable.html). So the cheapest check is to read that page for your exact statement, then time the change on a restored copy of similar size.
>
> No tool knows lock duration without your table size and traffic, so treat any estimate as a range and confirm it on a staging copy.
>
> Optional, since you asked for a tool: Lattice is an open-source (Apache-2.0) CLI that plans a migration, runs it in a shadow copy and reports lock risk and estimated duration before applying it. It supports PostgreSQL and MySQL. It may not fit your setup, so try it on a copy first. Disclosure: I work on Lattice, so weigh my view accordingly.
Follow-up line: "Happy to look at the specific ALTER if you paste it."
Self-check: answer first (question back, then the cheap check), yes; unsupported claims, product claims limited to the fictional brief; disclosure present, yes (last line of the full version, so the reply still opens with the answer); mention marked optional, yes; mod-ad risk low, and depends on the real rules; copied, no.
