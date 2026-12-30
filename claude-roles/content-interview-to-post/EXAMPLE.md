# Example run: Interview to Post

A recorded run of `/content-interview-to-post` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn this founder interview into a blog post for backend engineers. We have the transcript. Do not make anything up. Keep the founder's own opinions.

## The result

# Interview to post draft (sample-based)

Based on sample data: the interview transcript is FICTIONAL (Lattice is a made-up tool). Attribution status: pending, no name used. Date: 2026-12-29.

## Thesis (one sentence)

A migration that passes on an empty database has not been tested, so test it on production-sized data and run the down migration too.

(Parked theses, not used: "rollback scripts that are never executed are fiction" is used only as a supporting point; it has the least evidence of the three in the transcript, only an assertion in Q4.)

## Post draft

### Our ALTER looked harmless. It held a lock for eleven minutes.

The founder of a small database migration tool tells one story first. Their team once had an outage from an ALTER that looked harmless. In the founder's words: "It took a lock for eleven minutes on a table with 80 million rows." (Q1)

### The problem: empty tables always pass

Ask what teams get wrong and the answer is short. "They test migrations on an empty dev database. Empty tables always pass." (Q2) The founder adds that "The lock risk only shows up with production-sized data and production-like traffic." (Q2)

Public documentation explains the mechanism. A lock is held while a statement runs, and an ACCESS EXCLUSIVE lock "Conflicts with locks of all modes" and "guarantees that the holder is the only transaction accessing the table in any way" (PostgreSQL docs, see Context). The longer the statement runs, the longer every reader and writer waits. On an empty table the statement ends at once, so the problem never shows.

### The founder's view

The founder built a feature called shadow run for this reason: "every migration tool tells you what SQL it will run and none tells you what it will do to a busy table." (Q1) That is a claim about other tools. It is the founder's opinion and we did not check it against each tool.

### How shadow run works

Per the founder (Q3): "It copies the schema and a sample of the data into a shadow database, runs the migration there, and reports lock type, estimated duration and whether rollback works. If a check fails, nothing touches production." We could not run the product (it is fictional), so this describes the founder's account only.

### What to do tomorrow

1. Pick your worst table, meaning your biggest and busiest one.
2. Run the migration on a copy with production-sized data and read the lock type and duration it reports.
3. Run the down migration in CI. The founder's rule: "Rollback scripts that are never executed are fiction. If you did not run the down migration in CI, you do not have one." (Q4)

### The skeptic's question

A skeptic asks why they should bother. The founder answers: "Run it on your worst table first. If it finds nothing, you lost ten minutes." (Q5) Note the founder sells this tool, so treat the claim as a sales-adjacent offer to test, not a result. The transcript gives no data on how often the check finds something.

### Close

Empty tables pass. Production tables do not. Test on the table that scares you.

### Context from public docs (not from the speaker)

- PostgreSQL docs, explicit locking: ACCESS EXCLUSIVE "Conflicts with locks of all modes". CREATE INDEX without CONCURRENTLY takes a lock that "protects a table against concurrent data changes". https://www.postgresql.org/docs/current/explicit-locking.html
- PostgreSQL docs, ALTER TABLE: "ACCESS EXCLUSIVE lock is acquired unless explicitly noted." Adding a column with a volatile DEFAULT "will cause the entire table and its indexes to be rewritten." https://www.postgresql.org/docs/current/sql-altertable.html
- strong_migrations README: "adding an index non-concurrently blocks writes" in Postgres. https://github.com/ankane/strong_migrations

## Claim and quote trace table

| # | Statement in the post | Transcript reference | Verbatim? |
|---|---|---|---|
| 1 | "It took a lock for eleven minutes on a table with 80 million rows." | Q1 | yes |
| 2 | Outage from an ALTER that looked harmless | Q1 | paraphrase of "We had an outage once from an ALTER that looked harmless." |
| 3 | "They test migrations on an empty dev database. Empty tables always pass." | Q2 | yes |
| 4 | "The lock risk only shows up with production-sized data and production-like traffic." | Q2 | yes |
| 5 | "every migration tool tells you what SQL it will run and none tells you what it will do to a busy table." | Q1 | yes (lower-case "every", opening "Because" removed) |
| 6 | Shadow run description (copies schema and sample data, runs migration, reports lock type, estimated duration, rollback) | Q3 | yes (quoted in full) |
| 7 | "Rollback scripts that are never executed are fiction. If you did not run the down migration in CI, you do not have one." | Q4 | yes |
| 8 | "Run it on your worst table first. If it finds nothing, you lost ten minutes." | Q5 | yes |
| 9 | ACCESS EXCLUSIVE conflicts with all modes | external, PostgreSQL docs URL above | n/a, public doc |
| 10 | Founder sells this tool | inferred from the tool being the founder's product (sample brief) | n/a, disclosure |

## Questions to send back to the speaker

1. May we name you and the company, and quote you? (Attribution is pending.)
2. Q1: which database and version was the outage on, and was the ALTER adding a column, an index or a constraint? The post does not say, so readers cannot map it.
3. Q1: what did the outage cost (downtime, customers affected)? We left it out because the transcript has no figure.
4. Q2: how large a sample is "a sample of the data" in shadow run, and how is production-like traffic simulated? Q3 mentions only a data sample.
5. Q3: how is "estimated duration" computed, and how accurate has it been on your design partners' tables?
6. Q5: has shadow run ever found nothing on someone's worst table? An honest number would make the skeptic section stronger. Do not supply a figure unless it is real.
7. Q1: "none tells you" covers every tool. Is that your claim for all tools, or only the ones you compared? We need names before we can print it as fact.
