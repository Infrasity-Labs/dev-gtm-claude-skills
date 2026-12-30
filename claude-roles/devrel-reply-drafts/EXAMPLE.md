# Example run: Reply Drafts

A recorded run of `/devrel-reply-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft replies to this week's Discord threads, and one to a Hacker News question about Flyway. I'm the Lattice founder.

## The result

# Reply drafts (sample run, based on FICTIONAL sample threads)

Author identity for disclosure: a Lattice team member (for example the founder). Lattice and all handles are FICTIONAL. These are drafts to be posted by the real person from their own account. Nothing was posted.

## Thread index with venue rule notes
| id | thread | venue | rules checked |
|---|---|---|---|
| R1 | kai_dev, `lattice init` fails with "config not found" (D02, answered by ruth_ops in D03; F01, F15 related) | our Discord #help | our server rules channel does not exist (fictional); platform guidelines opened: https://discord.com/guidelines (no spam, no sharing personal information) |
| R2 | li_wen and sam_b, rollback of a migration that passed checks (D06, D07, F03) | Discord #help | same |
| R3 | omar_r, lock risk HIGH for adding a nullable column (D10, F06) | Discord #help | same |
| R4 | kai_dev, is SQLite production ready (D09, F11) | Discord #general | same |
| R5 | an anonymous commenter asking whether Lattice replaces Flyway or works with it (F12, a conference chat; for this sample run I assume the same question was asked in a Hacker News comment thread) | Hacker News | https://news.ycombinator.com/newsguidelines.html: "Please don't use HN primarily for promotion", "Don't post generated text or AI-edited text", "Be kind. Don't be snarky", "Please don't post shallow dismissals". Rule effect: a drafted, paste-ready reply is not allowed; I give an outline for the person to write themselves |
| R6 | newuser99, how do I install (D12) | Discord #general | same as R1 |

Self-promotion rule per venue: Discord: replying in our own support channel is not promotion; HN: mention Lattice only because the question asks about it, and disclose in the first sentence.

## Reply drafts
**R1** (type: question, docs problem; 61 words). Draft:
I work on Lattice. Thanks for the report, kai_dev. ruth_ops has it right: `lattice init` looks for ./config/lattice.yaml by default, not ./lattice.yaml. Either move the file there or run `lattice init --config ./lattice.yaml`. The docs should say this on the quickstart step, and I am adding that to our docs list.
- Disclosure: first sentence. Follow-up: file in the feedback log under theme T1 (D02, D03, F01, F15), create a docs ticket for the quickstart config step, tell the engineer who owns `init` to confirm the `--config` flag name before posting.

**R2** (type: question; 65 words). Draft:
I work on Lattice. Good question, and you are right that the docs only describe automatic rollback today. I do not want to guess a manual path, so I am asking engineering what is supported for a migration that already passed checks. I will post the answer here when I have it, and then put it in the docs. Thanks for asking, li_wen and sam_b.
- Disclosure: first sentence. Follow-up: feedback log theme T3 (F03, D06, D07), docs ticket for a rollback page after engineering answers; no date promised.

**R3** (type: possible bug; 77 words). Draft:
I work on Lattice. Thanks, omar_r. I cannot tell yet whether this is a bug. For context from the Postgres docs, adding a column with no default needs no table rewrite, but ALTER TABLE still takes a strong lock unless noted, so a rating can reflect the lock level and not only the duration (my guess, not confirmed). Could you share your Lattice version, database and version, and the exact SQL? I will pass it to engineering.
- Disclosure: first sentence. Source for the Postgres statement: https://www.postgresql.org/docs/current/sql-altertable.html (opened: no rewrite for ADD COLUMN with no default or constant default; ACCESS EXCLUSIVE lock "unless explicitly noted"). Follow-up: add to the bug digest (B4: F06, D10) and ask the reporter of issue #224 for the same information.

**R4** (type: question; 56 words). Draft:
I work on Lattice. Today our docs call SQLite support beta, and we have not published what would make it production ready. That is a fair gap, and I am raising it with the team. I cannot promise a date. If you tell me what you would use SQLite for, that helps us decide the criteria.
- Disclosure: first sentence. Follow-up: feedback log theme T9 (F11, D09); product decision on beta exit criteria.

**R5** (comparison, Hacker News): outline of points to write in your own words; **no paste-ready text, because HN bans generated and AI-edited text.**
1. First sentence: say you work on Lattice and keep it short.
2. Name what Flyway documents and does well: versioned and repeatable migrations, undo migrations, and its own advice to keep the database backwards compatible with deployed code and to keep tested backups instead of relying on undo migrations. Source: https://raw.githubusercontent.com/flyway/flywaydb.org/gh-pages/documentation/concepts/migrations.md and https://raw.githubusercontent.com/flyway/flyway/main/documentation/Reference/Commands/Undo.md (both opened).
3. Say what Lattice does per the brief: plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies with automatic rollback if checks fail (sample description).
4. Be honest that you do not yet know if Lattice can sit in front of an existing Flyway migration directory; say you will check and publish the answer. Do not claim Lattice is better.
5. Ask what they hoped it would replace.
- Follow-up: feedback log F12 (theme T11), comparison page ticket.

**R6** (type: question; 44 words). Draft:
I work on Lattice. Welcome, newuser99! The install steps are on our docs install page: [link to the install page to be added, the sample files do not contain the command]. If you tell me your OS, I will point you to the right one.
- Disclosure: first sentence. Follow-up: docs ticket to check install page findability (D12, theme T13). The install command is not in the sample files, so none is invented; the link is a placeholder to fill.

## Skip list
- D01 kai_dev introduction: a greeting is enough and a long reply adds nothing; skip, or react with an emoji from a community member.
- D13 ruth_ops font question in #off-topic: not a product thread; skip.
- D15 spam_acct: do not reply; remove the message and report it under the platform guidelines against spam (https://discord.com/guidelines).
- D03 ruth_ops answer (already correct): a staff reply in R1 adds the docs fix; no separate reply.
- D08 dana_k blog post: a thanks is warranted but it is praise, not a thread to answer; handle in the champion workflow.

## Pre-post checklist
- [ ] Affiliation disclosed in the first or second sentence.
- [ ] Venue rules followed (Hacker News: your own words, no generated text; Discord: no promotion outside support).
- [ ] No private data (no emails, no names beyond public handles).
- [ ] No promise of dates, features or discounts.
- [ ] Posted from the real person's own account, no secondary accounts, nobody asked to reply for you.
- [ ] Second review for sensitive threads (R3, a possible bug).
- [ ] Engineering confirmed the flag name in R1 before posting.
