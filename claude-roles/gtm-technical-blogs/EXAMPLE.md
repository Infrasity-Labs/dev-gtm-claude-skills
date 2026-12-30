# Example run: Technical Blogs

A recorded run of `/gtm-technical-blogs` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have 14 blog posts and almost no search traffic. Plan and write the next technical post for us. It should be something backend engineers actually search for, show Lattice in use without being an ad, and hold up in the Hacker News comments. I can have an engineer review it next week, so tell me what was and was not tested.

## The result

# Technical blog plan and draft: lock_timeout retry wrapper (2026-12-29)

Product: Lattice (FICTIONAL, from `product-brief.md`). Research and code runs below are real; Lattice claims come only from the fictional brief.

## 1. Topic table (15 topics, evidence, intent)

Score = 0 to 2 on each of five criteria: (a) ICP pain, (b) demand, (c) product natural fit, (d) we can add what top results lack, (e) low competition from big sites. Max 10.

| # | Topic phrase | Intent | Evidence (page opened) | a | b | c | d | e | Total |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Why does ALTER TABLE block all reads in Postgres | learn | Coroot lab post https://coroot.com/sre-lab/postgres-alter-table-lock (published 2026-12-14, measured outage) | 2 | 2 | 1 | 0 | 0 | 5 |
| 2 | Postgres migrations lock_timeout and retries | fix | Xata https://xata.io/blog/migrations-and-exclusive-locks ; HN titles at https://hn.algolia.com/?q=postgres%20migration%20lock ("Zero-Downtime Postgres Schema Migrations Need lock_timeout and Retries", 8 points) | 2 | 2 | 2 | 1 | 0 | 7 |
| 3 | Which ALTER TABLE statements take heavy locks | learn | Atlas guide https://atlasgo.io/guides/postgres/table-locks | 2 | 2 | 2 | 0 | 0 | 6 |
| 4 | CREATE INDEX CONCURRENTLY inside a migration tool | fix | Atlas guide above (txmode none); HN https://hn.algolia.com/?q=create%20index%20concurrently (three ActiveRecord-era stories) | 2 | 1 | 1 | 1 | 1 | 6 |
| 5 | Add a column with a volatile default without a rewrite | fix | Atlas guide; Coroot post (final section) | 2 | 1 | 1 | 1 | 1 | 6 |
| 6 | SET NOT NULL without a full table scan | fix | Atlas guide; Coroot post | 2 | 1 | 1 | 1 | 1 | 6 |
| 7 | Add a foreign key as NOT VALID then VALIDATE | fix | Atlas guide | 2 | 1 | 1 | 1 | 1 | 6 |
| 8 | End idle-in-transaction blockers before a migration | fix | Coroot post (pre-flight check, 0 down seconds in its lab) | 2 | 1 | 2 | 1 | 2 | 8 |
| 9 | Check migration locks before merge (lock analysis tools) | compare | HN https://hn.algolia.com/?q=postgres%20migration%20lock (pglockanalyze 8 points, locksmith, QueryGate, three more Show HNs in 2026) | 2 | 2 | 2 | 0 | 0 | 6 |
| 10 | Rename a column with expand and contract | learn | Saizul Amin https://saizulamin.com/zero-downtime-database-migrations-postgresql | 2 | 1 | 1 | 1 | 1 | 6 |
| 11 | Zero-downtime migrations with views (Reshape, pgroll) | compare | HN https://hn.algolia.com/?q=zero%20downtime%20migration (stories with 121 to 383 points) | 1 | 2 | 0 | 0 | 1 | 4 |
| 12 | Flyway vs Liquibase | compare | HN https://hn.algolia.com/?q=flyway%20liquibase (a 1 point story only, weak demand) | 1 | 0 | 0 | 0 | 0 | 1 |
| 13 | Flyway lock retry vs Postgres lock_timeout | learn | Flyway doc https://documentation.red-gate.com/flyway/reference/configuration/flyway-namespace/flyway-lock-retry-count-setting (about the migration history lock, not table locks) | 1 | 1 | 1 | 2 | 2 | 7 |
| 14 | Estimate migration lock time against a data copy | learn | Atlas guide "Measure How Long a Change Locks a Table" (preview feature, limited access) | 2 | 1 | 2 | 1 | 1 | 7 |
| 15 | Alembic CREATE INDEX CONCURRENTLY (autocommit block) | fix | Alembic API index https://alembic.sqlalchemy.org/en/latest/api/runtime.html (lists `MigrationContext.autocommit_block()`; behaviour page section not read) | 1 | 1 | 0 | 1 | 1 | 4 |

