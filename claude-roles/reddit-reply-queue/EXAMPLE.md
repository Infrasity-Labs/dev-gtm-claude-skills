# Example run: Reply Queue

A recorded run of `/reddit-reply-queue` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have the ranked threads. Two of us will reply. Build a shared queue so answers are timely, each reply has an owner who actually knows the topic, and we stay within safe limits.

## The result

# Reply queue, created 2026-12-29 09:00 UTC

People are FICTIONAL (Mara Venn, Dev Okafor); thread rows T1 to T5 are FICTIONAL pasted threads (based on sample data); L1 and L2 are live threads from the intent-score test.

## Daily limits (ASSUMPTION: no cadence guard or rules digest was supplied)
- At most 5 replies per person per day and at most 2 per person in the same subreddit per day. Source: conservative default in this skill, labelled assumption.
- Time budget: Mara 60 minutes a day, Dev 45 minutes a day (given).
- Stricter written rules win where known: r/mysql rule 2 is "No Self Promotion" (https://www.reddit.com/r/mysql/ , read 2026-12-29), so L1 is help-only.
- Never move an item to the other person's account to beat a limit; overflow waits until tomorrow.

## Queue table (only items whose action is Answer or Watch)
Priorities: P1 due within 4 working hours, P2 within 24 hours, P3 in the weekly batch. Items expire when the thread is 48 hours old.
| Thread | Subreddit | Owner (expertise) | Due (UTC) | Priority | Status | Notes |
|---|---|---|---|---|---|---|
| T1 NOT NULL on a 200M row table (pasted, 3h old at creation) | r/sample_postgres | Mara (PostgreSQL locks) | 2026-12-29 13:00 | P1 | New | Answer without mention; rule fit unknown. Expires when the thread is 48 h old, about 2026-12-31 06:00 |
| T5 lock-risk checker request (pasted, 6h old) | r/sample_selfhosted | Mara (lock behaviour) | 2026-12-29 13:00 | P1 | New | Ask database and version first; mention only after the rules check, with disclosure |
| L1 https://www.reddit.com/r/mysql/comments/1yupqyd/a_deploy_failed_a_migration_3_times_killed_1205/ (created 2026-12-27 10:52 UTC) | r/mysql | Dev (MySQL operations) | 2026-12-29 10:30 | P1 | New | Help only, NO mention (rule 2). Expires 2026-12-29 10:52 UTC (48 h): if not posted by then, mark Expired |
| T2 Atlas vs Liquibase for 60 engineers (pasted, 1d old) | r/sample_devops | Dev (CI rollbacks) | 2026-12-30 09:00 | P2 | New | Watch; answer only if a fact question appears; flag competitor mentions |
| T4 failed MySQL migration vent (pasted, 5h old) | r/sample_backend | Dev (MySQL operations) | weekly batch 2027-01-04 | P3 | New | Answer without mention or skip; mostly sympathy |
| L2 https://www.reddit.com/r/PostgreSQL/comments/1yngno4/how_do_you_review_postgres_schema_changes_as_a/ | r/PostgreSQL | Mara (schema review) | weekly batch 2027-01-04 | P3 | New | Watch; another vendor's thread, no mention; thread is 11 days old, so it is a reading item |

Excluded (Skip): T3 general show-your-projects thread.
Load check for 2026-12-29: Mara has 2 items (T1, T5) in different subs, within 5 per day and 60 minutes (2 x 20 min); Dev has L1 and, later, T2, within 5 per day and 45 minutes. The two pasted items can be done by the same person because they are different subs.

## Statuses
New, Drafting, Needs review (tone and disclosure, using the Tone Check and Disclosure Lines skills), Posted, Skipped, Expired. Every Posted item records the permalink of the reply and the time posted (UTC). Skipped items record the reason.

## Per-item checklist before posting
- [ ] Re-read the thread; confirm no new answer made the reply redundant.
- [ ] The owner is the account holder, knows the topic from experience, and is past warmup in that sub (assumed true for both owners in this sample run).
- [ ] Rules verdict checked for the sub (r/mysql: no mention; unknown subs: no mention until checked).
- [ ] If the product is named, the disclosure line is in the first or last line.
- [ ] Facts are from official docs or first-hand experience, with the doc link in the reply when a fact is non-obvious.
- [ ] Posted by the owner by hand, not by a script; log the permalink.

## Weekly review template (Mondays)
Counts by status; median time from New to Posted; replies removed or filtered and the reason; items Skipped or Expired with reasons; limit breaches (should be 0); whether any thread should be moved to the escalation lane.

## Escalation lane
- Threads about bugs, complaints or support needs go to the Support Handoff skill (no promises of dates).
- Threads that name the product wrongly or discuss it (for example a misspelling) go to the Brand Mentions skill.
- Threads where a competitor is discussed go to the Rival Mentions skill (T2 and L1 comments name other tools).
No queue item may be auto-posted; every reply is written and sent by its owner.
