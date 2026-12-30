# Example run: Reply Drafts

A recorded run of `/launch-reply-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Here is a real Hacker News thread for a migration tool. Pretend the same comments came in on our Lattice Show HN. Draft replies in my voice (plain first person, short sentences), say which comments to leave alone, and flag anything I need to ask the engineer.

## The result

# Reply drafts for a Lattice Show HN thread (hacker-news/reply-drafts-2026-12-29.md)

PRACTICE RUN, illustrative, not for posting. Lattice is a fictional sample product. The thread is a real, public 2016 Hacker News thread about a different migration tool: https://news.ycombinator.com/item?id=12804466 (opened 2026-12-28). Replies below are what the Lattice maker might say if the same comments appeared on a Lattice Show HN. Comments are referred to by HN item ID; no usernames are recorded. Product facts are labelled "sample"; competitor facts cite the page opened this run.

## 1. Thread summary and class counts
The thread has 35 comments: 10 top-level and 25 replies. The original project's maker wrote 9 of the replies (they answered most comparison questions in-thread). Main topics: how the tool differs from Flyway and three Go migration libraries, whether down migrations matter, being tied to one database engine, a preference for Sqitch, and tangents about ORMs.

| Class | Count | Comment IDs |
|---|---|---|
| question | 4 | 12805276, 12805596, 12805842, 12809601 |
| criticism | 8 | 12805279, 12805502, 12807290, 12806851, 12805431, 12806790, 12806181, 12806759 |
| praise | 4 | 12806439, 12808942, 12812474, 12818688 |
| off-topic (tangents, third-party answers, asides about other tools) | 10 | 12806363, 12809195, 12813520, 12813756, 12809771, 12805999, 12806719, 12808238, 12811590, 12813031 |
| bug | 0 | none |
| feature ask | 0 | none |
| hostile | 0 | none |
| maker reply (posted by the other project's maker, not Lattice) | 9 | 12814176, 12814145, 12814201, 12814099, 12814165, 12814136, 12814188, 12814214, 12814111 |
| Total | 35 | |

No bugs, feature asks or hostile comments appeared. Tone throughout was courteous.

## 2. Priority list (5 drafts, all about how a reader will judge the product)
1. 12805276 question: how does it differ from Flyway? (unanswered question first)
2. 12805842 question: how does it differ from three Go tools? (needs engineer, flagged)
3. 12805596 question: tied to one database engine? (needs engineer, flagged)
4. 12805279 criticism: most migrations do not need a down step; data changes are the hard part (fair criticism)
5. 12807290 criticism: prefers Sqitch and wants a comparison with Flyway (fair criticism)
Not drafted: the other criticism comment 12805502 (claims it is a copy of another tool) is a variant of draft 2 and gets the same flagged answer; praise gets no reply.

Disclosure line to open the first reply: "I work on Lattice." Reminder: nobody on the team may ask for upvotes or comments on the post or the replies, and the guidelines ask for human-written comments (https://news.ycombinator.com/newsguidelines.html, opened this run), so each draft below is a starting point to rewrite by hand before posting.

## 3. Drafts
**Draft 1 for 12805276** (class: question)
> Lattice is a single Go binary, so there is no JVM or other runtime to install. Flyway supports many more databases than we do: its docs list Oracle, SQL Server, MySQL, PostgreSQL, MongoDB and Cassandra, and we support PostgreSQL and MySQL, with SQLite in beta. What we add is a run in a shadow copy that reports lock risk and estimated duration before the migration is applied, plus automatic rollback if the checks fail. If you need Oracle or SQL Server, Flyway is the better fit. I work on Lattice.

Facts used: single Go binary, PostgreSQL and MySQL, SQLite beta, shadow copy, lock risk, estimated duration, automatic rollback (all sample); Flyway database list (https://documentation.red-gate.com/flyway). Flag: engineer to confirm the shadow copy is available today, not only in 1.0.

**Draft 2 for 12805842** (class: question; also covers 12805502)
> I have not compared Lattice with those three tools yet, so I cannot say what they do or do not do. What Lattice does is plan a migration, run it in a shadow copy, report lock risk and estimated duration, apply it, and roll back automatically if checks fail. If one of them already does this, that is useful for me to know. I work on Lattice.

Facts used: sample only. Flag: ENGINEER, compare against the three tools named in the comment (their pages were not opened in this run) before posting; until then this answer stands as is.

**Draft 3 for 12805596** (class: question)
> I do not know yet whether one Lattice migration can run unchanged on more than one database engine. Lattice supports PostgreSQL and MySQL, with SQLite in beta. You are right that a vendor switch can mean rewriting migrations, and an ORM is a reasonable choice if you expect to change databases. I will check and reply here with the answer. I work on Lattice.

Facts used: supported engines (sample). Flag: ENGINEER, are migrations engine-specific or portable? The brief says users "write migration" but not in what format.

**Draft 4 for 12805279** (class: criticism, and the thread under it on 12805431, 12806181)
> Lattice rolls a migration back automatically if its checks fail; whether it also supports hand-written down migrations I do not know yet, and I will find out. You are right that moving the data and resolving relational changes is the hard part, not the schema statement. Before applying, Lattice runs the migration in a shadow copy and reports lock risk and estimated duration, so some failures show up before production. I work on Lattice.

Facts used: automatic rollback, shadow copy, lock risk and duration (sample). Flag: ENGINEER, down-migration support; what rollback does for data changes and on MySQL. No claim is made that rollback restores data.

**Draft 5 for 12807290** (class: criticism)
> Lattice covers fewer databases than Flyway, so on that measure it does not compare favorably: we support PostgreSQL and MySQL, with SQLite in beta, while Flyway's docs list many more. What we are trying to add is the shadow-copy run with lock risk and duration estimates before a migration is applied. I have not used Sqitch enough to compare, so I will not say anything about it. I work on Lattice.

Facts used: supported engines, shadow copy (sample); Flyway database list (https://documentation.red-gate.com/flyway). Flag: none beyond draft 1.

Word counts: see section 6.

## 4. Leave-alone list
- 12806851, 12813520, 12813756: an exchange between another tool's author and a user about that tool's parser and failure handling. Not about us; joining would look like hijacking.
- 12805431, 12806790, 12806181, 12806759: commenters debating down migrations among themselves. Answer once at the top-level comment (draft 4), not in each branch.
- 12806363, 12806719, 12808238: tangent about ORMs and a past bad experience. No question to us.
- 12809195: a commenter sharing their own shell script. No reply needed; replying to self-promotion adds nothing.
- 12809601, 12809771, 12805999, 12811590, 12813031: questions or asides already answered by other readers or not addressed to the maker.
- 12806439, 12808942, 12812474, 12818688: praise. Do not reply just to thank; an extra "thanks" adds length without information.
- 12814176, 12814145, 12814201, 12814099, 12814165, 12814136, 12814188, 12814214, 12814111: the other project's maker's own replies, not ours.
- Hostile comments: none in this thread. If one appears, write at most one calm reply to the factual part and then stop.

## 5. Items for the engineer (and founder)
1. Is the shadow copy run available today, or is it the 1.0 "shadow run" feature? (changes drafts 1, 4 and 5)
2. Are hand-written down migrations supported? What does automatic rollback do on MySQL, and for data changes?
3. What format are migrations in, and can one migration set run on several engines?
4. Compare Lattice with the three Go migration tools named in comment 12805842 (read their pages first).
5. Minimum database versions and managed services (not asked here, but this thread's relatives asked).

## 6. Draft word counts (words in the quoted draft, including the disclosure line)
Draft 1: 90. Draft 2: 67. Draft 3: 64. Draft 4: 74. Draft 5: 71. All are under 120 and each opens with the answer or with an honest "I do not know yet".

## 7. Traceability and checks
- Every Lattice statement is from `product-brief.md` (sample, undated). "No JVM or other runtime" in draft 1 is derived from "Go, single binary"; the engineer should confirm it.
- Every Flyway statement is from https://documentation.red-gate.com/flyway (page last updated 26 June 2026, read 2026-12-28): database list only. Nothing is claimed about what Flyway lacks.
- No statement about Sqitch or the three Go tools was made beyond "I have not compared".
- No call to action at the end of any draft; no marketing phrases; no usernames; nothing posted.
