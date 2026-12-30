# Example run: Answer Updates

A recorded run of `/reddit-answer-updates` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Some old Reddit threads about migrations still get read and have stale or incomplete advice. Also our founder's old comment about MySQL rollback is out of date now. Give me a refresh plan and drafts.

## The result

# Answer updates, 2026-12-29 (file name pattern: ai-answers/answer-updates-2026-12-29.md)

Product: Lattice, a FICTIONAL database migration CLI (product-brief.md). Reddit threads below are REAL public threads opened on 2026-12-29 (logged out, read only). The Lattice release notes and the old team comment are FICTIONAL (sample-release-notes-and-own-comment.md). Nothing here was posted. Drafts are for human review. Subreddit rules were not read for any thread, so every reply draft is "rules not verified: hold until Rules Check". Cadence limit is an assumption (1 action per 3 days); Cadence Guard was not run.

Why these threads: they came out of the Cited Threads and Prompt Overlap runs of the same day (they surfaced for prompts about NOT NULL columns, MySQL rollback and Go migration tools). None was AI-cited in this run (see the Cited Threads file).

## 1. Update table

| # | thread | date, comments | state | outdated or incomplete statement | correct fact with opened source | action | draft |
|---|--------|----------------|-------|----------------------------------|---------------------------------|--------|-------|
| 1 | https://www.reddit.com/r/programming/comments/bw0vgm/psa_postgresql_11_allows_you_to_create_a_nonnull/ | 2019-06-02, 91 comments | open (no archived or locked flag on the post) | Title: "PostgreSQL 11 allows you to create a non-NULL column with a default ... in constant time". Verdict: INCOMPLETE, not wrong. A reply (AD7GD) explains the fast case; none of the top 5 replies I read (some were truncated on screen) mentions the case where it is still slow. | PostgreSQL 11 docs: "Adding a column with a volatile DEFAULT or changing the type of an existing column will require the entire table and its indexes to be rewritten." Current docs add: stored generated and identity columns also rewrite, and adding a NOT NULL constraint to an existing column scans the table but does not rewrite it. Sources: https://www.postgresql.org/docs/11/sql-altertable.html and https://www.postgresql.org/docs/current/sql-altertable.html (both opened) | Reply with addition | Draft A below |
| 2 | https://www.reddit.com/r/Backend/comments/1tbxngx/how_to_handle_ddl_rollbacks_when_a_migration/ | 2026-05-13, 5 comments | open (no flag seen) | OP: MySQL "issues an implicit commit for DDL statements, effectively ignoring the transaction". Verdict: CORRECT and no correction needed. Replies (3 read) say split migrations and plan manual fixes; they do not say what MySQL does guarantee. | MySQL 8.0 manual: "Atomic DDL is not transactional DDL. DDL statements, atomic or otherwise, implicitly end any transaction that is active in the current session". And a single supported DDL statement on InnoDB is either committed or rolled back as a whole, even if the server halts. Source: https://dev.mysql.com/doc/refman/8.0/en/atomic-ddl.html (opened). OP's MySQL version is not stated in the post text I read, so the addition is conditional on 8.0 or later. | Reply with addition (optional) | Draft B below |
| 3 | https://www.reddit.com/r/golang/comments/z9rjl0/picking_a_database_migration_tool_for_go_projects/ | 2022-12-01, 25 comments | open (no flag seen) | codestation: golang-migrate "doesn't support version tracking nor out of order migrations ... there is no record of what migrations are already applied". Verdict: PART WRONG, PART RIGHT. | The FAQ says the version tracking table "is done automatically" and a "dirty" flag is kept (https://github.com/golang-migrate/migrate/blob/master/FAQ.md, opened). Issue 510 (opened, still marked Open when read) says the only state tracked is the last version applied, so an earlier-numbered migration merged later is never applied (https://github.com/golang-migrate/migrate/issues/510). So "no version tracking" is wrong; "no per-migration history and out of order migrations are skipped" matches what that issue describes and what a project member discusses in it. | Reply with a precise correction (low priority, our product is not involved) | Draft C below |
| 4 | https://www.reddit.com/r/devops/comments/w20zms/experience_with_liquibase_and_similar_software/ | 2022-07-18, 28 comments | ARCHIVED ("Archived post. New comments cannot be posted") | not assessed | n/a | Nothing possible | none |
| 5 | https://www.reddit.com/r/java/comments/1b8pykc/flyway_in_2024/ | 2024-03-07, 38 comments | ARCHIVED | not assessed | n/a | Nothing possible | none |
| 6 | FICTIONAL own comment in fictional r/sample_backend "migration failed halfway" (2026-07-20) | n/a | sample, not a real thread | Own comment says: "Lattice cannot roll back MySQL migrations automatically ... For MySQL 8 you need to write your own down scripts." Now outdated for MySQL 8. | FICTIONAL release notes: "Lattice 0.9.0 (2026-10-14): MySQL 8 support for automatic rollback after a failed check. MySQL 5.7 is still not supported for automatic rollback." | Edit own comment: append an update | Draft D below |

