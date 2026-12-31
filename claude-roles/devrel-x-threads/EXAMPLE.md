# Example run: X Threads

A recorded run of `/devrel-x-threads` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write an X thread from our product brief and the Priya interview: the lesson is that migration outages are lock problems, not syntax problems.

## The result

# X thread: lock problems, not syntax problems (sample run)

Author voice: a named Lattice team member (default), handle not supplied (placeholder @author). Lattice is FICTIONAL (product-brief.md); the 400 GB, 11 minute and 5% facts come from the FICTIONAL interview notes (Interview 1, Priya) and must be replaced by a real, consented story before posting.

## Lesson
Claim (one a developer could disagree with): "A migration can be valid SQL and still cause an outage because of its lock, so review the lock and duration, not just the syntax." Reader: a backend engineer who merges migrations.

## Hook options and choice
1. Surprising fact: "ALTER TABLE blocks even plain SELECTs in Postgres." 
2. Problem story: "An 11 minute lock on a 400 GB table timed out a payments API."
3. Before and after: "Two ALTERs that look the same, one rewrites your table."
Choice: a blend of 1 and the claim, in post 1 (stands alone, no image needed). The story (option 2) goes in post 3 so the first post is not tied to a sample anecdote.

## Thread (8 posts, each 280 characters or fewer)
1. (177 chars) A migration can be valid SQL and still take your payments API down. The syntax was fine. The lock was the problem. A thread on seeing locks before the migration runs, not after.
2. (237 chars) In Postgres, ALTER TABLE takes an ACCESS EXCLUSIVE lock unless the docs say otherwise. That mode conflicts with every other lock mode, including the ACCESS SHARE lock a plain SELECT takes. While it is held, even reads on that table wait.
3. (189 chars) A user told us: an ALTER on a 400 GB table held an exclusive lock for 11 minutes and their payments API timed out. "I never know how long a migration will take until it is already running."
4. (235 chars) Not every ALTER is slow, though. Per the Postgres docs, adding a column with no default or a constant default needs no table rewrite. A volatile default like clock_timestamp() rewrites the whole table. Similar SQL, very different cost.
5. (243 chars) [Image] Two statements that look equally harmless in a pull request: the first needs no rewrite, the second rewrites the table (Postgres docs). Reading SQL alone does not show the difference; you need the rules, or a run that reports the cost.
6. (216 chars) A habit that helps: run the migration on a copy first and read the lock and duration, not only the SQL. A staging database at 5% of production size will give you timings that are useless, so test on a full-size copy.
7. (242 chars) I work on Lattice, an open-source CLI that does this: it plans a migration, runs it in a shadow copy, and reports lock risk and estimated duration before applying. It is one way to do it, and you can do it by hand with the Postgres lock docs.
8. (230 chars) Sources: Postgres ALTER TABLE notes https://www.postgresql.org/docs/current/sql-altertable.html and lock modes https://www.postgresql.org/docs/current/explicit-locking.html . Lattice: lattice-sample.example (fictional test link).

## Image notes
Post 5 image: a terminal-style card with exactly these lines, one per row:
`ALTER TABLE orders ADD COLUMN a int DEFAULT 0;`  (no table rewrite, per the Postgres docs)
`ALTER TABLE orders ADD COLUMN b timestamptz DEFAULT clock_timestamp();`  (volatile default, rewrites the table, per the docs)
Alt text: "Two SQL statements that add a column to a table named orders. The first uses a constant default and needs no table rewrite. The second uses the volatile default clock_timestamp() and rewrites the whole table."
The table name orders and column names are illustrative, not from the docs; the statements follow the docs' own examples (an ADD COLUMN with a default, and clock_timestamp() as a volatile default).

## Disclosure and link placement
Affiliation is disclosed in post 7 ("I work on Lattice"). Product link is only in the last post, after the Postgres sources.

## Source URLs (opened during this run)
- https://www.postgresql.org/docs/current/sql-altertable.html : "An ACCESS EXCLUSIVE lock is acquired unless explicitly noted"; adding a column with no default or a constant default needs no rewrite; "Adding a column with a volatile DEFAULT (e.g., clock_timestamp())" rewrites the table and its indexes.
- https://www.postgresql.org/docs/current/explicit-locking.html : ACCESS SHARE conflicts only with ACCESS EXCLUSIVE and is taken by SELECT.
- Sample facts (not external): 400 GB, 11 minutes, the quote and the 5% staging size from interview-notes.md Interview 1; "open-source CLI, plans, shadow copy, lock risk and estimated duration" from product-brief.md. Lattice link is fictional.

## Reply plan
Three replies I will post: (1) a resource reply linking the full Postgres lock modes table (explicit-locking page); (2) a correction I expect: "a plain ADD COLUMN with no default is quick, it only needs the lock briefly" with the docs sentence about no rewrite, and an acknowledgement that duration depends on waiting for the lock; (3) a question: "What was your worst migration lock incident?" Posting time: weekday morning in the audience time zone (a guess, marked as a guess; no data). Criticism: thank the person, agree with what is correct, correct facts with a link, and do not argue about tone.

## Single-post variant (278 characters)
Postgres ALTER TABLE takes an ACCESS EXCLUSIVE lock unless the docs say otherwise, which blocks even plain SELECTs. Check lock and duration on a full-size copy before you merge. I work on Lattice, a CLI that does this. https://www.postgresql.org/docs/current/sql-altertable.html

## Checklist
- No engagement bait: yes (no retweet asks, no poll).
- No unrelated hashtags: none used.
- Alt text on the image: yes.
- The thread can be read without clicking out: yes, each post carries its fact.
- No tags of people or companies.
