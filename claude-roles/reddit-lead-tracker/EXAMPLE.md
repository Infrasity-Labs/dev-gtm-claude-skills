# Example run: Lead Tracker

A recorded run of `/reddit-lead-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which of our Reddit activity actually produced signups? Set up lead tracking for Reddit and count what Reddit sent us in November.

## The result

# Reddit lead tracker: Lattice, November 2026

Based on sample data (FICTIONAL, invented numbers): `sample-reddit-log-extended.csv` (22 items, 2026-11-01 to 2026-11-28), `product-brief.md` (funnel and site totals) and `sample-analytics-export.csv` (site total signups only). No CRM export and no signup-form export were supplied, so everything below the signup count comes from the log columns. Subreddit rule pages for the fictional communities do not exist; the only rule evidence is the log note on thread-d.

## Funnel stage definitions

1. Link click: a visit to a Lattice URL carrying `utm_source=reddit` (the log column `clicks_utm`).
2. Docs visit: a session that opens any `/docs` page. Not tracked separately in the log.
3. Signup: a new account or Lattice Cloud waitlist entry whose first-touch UTM source is reddit (`signups_utm`).
4. Activated: a signup that reaches a first successful migration run (brief: 42 activated out of 310 signups site-wide, sample numbers).
5. Paying team: a team on the 40 USD per seat plan or the 600 USD pilot (brief: 6 paying teams site-wide, sample).

## UTM convention

Every link posted by the team: `https://lattice-sample.example/<page>?utm_source=reddit&utm_medium=community&utm_campaign=<subreddit>-<thread-id>`, example `utm_campaign=postgres-thread-a`. Links are plain and visible, no shorteners or redirects. Only post a tracked link where the subreddit rules allow links. Where rules are unknown ("not verified" here, fictional communities) check the sidebar rules before linking.

## Self-reported source field

Signup form gets an optional field "How did you hear about us?" with options (search, GitHub, a friend, Reddit, other) and a free-text box. It is optional. Check the wording against the privacy policy before shipping (not reviewed by a lawyer here). Individuals are not matched to Reddit usernames unless they volunteer a username.

## Tracking sheet (one row per post or reply)

| date | subreddit | id | type | UTM campaign | clicks | signups (UTM) | activated | paying | self-reported Reddit | notes |
|------|-----------|----|------|--------------|--------|---------------|-----------|--------|----------------------|-------|
| 11-01 | r/f_postgres | thread-g | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | no link posted |
| 11-02 | r/f_selfhosted | thread-h | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | no link posted |
| 11-03 | r/f_postgres | thread-a | reply | postgres-thread-a | 22 | 2 | 1 | 0 | 1 | disclosed founder |
| 11-04 | r/f_golang | thread-i | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | asked a question and no link |
| 11-05 | r/f_devops | thread-b | reply | devops-thread-b | 4 | 0 | 0 | 0 | 0 | - |
| 11-06 | r/f_backend | thread-j | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | no link posted |
| 11-07 | r/f_postgres | thread-k | reply | postgres-thread-k | 30 | 3 | 1 | 0 | 1 | disclosed founder |
| 11-09 | r/f_devops | thread-l | post | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | asked the community how they roll back and no link |
| 11-10 | r/f_golang | thread-c | post | golang-thread-c | 380 | 19 | 5 | 1 | 4 | build log |
| 11-12 | r/f_backend | thread-d | reply | not tracked (no campaign tag) | 1 (log) | not tracked | not tracked | not tracked | not tracked | removed by mod rule 4 self-promo |
| 11-13 | r/f_selfhosted | thread-m | reply | selfhosted-thread-m | 6 | 0 | 0 | 0 | 0 | disclosed founder |
| 11-14 | r/f_golang | thread-n | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | no link posted |
| 11-15 | r/f_backend | thread-o | post | backend-thread-o | 52 | 2 | 0 | 0 | 1 | build log |
| 11-17 | r/f_postgres | thread-e | post | postgres-thread-e | 140 | 6 | 2 | 0 | 2 | data post |
| 11-18 | r/f_postgres | thread-p | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | no link posted |
| 11-19 | r/f_devops | thread-q | reply | devops-thread-q | 17 | 1 | 0 | 0 | 0 | disclosed founder |
| 11-20 | r/f_golang | thread-r | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | no link posted |
| 11-21 | r/f_selfhosted | thread-s | post | selfhosted-thread-s | 61 | 3 | 1 | 0 | 1 | data post |
| 11-24 | r/f_devops | thread-f | reply | devops-thread-f | 11 | 1 | 0 | 0 | 0 | - |
| 11-25 | r/f_postgres | thread-t | reply | not tracked (no link) | not tracked | not tracked | not tracked | not tracked | not tracked | no link posted |
| 11-26 | r/f_backend | thread-u | reply | backend-thread-u | 5 | 0 | 0 | 0 | 0 | disclosed founder |
| 11-28 | r/f_golang | thread-v | post | golang-thread-v | 96 | 4 | 1 | 0 | 1 | build log |

