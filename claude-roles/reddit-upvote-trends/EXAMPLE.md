# Example run: Upvote Trends

A recorded run of `/reddit-upvote-trends` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have been on Reddit for a month for Lattice. What content works for us? Give me upvote trends by subreddit, format and timing and tell me what to repeat next month. Log is attached.

## The result

# Upvote trends: Lattice on Reddit, November 2026

Based on sample data (FICTIONAL, invented numbers). Source files: `sample-reddit-log-extended.csv` (22 items, 2026-11-01 to 2026-11-28) and `sample-subreddit-baselines.md`. Scores are the "first read" column (about 48 hours after posting), read once; the log gives the read time only as "about 48 hours after posting". Fields that do not exist in the log are marked "not tracked": post length, comment text.

## Normalisation method and baseline sources

Relative score = item score divided by the median score of recent items of the same type (post or reply) in the same subreddit. 2.0 means twice the median. Medians come from the sample file (25 recent posts and 25 recent replies per community, read 2026-12-14, invented). The real subreddit pages could not be used: reddit.com and old.reddit.com top pages were blocked or required login when opened (https://www.reddit.com/r/golang/top/?t=month, https://old.reddit.com/r/golang/top/?t=month). So the baseline is NOT verified against live pages; it is a pasted sample.

| subreddit | median post | median reply |
|-----------|-------------|--------------|
| r/sample_postgres | 40 | 8 |
| r/sample_devops | 25 | 6 |
| r/sample_golang | 90 | 10 |
| r/sample_backend | 20 | 5 |
| r/sample_selfhosted | 18 | 4 |

## Dataset (22 items)

| id | date | day | subreddit | type | format | hour UTC | product mention | score | comments | relative score | comments per score |
|----|------|-----|-----------|------|--------|----------|-----------------|-------|----------|----------------|--------------------|
| thread-g | 11-01 | Sun | postgres | reply | answer | 10 | no | 8 | 2 | 1.00 | 0.25 |
| thread-h | 11-02 | Mon | selfhosted | reply | answer | 20 | no | 3 | 1 | 0.75 | 0.33 |
| thread-a | 11-03 | Tue | postgres | reply | answer | 14 | yes | 14 | 3 | 1.75 | 0.21 |
| thread-i | 11-04 | Wed | golang | reply | question | 18 | no | 6 | 4 | 0.60 | 0.67 |
| thread-b | 11-05 | Thu | devops | reply | answer | 9 | no | 5 | 1 | 0.83 | 0.20 |
| thread-j | 11-06 | Fri | backend | reply | answer | 8 | no | 11 | 5 | 2.20 | 0.45 |
| thread-k | 11-07 | Sat | postgres | reply | answer | 14 | yes | 21 | 6 | 2.62 | 0.29 |
| thread-l | 11-09 | Mon | devops | post | question | 17 | no | 27 | 19 | 1.08 | 0.70 |
| thread-c | 11-10 | Tue | golang | post | build log | 15 | yes | 212 | 41 | 2.36 | 0.19 |
| thread-d | 11-12 | Thu | backend | reply | answer | 11 | yes | 2 | 0 | 0.40 | 0.00 (removed by mod, rule 4 self-promo) |
| thread-m | 11-13 | Fri | selfhosted | reply | answer | 9 | yes | 4 | 0 | 1.00 | 0.00 |
| thread-n | 11-14 | Sat | golang | reply | answer | 21 | no | 7 | 2 | 0.70 | 0.29 |
| thread-o | 11-15 | Sun | backend | post | build log | 14 | yes | 35 | 11 | 1.75 | 0.31 |
| thread-e | 11-17 | Tue | postgres | post | data post | 13 | yes | 88 | 17 | 2.20 | 0.19 |
| thread-p | 11-18 | Wed | postgres | reply | answer | 15 | no | 18 | 4 | 2.25 | 0.22 |
| thread-q | 11-19 | Thu | devops | reply | answer | 12 | yes | 13 | 3 | 2.17 | 0.23 |
| thread-r | 11-20 | Fri | golang | reply | answer | 9 | no | 10 | 3 | 1.00 | 0.30 |
| thread-s | 11-21 | Sat | selfhosted | post | data post | 14 | yes | 44 | 9 | 2.44 | 0.20 |
| thread-f | 11-24 | Tue | devops | reply | answer | 16 | yes | 9 | 2 | 1.50 | 0.22 |
| thread-t | 11-25 | Wed | postgres | reply | answer | 10 | no | 12 | 2 | 1.50 | 0.17 |
| thread-u | 11-26 | Thu | backend | reply | answer | 16 | yes | 3 | 1 | 0.60 | 0.33 |
| thread-v | 11-28 | Sat | golang | post | build log | 15 | yes | 57 | 13 | 0.63 | 0.23 |

Overall median relative score: 1.29. Posting-time windows (UTC): 08-12, 12-16, 16-21 (hours 8 to 11, 12 to 15, 16 to 20).

## Grouped results (count, median relative score)

| group | n | median relative | flag |
|-------|---|-----------------|------|
| format: answer | 15 | 1.00 | |
| format: build log | 3 | 1.75 | anecdotal |
| format: data post | 2 | 2.32 | anecdotal |
| format: question | 2 | 0.84 | anecdotal |
| type: post | 6 | 1.98 | |
| type: reply | 16 | 1.00 | |
| subreddit: postgres | 6 | 1.98 | |
| subreddit: devops | 4 | 1.29 | |
| subreddit: golang | 5 | 0.70 | |
| subreddit: backend | 4 | 1.18 | |
| subreddit: selfhosted | 3 | 1.00 | anecdotal |
| weekday: Tue | 4 | 1.98 | |
| weekday: Sat | 4 | 1.57 | |
| weekday: Thu | 4 | 0.72 | |
| weekday: Wed | 3 | 1.50 | anecdotal |
| weekday: Fri | 3 | 1.00 | anecdotal |
| weekday: Mon | 2 | 0.92 | anecdotal |
| weekday: Sun | 2 | 1.38 | anecdotal |
| window 08-12 | 7 | 1.00 | |
| window 12-16 | 9 | 2.20 | |
| window 16-21 | 6 | 0.72 | |
| product mention: yes | 12 | 1.75 | |
| product mention: no | 10 | 1.00 | |
| length | - | not tracked | length was not recorded in the log |

Mention versus no mention, within type (because mention and type are confounded: 5 of the 6 posts mention the product):
- replies with mention: n=7, median 1.50 (range 0.40 to 2.62). Replies without mention: n=9, median 1.00 (range 0.60 to 2.25). The ranges overlap widely.
- posts with mention: n=5, median 2.20. Posts without mention: n=1 (thread-l), 1.08, anecdotal, no comparison possible.

Reply-only windows (to remove the post effect): 12-16 n=4 median 2.21; 08-12 n=7 median 1.00; 16-21 n=5 median 0.70.

## Engagement quality beyond the score

- Comments per score is highest on the two question items (0.67 and 0.70): they produced discussion, not votes. Build logs and data posts sit at 0.19 to 0.31: votes with comparatively little talk.
- Whether comments were substantive: not assessed, comment text is not tracked in the log. No item can be called high score and low trust from this data.
- thread-v (build log, 57 points) looks like a good post in raw numbers but is 0.63 of the r/sample_golang post median (90): the golang baseline is high.

## Decay

Both readings exist for 21 of 22 items (thread-d was removed, so no later read). The later read (about 14 days after) is 0 to 18 percent above the first read for every item (for example thread-c 212 to 231, +9%; thread-e 88 to 97, +10%; thread-s 44 to 52, +18%). No item shows a slow burn (growth beyond 20%) or a fade. Two readings only, so the shape between them is unknown; scores mostly settle inside 48 hours. Read times other than "about 48 hours" and "about 14 days" are not recorded.

## Losers (relative score under 1.0)

Seven items: thread-h 0.75, thread-i 0.60, thread-b 0.83, thread-d 0.40 (removed), thread-n 0.70, thread-u 0.60, thread-v 0.63.
What they share:
- Time: 4 of 7 were posted 16-21 UTC (h, i, n, u), 2 at 08-12 UTC (b, d), 1 at 12-16 UTC (v). The 16-21 window holds 4 of its 6 items under 1.0.
- Place: 5 of 7 are in r/sample_golang (i, n, v) or r/sample_backend (d, u). Golang has the highest baselines (post 90, reply 10), so its items face the hardest bar.
- Promotion is not the whole story: 3 of 7 (h, i, n) had no link and no product mention, so low scores are not explained by promotion alone.
- Removed item: thread-d mentioned the product with a link in r/sample_backend and was removed by a mod under rule 4 (self-promo). It is the only removal in the 22 items, so a pattern cannot be claimed.

## Conclusions with confidence

1. Repeat: build logs and data posts, 12-16 UTC. Evidence: posts median 1.98, build log 1.75 (n=3), data post 2.32 (n=2). Confidence: low, because formats have fewer than 4 items each (anecdotal) and 5 of 6 posts were in the 12-16 window.
2. Repeat: answer replies in r/sample_postgres. Evidence: subreddit median 1.98, n=6, including 4 replies with relative scores from 1.00 to 2.62. Confidence: medium-low.
3. Hint, not a rule: reply timing 12-16 UTC beat 16-21 UTC (2.21 versus 0.70 medians, n=4 versus n=5). Confidence: low; the 12-16 group has only 4 items.
4. No firm conclusion on product mentions: replies with a disclosed mention median 1.50 versus 1.00 without, but ranges overlap and n is 7 versus 9. Mention does not hurt in this sample, except the one removal (thread-d). Confidence: low.
5. Stop (hint): posting in r/sample_golang with expectations of a post-level score; its post median (90) is the highest. Evidence: golang median 0.70 (n=5). Confidence: low; sample is small.
6. Correlation in a sample of 22 across 5 communities is a hint only.

## Next test (one variable changed)

For the next four weeks, post answer replies (same format, same communities, disclosed founder affiliation on all of them) and change only the posting window: alternate 12-16 UTC against 16-21 UTC, 6 replies in each window. Keep subreddit mix, thread age at reply and product mention rule the same. Compare median relative scores using the same baselines. Note: this changes posting time only.

## Limits
- All data is sample data; baselines are pasted sample values, not verified from live pages.
- Votes are a signal of reception, not the goal. No revenue link is made here.