Pages opened for research: 12 (Coroot, Atlas, Xata, Ramansaini and Saizul Amin both read in full as text,  Postgres client-defaults docs, Flyway lock retry doc, Liquibase changeset doc, Alembic tutorial, Alembic runtime API, HN Algolia search x5). Not opened successfully: Stack Overflow search (human verification wall), Reddit rules (HTTP 403). Reddit and Stack Overflow demand is therefore not verified.

Scores were revised after the gap analysis in section 3: topic 2 first scored 9, then dropped to 7 once I found two ranking pages that already ship a retry helper (competition 0, gap 1).
Scored top 3: #8 (8), #2 (7), #13 (7). #14 also scored 7 but depends on a feature Atlas describes as limited preview, so it ranked below #13 and #2.
Top 3: (1) end idle blockers before migrating, (2) lock_timeout retry wrapper with strict error handling, (3) Flyway lock retry vs table lock_timeout.
Written now: #2, because its code was runnable end to end on this machine in the time available and topic 8 needs a second session to terminate backends (a policy choice the founder should make). This is a judgement call, recorded here.

## 2. Chosen topic and rationale

Chosen: a tool-agnostic, tested `lock_timeout` retry wrapper (topic 2, with the pre-flight idea from topic 8 as a pointer).
Why: it matches the pain in the fictional Northwind call (a reviewer cannot see lock risk, an 11 minute lock hit checkout). Competition is real: two of the pages I read already ship a retry helper (Python in one, bash in the other). The narrower gap is a bash wrapper that retries only on a lock timeout and fails fast on every other error, with app latency measured during the retries. We do not try to out-measure Coroot.

## 3. Gap analysis (5 ranking pages opened)

1. https://coroot.com/sre-lab/postgres-alter-table-lock : strong measured lab with 50 down seconds vs 0. Misses: no standalone script you can drop in front of Flyway, Liquibase or Alembic; the pre-flight SQL is shown but not wrapped in a retry loop. Tested only on their lab VMs.
2. https://atlasgo.io/guides/postgres/table-locks : thorough lock table by statement, and a `lock_timeout` hook for `atlas migrate apply`. Misses: the fix is wired to Atlas config, so teams on other runners cannot reuse it; the profiling feature is described as preview with limited access.
3. https://xata.io/blog/migrations-and-exclusive-locks : clear three-session demo of the lock queue and the idea of backoff and retry. Misses: retry is a feature of its own tool (pgroll); no script for others; no failure cases such as non-lock errors.
4. https://ramansaini.in/blog/zero-downtime-postgres-migrations : good on where to set `lock_timeout` (role, session, SET LOCAL). Already has a tested Python (psycopg 3) retry helper with backoff, jitter and blocker logging, tested on Python 3.10 against a 7 second open transaction. Misses: it is Python only, so a team on Flyway or a shell deploy script cannot drop it in; it does not show app latency during the retries.
5. https://saizulamin.com/zero-downtime-database-migrations-postgresql : covers guarding every migration with `lock_timeout` and expand and contract. Already has a bash retry loop (`migrate-with-retry.sh`, 5 attempts, growing sleep). Misses: the loop retries on any failure, including syntax errors, so a typo is retried five times; it does not show that `lock_timeout` is set inside the file it runs, and shows no measured latency.

