# Example run: Outline Drafts

A recorded run of `/content-outline-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Outline the zero-downtime Postgres migration post from the brief before the freelancer starts drafting. I want to approve headings, see which code still has to be run, and know where we are exposed on facts.

## The result

# Outline: zero-downtime Postgres migration (rehearse first)

Produced 2026-12-29 by following `content-outline-drafts`. Lattice facts are based on sample data (fictional product). Format inferred: **tutorial**, because the intent in the brief is task-led ("ship one schema change today"). Assumed length: 2,450 words (budgets below add up to it).

## Working title and subtitle
**H1: Zero-downtime Postgres migration: rehearse it on production-sized data first**
Subtitle (promise in one sentence): "A backend engineer with a large live table can add an index and a NOT NULL column without blocking writes, after rehearsing the change and running the rollback."

## Outline

### H2-1. Recognise the lock queue before it takes your app down (Budget: 300 words)
- Hook: a one-millisecond ALTER waits behind one long transaction, and every later query queues behind it. Founder anecdote (sample): an ALTER that looked harmless held a lock for 11 minutes on an 80-million-row table. Tell it without naming the product. SME must confirm details.
- Name the cost the reader recognises: a deploy that freezes the site with no error.
- State the promise and the reading time.
- Evidence: Postgres docs, ALTER TABLE page (ACCESS EXCLUSIVE unless noted). Run result of the lock-timeout demo below (verified). Not yet collected: SME confirmation of the anecdote.

### H2-2. Build a table big enough to hurt (Budget: 200 words)
- Prerequisites: Postgres version (pin 18 and 19; see risks), psql, 1 million rows is enough to see timings.
- One snippet creates `orders` and fills it with generate_series.
- Say plainly that an empty dev table always passes (founder opinion, sample, needs SME sign-off to quote).
- Evidence: the snippet output (verified on 17.11, rerun needed on 18 and 19).

### H2-3. Rehearse the change in a shadow copy and read the lock report first (Budget: 400 words)
- PRODUCT MENTION 1 of 2. Why here: this is the one step where a tool does something plain Postgres does not (sample: copies schema and a data sample into a shadow database, runs the migration, reports lock type, estimated duration and whether rollback works; nothing touches production if a check fails). Include an affiliation line.
- Show the plan and shadow-run output for the index and column change. Show the manual alternative (restore a sample to a scratch database and time it) so the section still helps readers who do not use the tool.
- Evidence: real Lattice 1.0 command output (cannot be produced in this sample run; the tool is fictional). Doc link to the 1.0 shadow-run docs. Not verified: exact CLI flags (the old draft's `--safe` and `go get lattice` are suspect).

### H2-4. Fail fast: put lock_timeout in front of every migration statement (Budget: 300 words)
- Show `SET lock_timeout` and what a timed-out ALTER looks like.
- Say the default is 0 (disabled) and where to set it (session, not postgresql.conf, per the docs).
- Add a retry loop in shell or the migration tool, with backoff.
- Evidence: docs https://www.postgresql.org/docs/current/runtime-config-client.html (opened). Run output of the two-session test (verified on 17.11: `ERROR: canceling statement due to lock timeout`).

### H2-5. Add the index and the NOT NULL rule without blocking writes (Budget: 450 words)
- CREATE INDEX CONCURRENTLY, then ADD COLUMN, then CHECK ... NOT VALID, batched backfill, VALIDATE CONSTRAINT.
- Explain why the backfill is batched: one UPDATE of every row is long (verified single run: 1,000,000 rows took about 20.6 s on a laptop; report only as a single local run, not a benchmark).
- Note which Postgres versions allow a simpler NOT NULL path; this must come from the release notes of the pinned versions, which were not opened.
- Evidence: ALTER TABLE and CREATE INDEX docs (opened). Run output for each step.

### H2-6. Run the rollback, not just write it (Budget: 300 words)
- Write the down migration, execute it in CI against the rehearsal database, and show the pass.
- Founder opinion (sample, needs sign-off): a rollback never executed is fiction.
- Say which changes cannot be undone (dropped data) and how expand-and-contract avoids that.
- Evidence: CI log or terminal output of the down migration run. Nothing run yet.

### H2-7. Fix the three failures you will hit (Budget: 350 words)
- Failure 1: a concurrent unique index build fails and leaves an INVALID index (verified: `could not create unique index ... Key (customer_id)=(516) is duplicated`, index shows `indisvalid = f`). Fix: drop it and retry.
- Failure 2: lock timeout during peak traffic. Fix: retry with backoff and find the blocking transaction.
- Failure 3: backfill that stalls or fights autovacuum. Needs a real run and SME input.
- Evidence: error text pasted from real runs.

### H2-8. Ship it and keep the checklist (Budget: 150 words)
- Seven-line pre-flight checklist.
- PRODUCT MENTION 2 of 2: one sentence linking to the shadow-run docs and one link to the rollback guide. Reason: next step for a reader who wants to automate the rehearsal.
- Evidence: links to the existing rollback guide and docs.

Budget total: 300+200+400+300+450+300+350+150 = 2,450 words.

## Code block plan
| Block | Language | Purpose | Status |
|-------|----------|---------|--------|
| Create `orders` and fill 1M rows | SQL | Test table for the whole post | verified (PostgreSQL 17.11, local, 2026-12-29); rerun on 18 and 19 needed |
| `SET lock_timeout` plus ALTER blocked by an open transaction | SQL, psql | Show fail-fast | verified (17.11): ERROR canceling statement due to lock timeout |
| CREATE INDEX CONCURRENTLY | SQL | Non-blocking index | verified (17.11): index valid, about 1.4 s on 1M rows, single run |
| ADD COLUMN, CHECK NOT VALID, UPDATE backfill, VALIDATE CONSTRAINT | SQL | NOT NULL path without long lock | verified (17.11): all succeeded; backfill about 20.6 s single statement |
| Failed concurrent unique index | SQL | Failure section | verified (17.11): invalid index left behind |
| Lattice plan and shadow run | shell | Rehearsal | to write; not run (fictional tool, no binary available) |
| Retry-with-backoff wrapper | bash | Retry on lock timeout | to write |
| Down migration plus CI step | SQL, YAML | Prove rollback | to write |

## Evidence to collect
- Real Lattice 1.0 output for H2-3 (SME or engineering).
- Reruns of all verified SQL on Postgres 18 and 19 (only 17.11 was available here).
- Release notes of 18 and 19 for any NOT NULL change.
- CI log of the rollback run.
- Founder sign-off on the anecdote and the two opinions.

## Risk list
1. H2-3 depends on Lattice 1.0 behaviour that ships in six weeks (sample); needs the SME and a build to run. Highest risk.
2. H2-5 NOT NULL path depends on facts per Postgres version that were not verified from release notes.
3. H2-1 and H2-6 depend on founder quotes and anecdote details (SME).
4. H2-7 may overrun: failure 3 has no evidence yet; cut it if no real run exists.

## Sources opened
- https://wowsql.com/blog/postgres-schema-migrations-zero-downtime
- https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide
- https://encore.dev/articles/zero-downtime-migration
- https://www.postgresql.org/docs/current/sql-altertable.html
- https://www.postgresql.org/docs/current/runtime-config-client.html
- https://www.postgresql.org/docs/current/sql-createindex.html
- https://www.postgresql.org/support/versioning/
Those three ranking pages were used only to find gaps. This outline's headings are action phrases and are not copied from them.
