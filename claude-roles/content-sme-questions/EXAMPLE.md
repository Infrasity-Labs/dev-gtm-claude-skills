# Example run: SME Questions

A recorded run of `/content-sme-questions` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Prepare questions for the founder for the zero-downtime Postgres post. He is busy, so he will reply in writing. I already interviewed him once for another piece, so do not make me ask the same things again.

## The result

# SME questions: founder, zero-downtime Postgres post

## Context
Prepared 2026-12-29 for the founder of Lattice (fictional, sample data). The post is a tutorial on running a zero-downtime Postgres migration with a rehearsal step. Format assumed: written replies, 15 minute budget (nobody specified; adjust if wrong). The five must-ask questions should take about 8 minutes. Questions marked [H2-n] feed outline section H2-n of the outline.

## Already known (do not answer again)
Files read:
- `founder-interview-transcript.md`: why shadow run exists (an ALTER held a lock for 11 minutes on an 80-million-row table), that teams test on empty databases, what shadow run does at a high level, the "unexecuted rollback is fiction" opinion, the "run it on your worst table" advice.
- `product-brief.md`: Postgres and MySQL support, shadow run ships with 1.0 in six weeks.
Pages opened:
- https://www.postgresql.org/docs/current/runtime-config-client.html (lock_timeout default is 0; do not set in postgresql.conf)
- https://www.postgresql.org/docs/current/sql-altertable.html (lock levels for ALTER TABLE)
- https://encore.dev/articles/zero-downtime-migration, https://6amdev.com/en/blog/zero-downtime-database-migrations and https://vishalpanwar.in/guides/zero-downtime-database-migrations (public posts; each gives one line of advice to rehearse on staging or a production-sized copy, none shows output from a rehearsal).
Product docs (`lattice-sample.example`) are fictional and could not be opened, so the product brief was used instead.

## Claims only the SME can confirm
1. The 11 minute, 80 million row outage details (statement, blocking transaction).
2. What shadow run samples and what it cannot reproduce.
3. That the estimated duration is usable and how accurate it is.
4. That the rollback check actually runs the down migration.
5. Behaviour of these features in 1.0, which differs from today.

## Questions

### Motivation
1. [H2-1] In the outage you described, which statement ran, what was the first transaction holding the lock, and how long did it take to find out? Give the sequence in 2 or 3 sentences.
2. [H2-3] Which design partner case first convinced you that a sample of data predicts production lock behaviour? Describe what they ran and what it showed (anonymise as you like).

### Mechanics
3. [H2-3] **MUST-ASK.** How does shadow run pick its data sample, and which production behaviours (concurrent writers, long transactions, replication lag) does it not reproduce?
4. [H2-3] Which inputs go into the estimated duration, and how is a sample run scaled to the full table?
5. [H2-6] How does the rollback check work: which statements does it run, and which kinds of change can it not undo?

### Failure
6. [H2-7] **MUST-ASK.** Describe the last time a shadow run flagged a real problem in a design partner's migration: the statement, the risk it reported and what the team changed. Paste the report if you can.
7. [H2-7] Describe a time shadow run said a change was safe, or raised a false alarm, and production behaved differently. What did you learn?
8. [H2-5] What has surprised you about how teams misuse CREATE INDEX CONCURRENTLY or NOT VALID constraints in the migrations you have seen?

### Opinion
9. [H2-2] **MUST-ASK.** You said empty tables always pass. What row count or table size do you tell people is the minimum for a rehearsal to mean anything, and what is that based on?
10. [H2-6] Which rollback would you tell a team not to bother writing, and what should they do in its place?
11. [H2-8] Which commonly recommended migration step do you skip, and which one would you never drop from a checklist?

### Numbers
12. [H2-3] **MUST-ASK.** From one real shadow run, give the table size, the reported lock type, the estimated duration and the actual duration in production afterwards. Send the command and the output that produced each number.
13. [H2-4] What lock_timeout and retry settings do design partners use in production, and how often do retries fire? Share a log excerpt or count if you have one.
14. [H2-3] **MUST-ASK.** How long does a shadow run take on tables of roughly 1 million, 10 million and 80 million rows at default settings? Include the machine, the Lattice version and the command.

Must-ask five: questions 3, 6, 9, 12, 14.

## Review requests
Please mark each statement correct, wrong or needs rewording, and send the command or dataset behind any number:
- "Shadow run copies the schema and a sample of the data into a shadow database, runs the migration there and reports lock type, estimated duration and whether rollback works. If a check fails, nothing touches production." (sample transcript wording)
- "Lock risk shows up only with production-sized data and production-like traffic."
- "A rollback that was never executed in CI is not a rollback."
- Any number you give in questions 12 to 14: send the proof.

## Consent
May we quote you by name and title? Tick one: [ ] by name and title [ ] by role only (for example "the founder") [ ] background only, no quotes. You can change this after reading the draft.

## Reply template (SME fills in; left blank on purpose)
```
Q1:
Q2:
Q3:
...
Q14:
Review of statements (correct / wrong / reword):
 1.
 2.
 3.
Evidence attached (command, output, file names):
Attribution choice:
Anything we should have asked:
```