Gap to fill: a runnable script that retries only on lock-timeout errors, fails fast on any other error, and was run against a real server with measured app latency. This is a narrow gap and I say so in the draft.

## 4. Outline

- Working title: "We put a 200 ms lock_timeout in front of our migrations. Here is the 20 line script."
- Plain keyword title: "Postgres migration lock_timeout retry script (works with any migration tool)"
- Promise: after reading you can run any DDL with a short lock wait and automatic retries, and you will know what the script does not fix.
- Sections: problem with an example; the script; running it (what we saw); failure modes; how other approaches compare (Atlas hook, pgroll, Coroot pre-flight); where Lattice fits; next step.
- Code: `retry.sh`, a three-session demo, `CREATE INDEX CONCURRENTLY` check.
- Product appears after the reader has the answer, in one short section with an honest alternatives note.

## 5. Draft

<!-- DRAFT START -->
# We put a 200 ms lock_timeout in front of our migrations. Here is the 20 line script.

Disclosure: I build Lattice, a migration tool, so I have a stake in this topic. Nothing below needs Lattice.

## The problem

You write a one line migration:

```sql
ALTER TABLE orders ADD COLUMN lab_note text DEFAULT 'x';
```

On PostgreSQL 11 and later this only touches the catalog, so the work takes milliseconds. It can still stop your app. The statement needs an `ACCESS EXCLUSIVE` lock. If any transaction that touched `orders` is still open, the statement waits for it. While it waits, every new query on `orders` queues behind it, even a plain `SELECT`. The table is blocked for as long as the oldest open transaction lives, not for as long as the migration runs. Coroot measured this in a lab: one idle transaction kept an app down for 50 seconds (https://coroot.com/sre-lab/postgres-alter-table-lock). Xata describes the same queue in a three-session demo (https://xata.io/blog/migrations-and-exclusive-locks).

The fix everyone repeats is: never let a migration wait for a lock for long, set `lock_timeout`, and retry. PostgreSQL gives you the timeout but not the retry. The docs for `lock_timeout` live on the client connection defaults page (https://www.postgresql.org/docs/current/runtime-config-client.html). So you write the retry yourself.

## The script

This wrapper runs one DDL statement. It retries only when the failure is a lock timeout. Any other error stops it.

```bash
#!/usr/bin/env bash
# usage: retry.sh "<DDL statement>"
# needs PGHOST, PGPORT, PGDATABASE (or a connection URL in PGSERVICE)
LOCK_WAIT="${LOCK_WAIT:-200ms}"
for attempt in $(seq 1 20); do
  if psql -v ON_ERROR_STOP=1 -qc "SET lock_timeout = '$LOCK_WAIT'; $1" 2>err.txt; then
    echo "applied on attempt $attempt"; exit 0
  fi
  if grep -q "lock timeout" err.txt; then
    echo "attempt $attempt: lock timeout, retrying"; sleep 1
  else
    cat err.txt; exit 1
  fi
done
echo "gave up after 20 attempts"; exit 1
```

Two details matter. First, `psql -c` with two statements in one string runs them in one implicit transaction, so `SET lock_timeout` applies to the DDL right after it. Second, the script matches the text "lock timeout" in the error. PostgreSQL reports this as "canceling statement due to lock timeout" with SQLSTATE `55P03`, which Atlas also documents (https://atlasgo.io/guides/postgres/table-locks). Matching on text is crude. If your psql is localised, match on the SQLSTATE instead by running with `\set VERBOSITY verbose`.

## What happened when we ran it

We ran this on PostgreSQL 14.19 on a laptop, with a 100,000 row `orders` table. This is one run, not a benchmark, and the numbers will differ on your hardware.

Session one opened a transaction, ran `select count(*) from orders`, and slept for 8 seconds without committing. That stands in for a forgotten report. A loop of app queries ran in a second shell every half second. Then we ran the script.

```text
app query 1: 105 ms
attempt 1: lock timeout, retrying
app query 2: 59 ms
app query 3: 60 ms
attempt 2: lock timeout, retrying
app query 4: 83 ms
app query 5: 82 ms
attempt 3: lock timeout, retrying
app query 6: 50 ms
attempt 4: lock timeout, retrying
attempt 5: lock timeout, retrying
attempt 6: lock timeout, retrying
applied on attempt 7
```

The app queries stayed between 50 and 105 ms while the migration kept failing and retrying. The migration applied on the seventh attempt, after the old transaction committed. For contrast, we ran the same `ALTER TABLE` with no timeout while another transaction held the table for 5 seconds. A plain `SELECT` started half a second later waited 4,336 ms.

One more thing to check before you trust the output: the script printed "applied on attempt 7", and we confirmed the column existed afterwards with a query on `information_schema.columns`. Do the same in your own run. A wrapper that says "applied" without a verification query is only a log line.

Notice what the script did not do. It did not make the migration faster. It finished only when the old transaction ended. Coroot saw the same: a short timeout protects the app, but the migration still waits for the old transaction (https://coroot.com/sre-lab/postgres-alter-table-lock).

## Failure modes and gotchas

- If the blocker never ends, the script gives up after 20 tries. That is deliberate. Decide what a human does next.
- The wrapper runs one statement. A multi statement migration should set `lock_timeout` at the top of its own transaction with `SET LOCAL`, and the whole file should be retried as a unit.
- `CREATE INDEX CONCURRENTLY` cannot run inside a transaction block, and our wrapper puts the `SET` and the statement in one `psql -c` string. We ran it that way and PostgreSQL refused: "CREATE INDEX CONCURRENTLY cannot run inside a transaction block". The same multi statement string also rolled back an `ALTER TABLE` when a later statement failed, which confirms it is one transaction. For indexes, set the timeout through the environment instead: `PGOPTIONS='-c lock_timeout=200ms' psql -c "CREATE INDEX CONCURRENTLY ..."`. That worked in our run and `show lock_timeout` reported 200ms. Atlas documents the same transaction rule and a `txmode none` directive (https://atlasgo.io/guides/postgres/table-locks). If a concurrent build fails, it leaves an invalid index behind that you must drop.
- A short timeout is a choice about your app. Xata says values under 2 seconds are common (https://xata.io/blog/migrations-and-exclusive-locks). Pick a value below your own request timeout.
- Retrying a lock timeout is safe only for statements that are safe to repeat. A half applied multi step script is not.

## Choosing the number and the retry pause

Two knobs matter: how long one attempt may wait, and how long you pause between attempts. The wait is the extra latency your users absorb on every attempt, so it must sit well below your request timeout. The pause gives the queue time to drain. We used 200 ms and one second. Coroot compared 2 seconds with 200 ms against an app that gives up after 2 seconds, and the longer wait cost it about 13 down seconds while the shorter one cost none (https://coroot.com/sre-lab/postgres-alter-table-lock). That was their app and their load, not ours. Start short, watch latency, then adjust.

You can also set the timeout on a dedicated migration role so it cannot be forgotten. One post that covers this lists the role, the session and `SET LOCAL` as three options, and notes that the PostgreSQL docs advise against setting it in `postgresql.conf` because it would affect every session (https://ramansaini.in/blog/zero-downtime-postgres-migrations).

## How this compares with other approaches

- Atlas lets you set `lock_timeout` in a migration hook for `atlas migrate apply` and lint for DDL without it (https://atlasgo.io/guides/postgres/table-locks). That is good if you use Atlas.
- pgroll retries lock acquisition failures with exponential backoff (https://xata.io/blog/migrations-and-exclusive-locks). It does more than retries, but it is its own tool.
- Coroot's pre-flight check ends sessions that have been idle in a transaction before each attempt (https://coroot.com/sre-lab/postgres-alter-table-lock). It got a migration done at 10 seconds in its lab, but terminating sessions is a policy decision.
- Flyway has a lock retry setting, but its page describes it as guarding against competing Flyway instances, not table locks (https://documentation.red-gate.com/flyway/reference/configuration/flyway-namespace/flyway-lock-retry-count-setting). It does not replace `lock_timeout`.
- Two other posts already give retry helpers: a Python one with backoff and blocker logging (https://ramansaini.in/blog/zero-downtime-postgres-migrations) and a bash loop that retries on any failure (https://saizulamin.com/zero-downtime-database-migrations-postgresql). Ours is the bash route with stricter error handling and no Python dependency.
- The script above works with any runner that can call a shell command. It has no lint, no preview, and no rollback.

## Where Lattice fits

Lattice (fictional product used for this sample run) plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail, per its brief. The point is to see the risk in review instead of at 2 am. It supports PostgreSQL and MySQL, with SQLite in beta. If you already have the script above and a good reviewer, you may not need it. We have not benchmarked Lattice against the script, and we do not claim it is faster.

## Next step

Copy `retry.sh`, set `LOCK_WAIT` below your app timeout, and run your next risky `ALTER TABLE` through it in staging with a deliberately open transaction. Watch your app latency while it retries. Then decide whether you also want session termination and linting.
<!-- DRAFT END -->

## 6. Disclosure and reproducibility note

- Disclosure: the author builds Lattice (fictional). Included at the top of the draft.
- Reproducibility: the script and SQL were run by us on PostgreSQL 14.19 (Homebrew, macOS arm64), local socket, 100,000 row table, one run, on 2026-12-29. Not run on PostgreSQL 15 to 19, on MySQL, or on a remote server. No engineer review yet. The `CREATE INDEX CONCURRENTLY` refusal inside a multi statement `-c` string, the one-transaction behaviour, and the `PGOPTIONS` workaround were each run once on the same server.
- Competitor claims are taken only from the pages cited. Not verified: Liquibase and Alembic behaviour (pages opened only at the index level).

## 7. Distribution plan

| Channel | Title variant | Rules awareness |
|---|---|---|
| Hacker News (regular submission, not Show HN) | "A 20 line lock_timeout retry script for Postgres migrations" | Show HN is for things people can try and blog posts are off topic there (https://news.ycombinator.com/showhn.html). HN guidelines say not to use HN primarily for promotion, post the original source, no title hype (https://news.ycombinator.com/newsguidelines.html). Disclose affiliation in a first comment. |
| r/PostgreSQL | "I tested a lock_timeout retry wrapper against a forgotten open transaction" | Subreddit rules not verified (Reddit returned 403 to us). Read the sidebar and the self-promotion rules before posting. Participate before posting a link. |
| r/devops | "Putting a short lock_timeout in front of any migration tool" | Rules not verified, same reason. |
| Own blog and docs | "Postgres migration lock_timeout retry script (works with any tool)" | n/a |
| LinkedIn and X (founder voice) | "Our migration waited 7 tries for a forgotten transaction. The app never noticed." | Founder posts disclose affiliation in the profile. |

Internal links: Lattice quickstart, lock risk docs page, the shadow run page (fictional, to be created at 1.0).

## 8. Review checklist

- [x] Code run: `retry.sh` run on PostgreSQL 14.19, one run. Not run: multi statement case, PostgreSQL 15 to 19.
- [ ] Engineer review of the code: pending (none available).
- [x] Claims sourced: competitor and PostgreSQL claims link to opened pages.
- [x] Numbers checked: all latencies are copied from our run log; Coroot's 50 seconds comes from its page.
- [ ] Links open check: pages were opened during research on 2026-12-29; the Reddit and Stack Overflow pages could not be opened.