"Not tracked" marks a value the log does not have. It is not zero. Rows without a link cannot show UTM signups, though they may still have influenced signups that appear elsewhere.

Totals of the 12 tagged rows: clicks 824, signups 41, activated 11, paying 1, self-reported Reddit 11.
Items with a campaign tag: 12 of 22 (5 posts, 7 replies). Items without a tag: 10 of 22 (1 post and 9 replies; 9 had no link posted and 1 was the removed item with 1 logged click and no tag).

## Reconciliation

| measure | figure | source |
|---------|--------|--------|
| UTM signups | 41 | log column signups_utm, summed over 12 tagged items |
| Self-reported "Reddit" signups | 11 | log column selfreported_reddit, summed |
| Reddit share of site signups | 41 of 310 | brief monthly sample (310 signups), shown for scale only |

The two numbers are reported separately and not merged. Self-reported (11) is lower than UTM (41), and all 11 self-reported answers sit on rows that also have UTM signups. Possible explanations, which are hypotheses and not confirmed by this data: the field is optional and many do not answer; the form may have been added late; people may pick another option. What would answer it: the count of signups that answered the form at all, which is not tracked, so the response rate is unknown. This data cannot show dark traffic (people who read a thread, then searched the name): no item shows self-reported Reddit signups beyond its UTM signups, and signups from untagged traffic are not tracked. No attempt is made to estimate it.

## Ratios (actual counts only, denominators shown)

| ratio | numerator / denominator | value | sample flag |
|-------|-------------------------|-------|-------------|
| clicks to signups, all tagged | 41 / 824 | 5.0% | ok (41 signups >= 30) |
| signups to activated | 11 / 41 | 26.8% | ok |
| signups to paying | 1 / 41 | 2.4% | one team only, treat as an anecdote |
| posts: clicks to signups | 34 / 729 (5 tagged posts) | 4.7% | ok (34 >= 30), only 5 posts |
| replies: clicks to signups | 7 / 95 (7 tagged replies) | 7.4% | small sample: 7 signups, under 30 |
| signups per tagged post | 34 / 5 | 6.8 | median would be better; thread-c alone has 19 |
| signups per tagged reply | 7 / 7 | 1.0 | small sample |

Note: reply clicks in the log total 96; 1 of them (thread-d) has no tag, so 95 are tagged and used above. Site-wide activation in the brief is 42 / 310 = 13.5% (sample), so 26.8% among Reddit signups is a higher number, but 11 activated is a small sample and no causal claim is made.

## Lead notes (conversations and follow-up)

No DM, reply or form message asking for contact or a pilot is in the supplied data, so no lead is logged. Nothing is invented. When one appears: write it in the CRM with source "Reddit", the thread URL and the date, only if the person asked to be contacted or volunteered contact details. Do not DM people who only posted a question. Fictional mentions in `sample-mentions.md` (M2, M5) are public questions and not requests for contact, so they are answers to post in the thread, not leads.

## Rule and risk check on links

- thread-d (r/sample_backend, 11-12) was removed by a moderator under rule 4, self-promo. After that, thread-o (11-15, a post with a tracked link, 52 clicks) and thread-u (11-26, a reply with a tracked link) went into the same community. Whether links are allowed there after the removal is not verified. Recommend reading the rules page and asking the mods before the next tracked link there. No tracked link should be posted in r/sample_backend until that is settled.
- Rule status for the other four fictional subreddits: not verified.

## Summary and limits

- Top posts by UTM signups: thread-c 19 (r/sample_golang build log), thread-e 6 (r/sample_postgres data post), thread-v 4 (golang build log), thread-k 3 (reply, r/sample_postgres), thread-s 3 (selfhosted data post).
- Types: posts produced 34 of 41 signups from 5 of 12 tagged items; replies 7. thread-c alone is 19 of 41 (46%), so the average hides one outlier.
- Paying: 1 team, from thread-c (one row, anecdote).
- The data cannot answer: how many signups came from untagged or no-link items, response rate of the self-reported field, docs visits per thread, whether the 11 activations differ from non-Reddit activations in any lasting way, or any revenue.
- Sample caveat: all numbers are invented.