Two more ARCHIVED threads seen in the Prompt Overlap run (r/Python 191kuqx and r/Supabase 1cv0ys9) get the same "nothing possible" verdict and were not assessed here.

## 2. Drafts

All drafts are neutral in tone and addressed to the thread, not to a person. Disclosure: drafts A, B and C do not mention Lattice, so no product link is included. Because the writer works on a tool in the same category, each carries an optional one-line disclosure for the reviewer to keep or drop.

**Draft A (thread 1, reply):**
"Small addition for anyone reading this later: the constant time behaviour applies when the DEFAULT is non-volatile. The PostgreSQL 11 docs for ALTER TABLE say adding a column with a volatile DEFAULT (for example clock_timestamp()) still rewrites the entire table and its indexes, and later versions list stored generated and identity columns as rewrite cases too. Adding a NOT NULL constraint to an existing column scans the table but does not rewrite it. Docs: https://www.postgresql.org/docs/current/sql-altertable.html . (Disclosure: I work on a database migration tool, not relevant to the point above.)"

**Draft B (thread 2, reply, only if OP is on MySQL 8.0 or later):**
"One detail that may help plan this: on MySQL 8.0 and later, a single supported DDL statement on InnoDB is atomic, so one failed ALTER TABLE is rolled back as a whole. But the manual is explicit that atomic DDL is not transactional DDL: each DDL statement implicitly ends the current transaction, so a migration file with several statements can still stop halfway, which matches what you saw. That is why splitting into one change per file helps. Source: https://dev.mysql.com/doc/refman/8.0/en/atomic-ddl.html . (Disclosure: I work on a migration tool.)"

**Draft C (thread 3, reply):**
"Possible clarification on golang-migrate, since this thread is still read: it does keep a version table (the FAQ says it is created automatically, plus a dirty flag). What it does not keep is a history of every applied migration, only the last version, and the issue at https://github.com/golang-migrate/migrate/issues/510 describes the consequence: a migration with an older number merged after a newer one is not applied. So the concern is real, but 'no version tracking' overstates it. (Disclosure: I work on a different migration tool.)"

**Draft D (thread 6, FICTIONAL own comment, appended edit, original text kept):**
"Update (<posting date>): This is out of date for MySQL 8. Lattice 0.9.0 (2026-10-14) added automatic rollback after a failed check on MySQL 8. MySQL 5.7 is still not supported for automatic rollback. Release notes: <link to the 0.9.0 release notes; the sample has no URL>. Disclosure: I work on Lattice."
Neutral limitation note (step 6): the same lines can be reused as a standalone reply only where the subreddit permits tool mentions (rules not verified, so hold). The original comment text stays above the update so replies still make sense. No wording from the original is removed.

## 3. Schedule (assumed cadence: 1 action per 3 days, spread out, human posts)

| date | thread | action |
|------|--------|--------|
| 2026-12-31 | 2 (r/Backend) | post Draft B after Rules Check |
| 2027-01-03 | 1 (r/programming) | post Draft A after Rules Check |
| 2027-01-06 | 3 (r/golang) | post Draft C after Rules Check |
| 2027-01-09 | 6 (own sample comment) | append Draft D once the 0.9.0 release notes link is public |

## 4. Update log template

| date posted | thread URL | permalink of the reply or edit | account | disclosure line used | result at recheck (kept, removed, score, replies) |
|-------------|------------|-------------------------------|---------|----------------------|-----------------------------------------------|
| | | | | | |

## 5. Recheck date

2027-01-28 (30 days after 2026-12-29): reopen threads 1, 2, 3 and 6, check whether each correction remains, its score and any replies, and whether new comments contradict it.

## Sources opened

- https://www.reddit.com/r/programming/comments/bw0vgm/psa_postgresql_11_allows_you_to_create_a_nonnull/
- https://www.reddit.com/r/Backend/comments/1tbxngx/how_to_handle_ddl_rollbacks_when_a_migration/
- https://www.reddit.com/r/golang/comments/z9rjl0/picking_a_database_migration_tool_for_go_projects/
- https://www.reddit.com/r/devops/comments/w20zms/experience_with_liquibase_and_similar_software/
- https://www.reddit.com/r/java/comments/1b8pykc/flyway_in_2024/
- https://www.postgresql.org/docs/11/sql-altertable.html
- https://www.postgresql.org/docs/current/sql-altertable.html
- https://dev.mysql.com/doc/refman/8.0/en/atomic-ddl.html
- https://github.com/golang-migrate/migrate/blob/master/FAQ.md
- https://github.com/golang-migrate/migrate/issues/510
