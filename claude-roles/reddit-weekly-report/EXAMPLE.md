# Example run: Weekly Report

A recorded run of `/reddit-weekly-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the Reddit weekly report for the week of 9 to 15 November 2026 for our founder. Include what happened, anything that went wrong, and what we need to decide.

## The result

# Reddit weekly report: week of 2026-11-09 (Monday) to 2026-11-15 (Sunday)

Based on sample data (FICTIONAL, invented numbers). Items are identified by the log's placeholder ids (no real permalinks exist because the threads are fictional).

## Summary

The week was strong on reach and had one moderation removal: a build-log post drove most of the month's early signups, and one reply was removed under a self-promotion rule.
- 3 posts and 3 replies; 21 UTM signups (up from 5) and 5 activations (up from 2).
- 1 removal (r/sample_backend, rule 4 self-promo); a tracked post followed in the same subreddit three days later.
- Disclosure was recorded on 1 of 4 product-mention items; 3 are unverified.
- Decision needed: do we keep posting tracked links in r/sample_backend, or pause and ask the moderators first? Owner: founder.

## Activity

| measure | this week (11-09 to 11-15) | last week (11-02 to 11-08) | change |
|---------|----------------------------|----------------------------|--------|
| original posts | 3 (thread-l, thread-c, thread-o) | 0 | +3 |
| replies | 3 (thread-d, thread-m, thread-n) | 6 (h, a, i, b, j, k) | -3 |
| items mentioning the product | 4 (c, d, m, o) | 2 (a, k) | +2 |
| of which disclosure recorded | 1 (m, "disclosed founder") | 2 (a, k) | see compliance |
| removals | 1 (thread-d) | 0 | +1 |
| warnings, bans | not tracked | not tracked | - |

Cadence caps: none supplied, so the activity is not compared to a cap (not tracked). Source: log rows by date.

## Outcomes (UTM tagged, from the Lead Tracker test output)

| measure | this week | last week | denominators and source |
|---------|-----------|-----------|--------------------------|
| clicks | 438 | 56 | tagged rows only: c 380, o 52, m 6 this week; a 22, b 4, k 30 last week (log column clicks_utm) |
| signups (UTM) | 21 | 5 | c 19, o 2, m 0; a 2, b 0, k 3 |
| activated | 5 | 2 | c 5; a 1, k 1 |
| paying teams | 1 | 0 | c 1 (a single team, anecdote) |
| self-reported Reddit signups | 5 | 2 | c 4, o 1; a 1, k 1. Field response rate not tracked |

Signups per click: 21 / 438 = 4.8% this week; 5 / 56 = 8.9% last week (small sample, 5 signups). Not tracked: thread-d's 1 logged click (no tag), signups from items without a link, revenue. UTM and self-reported figures are not merged. Referral traffic test output (period November, section A) matches the log for clicks, in-period.

## Compliance

- Removals: 1. thread-d, r/sample_backend, reply with a product mention, removed by a mod under rule 4 (self-promo). Cause per the log note; the mod message text is not in the data. Fix applied: not recorded in the inputs.
- Follow-up risk: thread-o (post with a tracked link, 52 clicks) went into r/sample_backend on 11-15, three days after the removal. Whether links are allowed there is not verified. It was not removed as of the log.
- Disclosure checks: 4 items mentioned the product (c, d, m, o). Disclosure is recorded for 1 (thread-m). For c, d and o the log has no disclosure note, so disclosure is "not verified", which is a record gap, not proof of a missing disclosure. Last week 2 of 2 mentions had "disclosed founder".
- Promotion share: 4 of 6 items this week mentioned the product (67%); last week 2 of 6 (33%). No cap supplied to compare against.
- Warnings or bans: not tracked.

## Community

Top three threads by upvotes (first read): thread-c 212 (41 comments, r/sample_golang build log), thread-o 35 (11 comments, r/sample_backend build log), thread-l 27 (19 comments, r/sample_devops question to the community). By comments: thread-c 41, thread-l 19, thread-o 11.
- Best-received reply: thread-n, 7 upvotes and 2 comments in r/sample_golang (no link). Why: the log has no reply text, so the reason is not known.
- Worst-received: thread-d, 2 upvotes, 0 comments, removed (rule 4). Cause known from the log note only.
- Unanswered high-intent threads in the queue (sample file sample-threads.md, ages as written there, not verified against any live thread): T1 (r/sample_postgres, NOT NULL on a 200M row table, 6 comments) and T5 (r/sample_selfhosted, asks for a lock-risk checker, 2 comments). The log shows no reply to either.

## Learnings (evidence, then action)

1. The build-log post thread-c produced 19 of the 21 week signups and 5 of 5 activations (log). Action: schedule the next build log or data post, with the disclosure line written in the first sentence, and tag every link.
2. A removal under rule 4 was followed three days later by another tracked link in the same subreddit (thread-d 11-12, thread-o 11-15). Action: read the r/sample_backend rules and message the mods before any further link there; reply without a link meanwhile.
3. The question post thread-l had 19 comments for 27 upvotes (0.70 comments per upvote against 0.19 for thread-c) and no link. Action: read its 19 comments and pull recurring questions into reply topics. Comment text was not part of the inputs, so what they say is not known. One post is not a trend.

## Next week (11-16 to 11-22)

- Planned: reply to T1 and T5 with a worked answer (disclosed founder, no link unless asked); one data-style post in a subreddit with a verified link rule.
- Rest: r/sample_backend (links) until the mod question is answered.
- Open decisions: link policy in r/sample_backend (owner: founder); who logs disclosure for each item (owner: not assigned in the inputs).
- Risks: disclosure gaps in the log; a second removal in the same community would raise a ban risk (unverified).

## Sources

`sample-reddit-log-extended.csv` (rows thread-a, b, c, d, h, i, j, k, l, m, n, o), `sample-threads.md` (T1, T5), lead tracker and referral traffic test outputs at an earlier sample run and an earlier sample run. No live Reddit pages were opened (not available in this environment).
