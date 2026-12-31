# Example run: Slide Outline

A recorded run of `/devrel-slide-outline` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our PGDay Boston talk is being rehearsed. Turn the abstract into a slide outline.

## The result

# Slide outline: "Safe schema changes on big Postgres tables" (PGDay Boston 2027 talk)

Based on the abstract in the CFP test. Facts about PostgreSQL cite the pages opened earlier on 2026-12-29: https://www.postgresql.org/docs/current/sql-altertable.html, https://sqltoolkit.dev/guides/add-not-null-column-postgres, https://oneuptime.com/blog/post/2026-01-21-postgresql-add-columns-no-lock/view, https://atlasgo.io/versioned/lint. Lattice is fictional, so its demo is unverified.

## Core message

After this talk the audience remembers: "Before you change a big table, read the statement as lock, scan or rewrite; order the steps; rehearse on a production-sized copy." The action afterwards: run the checklist on their next migration.

## Timing plan

Slot 45 minutes. Q&A buffer 5 minutes (confirm with the organisers whether questions are inside the 45). Talk time 40 minutes, at about 1.5 minutes per slide, 26 slides.

| Block | Share | Minutes | Slides |
|---|---|---|---|
| Opening hook | 10 percent | 4 | 1-4 |
| Problem | 20 percent | 8 | 5-9 |
| Core | 50 percent | 20 | 10-20 |
| Demo or example | 15 percent | 6 | 21-24 |
| Close | 5 percent | 2 | 25-26 |
| Total | 100 percent | 40 | 26 |
| Q&A buffer | | 5 | after slide 26 |

The product first appears on slide 22 (about minute 32), after the midpoint. The talk teaches the three skills without the product.

## Slide table

