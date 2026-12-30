# Example run: LinkedIn Posts

A recorded run of `/devrel-linkedin-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a LinkedIn post for me, the Lattice founder, about why migration outages are lock problems. One version for engineers and one for engineering managers.

## The result

# LinkedIn posts: lock problems, not syntax problems (sample run)

## Post type and aim
Type: lesson learned. Aim: one teachable point for developers who merge migrations: review the lock and duration, not only the SQL. Author profile: a Lattice founder or developer advocate (default), who can honestly say "I work on Lattice". Lattice and the 400 GB, 11 minute and 5 percent story are FICTIONAL (interview-notes.md Interview 1, product-brief.md); replace the story with a real, consented one before posting. No customer is named.

## Variant A: practitioners (how it works), body 206 words
**Hook (first two lines):**
A migration can be valid SQL and still lock a table for 11 minutes.
The pull request review passed. The lock is what hurt.

**Body:**
A backend engineer at a fintech told me about an ALTER TABLE on a 400 GB Postgres table. It held an exclusive lock for 11 minutes and their payments API timed out.

Nobody on the team could tell from the SQL which statements lock. And staging was no help: it holds about 5 percent of production data, so the timings meant nothing.

Here is the part worth knowing. In Postgres, ALTER TABLE takes an ACCESS EXCLUSIVE lock unless the docs say otherwise. That mode conflicts with every other mode, including the lock a plain SELECT takes, so reads wait too.

And two statements that look alike can cost very differently. Adding a column with no default, or a constant default, needs no table rewrite. A volatile default such as clock_timestamp() rewrites the whole table.

My rule of thumb: review the lock and the duration, not only the SQL. Test on a full-size copy.

The limit: this covers Postgres only, and lock behaviour changes by version, so check the docs for yours.

I work on Lattice, so I am biased: it is an open-source CLI that runs a migration in a shadow copy and reports lock risk and duration. The docs links are in the first comment.

**Closing question:** What is the worst lock incident you have had from a migration that looked harmless?

## Variant B: engineering managers (cost and risk), body 200 words
**Hook (first two lines):**
Your migration review checks the SQL.
Your outage comes from the lock.

**Body:**
One 400 GB table. One ALTER TABLE. An exclusive lock for 11 minutes, and a payments API that timed out. A fintech engineer described this to me.

For engineering managers, the cost of this class of incident is easy to see: customer-facing timeouts, a page to the on-call engineer, and a rollback story that is often "write a down migration and hope".

The risk is that review looks careful and still misses it. Nobody on that team could tell which statements lock, and their staging copy was about 5 percent of production, so timings could not be trusted.

What helped in the cases I know: make lock level and estimated duration part of the review, the same way test results are. In Postgres, ALTER TABLE takes an ACCESS EXCLUSIVE lock unless the docs say otherwise, which blocks even plain reads on that table.

The limit: a check on a copy shows risk, it does not remove the need for a rollout plan or a maintenance window for the biggest tables.

I work on Lattice, so I am biased. It is an open-source CLI that previews lock risk and duration before it applies a migration. Links are in the first comment.

**Closing question:** Does your migration review show lock level and duration before merge, or only the SQL?

## Notes on sources and disclosure
- Postgres facts: https://www.postgresql.org/docs/current/sql-altertable.html (ACCESS EXCLUSIVE lock "unless explicitly noted"; adding a column with a volatile DEFAULT such as clock_timestamp() rewrites the table and its indexes; no rewrite for no default or a constant default) and https://www.postgresql.org/docs/current/explicit-locking.html (ACCESS EXCLUSIVE conflicts with all other modes; plain SELECT takes ACCESS SHARE). Both pages were opened in this run.
- Numbers 400 GB, 11 minutes, 5 percent: sample (interview-notes.md), not external facts. "Write a down migration and hope" is from the sample Interview 2 (Marcus), paraphrased, not attributed to a person.
- Disclosure: both variants say "I work on Lattice, so I am biased". Links go in the first comment (the user preference default); reach effects are not guaranteed by where the link sits.
- No hype claims, no customer names, no unsourced statistics.

## Image alt text
Optional image: a card with two SQL statements. Alt text: "Two SQL statements adding a column to a table. The first has a constant default and needs no table rewrite. The second uses the volatile default clock_timestamp() and rewrites the table, according to the Postgres documentation."

## Follow-up routine
Reply to every comment within one day. Thank critics and answer the substance (for example version differences). Move questions that need product answers into the feedback log; repeated docs questions go into the FAQ list. Tracking line for the content reach report: date, impressions, reactions, comments, link clicks from the first comment (if tracked, otherwise "not tracked"), signups with utm if any.