| No | Title (a claim) | Visual | Speaker notes (spoken) | Minutes |
|---|---|---|---|---|
| 1 | Safe schema changes on big Postgres tables | Title slide with name, event, and the line 'I work at Lattice, an open-source migration tool' | Say who you are and that you work on a migration tool, up front. Promise that the talk teaches things you can use with or without any tool. | 0.5 |
| 2 | One line of SQL can stop a production app | A pull request diff showing a single ALTER TABLE line (use a real incident the speaker supplies; if none, label the example hypothetical) | Tell the story in three sentences: what was changed, what stopped, how long it took to notice. NEEDS REAL EVIDENCE from the speaker; if there is no personal incident, say 'imagine' and keep it generic. | 1.5 |
| 3 | By the end you can predict, order and rehearse a change | Three icons for the three takeaways (read, order, rehearse) | State the one thing to remember: before you run a schema change, know its lock, order its steps and rehearse it. Say what they should do Monday: run the checklist on the next migration. | 1 |
| 4 | Most ADD COLUMN changes are safe; a few are not | Two columns: safe forms and risky forms (just labels) | Reassure first. The risk is the few forms that look identical in review. We will learn to tell them apart. | 1 |
| 5 | ALTER TABLE asks for the strongest lock unless told otherwise | Quote from https://www.postgresql.org/docs/current/sql-altertable.html: 'An ACCESS EXCLUSIVE lock is acquired unless explicitly noted.' | Read the quote. Point out that the table is locked for reads and writes while the lock is held. Source is the PostgreSQL docs. | 2 |
| 6 | ACCESS EXCLUSIVE conflicts with plain reads | Lock conflict diagram: ACCESS EXCLUSIVE against ACCESS SHARE taken by SELECT | A plain SELECT takes a lock too, and it conflicts. This is why a quick ALTER feels dangerous. | 1.5 |
| 7 | Your ALTER waits, and everything behind it waits too | Queue diagram: long transaction, then your ALTER, then new queries lining up | Walk the picture left to right. The danger is the wait, not the work. Cite https://sqltoolkit.dev/guides/add-not-null-column-postgres for the queueing behaviour. | 2 |
| 8 | lock_timeout: fail fast instead of waiting forever | Code on screen: BEGIN; SET LOCAL lock_timeout = '5s'; ALTER TABLE ... (large font, lines highlighted) | Explain SET LOCAL lasts until the end of the transaction. If it fails, you retry later; that is a good outcome. | 2 |
| 9 | Scans and rewrites are the other trap | Two small icons: 'scan every row' and 'rewrite the table' | Name the two expensive things. The next section sorts statements by which one they trigger. | 0.5 |
| 10 | Read any statement as lock, scan or rewrite | One-page cheat sheet table (statement, lock, scan, rewrite) built only from the PostgreSQL docs | Slow down. This table is the core of the talk; they will photograph it. Every row needs a docs source on the slide footer. | 2 |
| 11 | Nullable ADD COLUMN: brief lock, no rewrite | Code: ALTER TABLE orders ADD COLUMN discount_code text; | The lock is brief, but it still waits in the queue from slide 7. Pair it with lock_timeout. | 1.5 |
| 12 | A constant default is fast; a volatile default rewrites | Two code lines side by side, 'fast' and 'rewrites' labels (clock_timestamp as the volatile example) | Sources: the sqltoolkit and oneuptime pages. Say 'on Postgres 11 and later' and name the version caveat. | 2 |
| 13 | SET NOT NULL on existing data scans the table | Code line and an hourglass icon | This is the one that surprises people. The scan happens while the strong lock is held. | 1.5 |
| 14 | Add it NOT VALID, then VALIDATE separately | Code: ADD CONSTRAINT ... CHECK (...) NOT VALID; then VALIDATE CONSTRAINT (highlight both) | The first statement skips the scan. The second does the scan without blocking in the same way. Point to the docs section on NOT VALID. | 3 |
| 15 | A valid CHECK lets SET NOT NULL skip its scan | Docs quote: 'if a valid CHECK constraint exists ... which proves no NULL can exist, then the table scan is skipped' | Connect slides 13 and 14. This is the payoff of the pattern. | 1.5 |
| 16 | Build indexes CONCURRENTLY, outside a transaction | Code: CREATE INDEX CONCURRENTLY ...; with a 'not inside BEGIN' warning | Say what the option avoids and the transaction caveat. Mention migration tools that wrap migrations in transactions need a setting for this. | 2 |
| 17 | Backfill in small batches | Code: batched UPDATE by id range | Short transactions keep locks short. Keep the batch size as a variable and say you must choose it for your table. | 2 |
| 18 | Order the steps so each lock is short or weak | Flow diagram: add nullable, backfill, add NOT VALID, validate, set NOT NULL | Replay the sequence as one story. Ask the room which step they skip today. | 2 |
| 19 | Before step one: look for long transactions | Query on pg_stat_activity / pg_locks (check the exact query against the docs before use) | Explain that an old open transaction can block your ALTER. Show where to look, not a full tool. | 1.5 |
| 20 | Recap: read it, order it | Two checkmarks and one open box (rehearse) | Summarise two of the three skills before the rehearsal section. | 1 |
| 21 | Rehearse on a copy that is the size of production | Diagram: production snapshot to a scratch database | Explain that timings on a tiny staging database mislead. Do not quote a percentage. | 1.5 |
| 22 | Three ways to rehearse, and their limits | Three-row table: restore a snapshot, a linting tool, a shadow run tool (the speaker's tool listed as the third, labelled 'I work on this one') | Name each fairly using only what its docs say, e.g. Atlas documents `migrate lint` for lock and destructive-change checks (https://atlasgo.io/versioned/lint). Disclose again. | 2 |
| 23 | DEMO: plan a change and read the risk | Recorded terminal clip, large font, steps below | Cue: show the migration file, run the plan, read the lock risk line. Time limit 2 minutes. Commands for the speaker's tool must be checked on a clean machine (UNVERIFIED here). | 2 |
| 24 | Rehearsal has limits too | Short list of limits (disk, very large tables) from the speaker's own tool docs | Be honest about what rehearsal cannot show. Keep it to three lines. | 0.5 |
| 25 | Write the rollback plan before you run | Template with four blanks: trigger, command, owner, time limit | Explain that rolling back after success needs its own plan. Give them the template. | 1 |
| 26 | The checklist, and where to find me | Checklist plus a QR to the checklist page; contact; line 'I work at Lattice (open-source migration tool)' | Repeat the three skills. Say the affiliation again. Open for questions. | 1 |

Minutes column sums to 40. Slides 2, 10 and 22 need real evidence or sources before use; no statistics or customer logos are used.

## Demo cues and fallbacks

Only one demo: slide 23.

- Cue: say "Now I will show the plan for one ALTER TABLE." Steps: (1) show the migration file with the one `ADD COLUMN` line; (2) run the plan command of the tool; (3) read the lock risk and duration line aloud. Exact commands: UNVERIFIED, take them from the tool docs and test on a clean machine.
- Time limit: 2 minutes, then move on even if unfinished.
- Fallback: the recorded clip is the primary version; screenshots of each of the three steps are slides 23a to 23c in the appendix. There is no live network use.

## Cut list (drop in this order if running over)

| Order | Slide | Minutes saved |
|---|---|---|
| 1 | 24 Rehearsal has limits too (fold one line into slide 22) | 0.5 |
| 2 | 19 Look for long transactions | 1.5 |
| 3 | 17 Backfill in small batches | 2.0 |
| 4 | 16 CREATE INDEX CONCURRENTLY | 2.0 |
| 5 | 20 Recap | 1.0 |

Total available cuts: 7 minutes.

## Accessibility notes

- Recommended minimums (team guidance, not an external standard): body text 28 pt or larger, code 24 pt or larger, high contrast (dark text on light background or the reverse), no more than 6 lines of code per slide with the key lines highlighted.
- No walls of text: one claim and one visual per slide; the spoken notes carry the detail.
- Alt text for every diagram (slides 6, 7, 18, 21) written in the speaker notes field.
- Do not rely on colour alone to mark safe and risky; also use the words "safe" and "risky".

## Rehearsal plan

| Run | Goal | Timing target |
|---|---|---|
| 1 | Alone, with notes, to find unclear slides | Finish within 48 minutes; mark slides that ran long |
| 2 | In front of one colleague, demo clip included | 42 minutes or less; apply the first cuts if over |
| 3 | Full dress rehearsal, on the conference laptop or the same setup | 40 minutes plus 5 minutes of colleague questions |

## Asset checklist

- [ ] Demo repo or SQL file used on slides 8 to 18 (public, tagged).
- [ ] Recorded demo clip and three screenshots.
- [ ] Slide deck link and a QR code to the checklist page (page not created yet; placeholder).
- [ ] Closing slide with contact and the affiliation line "I work at Lattice, an open-source migration tool".
- [ ] Backup copy of slides on a USB drive and as PDF.
