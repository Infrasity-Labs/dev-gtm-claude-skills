# Example run: Referral Traffic

A recorded run of `/reddit-referral-traffic` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> How much traffic did Reddit send us in November and which threads drove visits? Analyse the Reddit referrals from our analytics export.

## The result

# Reddit referral traffic, November 2026

Based on sample data (FICTIONAL, invented numbers). Source: `sample-analytics-export.csv`, cross-read with `sample-reddit-log-extended.csv` and `product-brief.md`.

## Data source and limits

- Period: 2026-11-01 to 2026-11-30 (30 days). Tool: a made-up analytics tool; no sampling; bot filtering on.
- Fields in the export: date, campaign or referrer host, landing page, sessions, engaged sessions, signups (section A); referrer host totals (section B); site totals (section C).
- Section A is UTM tagged sessions (utm_source=reddit). Section B is all sessions whose referrer is a Reddit domain and it INCLUDES the section A sessions, so the two overlap. They are never added together here.
- The export has one section A row dated 2026-12-01 (golang-thread-v, 5 sessions, 3 engaged). It is outside the stated period and is excluded from every figure below.
- A consent banner hides an unknown share of visitors (size not tracked). In-app browsers and the Reddit app may show as direct traffic; their share is not tracked.
- Not in the export: bounce rate, time on page, conversions other than signups, a search or AI citation split, per-referrer-view signups, and day-level data for the referrer view (section B is a month total per host).

## Reddit sessions

Two views, not summed:
| view | sessions | engaged sessions | engaged rate |
|------|----------|------------------|--------------|
| UTM tagged (section A, period only) | 819 | 532 | 65.0% |
| Reddit referrer hosts (section B, includes the UTM sessions) | 961 | 577 | 60.0% |

Section B by host: reddit.com 500 (300 engaged), old.reddit.com 207 (124), out.reddit.com 254 (153). Not shown separately: Reddit app referrers (tool does not report them).
Implied untagged referrer sessions = 961 minus 819 = 142 (14.8% of the referrer view), 45 engaged (31.7%). This is arithmetic on the export's overlap statement, not a number the export prints.

Signups: 41 from UTM sessions (section A). Section B has no signup column, so referrer-view signups are not tracked.

### By day (section A, UTM tagged, sessions / engaged / signups)

| date | sessions | engaged | signups | campaigns |
|------|----------|---------|---------|-----------|
| 11-03 | 22 | 13 | 2 | postgres-thread-a |
| 11-05 | 4 | 2 | 0 | devops-thread-b |
| 11-07 | 30 | 17 | 3 | postgres-thread-k |
| 11-10 | 228 | 150 | 19 | golang-thread-c |
| 11-11 | 95 | 63 | 0 | golang-thread-c |
| 11-12 | 38 | 25 | 0 | golang-thread-c |
| 11-13 | 25 | 16 | 0 | golang-thread-c, selfhosted-thread-m |
| 11-15 | 31 | 20 | 2 | backend-thread-o |
| 11-16 | 13 | 9 | 0 | backend-thread-o |
| 11-17 | 89 | 58 | 6 | postgres-thread-e, backend-thread-o |
| 11-18 | 38 | 25 | 0 | postgres-thread-e, backend-thread-o |
| 11-19 | 31 | 19 | 1 | postgres-thread-e, devops-thread-q |
| 11-20 | 7 | 5 | 0 | postgres-thread-e |
| 11-21 | 37 | 24 | 3 | selfhosted-thread-s |
| 11-22 | 15 | 10 | 0 | selfhosted-thread-s |
| 11-23 | 6 | 4 | 0 | selfhosted-thread-s |
| 11-24 | 14 | 8 | 1 | devops-thread-f, selfhosted-thread-s |
| 11-26 | 5 | 3 | 0 | backend-thread-u |
| 11-28 | 57 | 38 | 4 | golang-thread-v |
| 11-29 | 24 | 16 | 0 | golang-thread-v |
| 11-30 | 10 | 7 | 0 | golang-thread-v |

Days not listed have no UTM sessions in the export. The log's post dates match the first row of each campaign.

### By subreddit (from the campaign tag prefix) and landing page

| subreddit | sessions | engaged | engaged rate |
|-----------|----------|---------|--------------|
| golang | 471 | 312 | 66.2% |
| postgres | 192 | 122 | 63.5% |
| selfhosted | 67 | 43 | 64.2% |
| backend | 57 | 37 | 64.9% |
| devops | 32 | 18 | 56.3% |

| landing page | sessions | engaged | signups | signups per session |
|--------------|----------|---------|---------|--------------------|
| /blog/shadow-run | 471 | 312 | 23 | 4.9% |
| /docs/quickstart | 249 | 159 | 13 | 5.2% |
| /docs/install | 67 | 43 | 3 | 4.5% |
| /docs/rollback | 32 | 18 | 2 | 6.3% (2 signups, anecdotal) |

Top campaigns: golang-thread-c 380 sessions (46.4% of UTM sessions), postgres-thread-e 140, golang-thread-v 91 (in period), selfhosted-thread-s 61, backend-thread-o 52. Log check: clicks_utm in the log sum to 824 on tagged rows; export in-period total is 819; the difference of 5 is the out-of-period 12-01 row (the log counts 96 for thread-v, export has 91 in period plus 5 on 12-01).

## Quality compared with the site average (same metric: engaged sessions)

| group | sessions | engaged | engaged rate |
|-------|----------|---------|--------------|
| Reddit UTM tagged | 819 | 532 | 65.0% |
| Reddit referrer view | 961 | 577 | 60.0% |
| Site, all sources (section C, includes Reddit) | 6,240 | 3,430 | 55.0% |
| Site excluding the Reddit referrer view (6,240 minus 961) | 5,279 | 2,853 | 54.0% |

Signups per session: UTM 41 / 819 = 5.0%; site 310 / 6,240 = 5.0% (the site figure includes the 41). The two are equal at this precision, so Reddit UTM traffic engages somewhat more but does not sign up more per session in this export.
Not comparable, so no figure is claimed: quickstart and pricing visits. Section C gives 1,180 quickstart-visiting sessions and 410 pricing-visiting sessions for the whole site, but the export has no such count for Reddit sessions (only landing pages, which is a different metric). Bounce: the site has 1,990 sessions under 10 seconds of engagement (31.9%), the export has no equivalent for Reddit, so no bounce comparison is made.

## Spike shape

- golang-thread-c (post, 11-10): 228, 95, 38, 19 sessions over four days, 380 total. 85% arrived in the first 48 hours (323 of 380), and the tail ends on day 4. This is the usual post spike.
- The other four posts (thread-e, thread-o, thread-s, thread-v) show the same shape in the export, about 60, 25, 10 and 5 percent of sessions on days 1 to 4, so roughly 85% arrive in the first 48 hours (thread-v's day-4 row falls outside the period).
- Replies (thread-a, b, f, k, m, q, u) appear on a single date each, with nothing on following days. The export therefore shows no persisting trickle from replies; whether replies keep sending people later is not visible in section A (one dated row each).
- Long tail from search or AI citations: not tracked, the export has no search or citation split.
- Timing is not proof of cause. The spikes coincide with the posts; the export alone does not prove the posts caused them.

## Data quality

- Sessions with no referrer: 1,870 of 6,240 site sessions (30.0%). Some of these may be Reddit app or in-app browser traffic; the share is not tracked, so no number is assigned.
- Untagged Reddit referrer sessions: 142 (derived above); these cannot be tied to a thread.
- The UTM view captures 819 of 961 referrer sessions (85.2%).
- Small samples: every reply campaign has under 31 sessions; devops (32 sessions, 1 + 1 + 0 signups across three campaigns) and rollback landing (2 signups) are anecdotal.
- Concentration: one post, thread-c, is 46.4% of UTM sessions and 19 of 41 signups.
- Bots: the tool says bot filtering is on; the filtered volume is not given.

## Findings

Worked (evidence from the export):
1. The golang build-log post (thread-c) sent 380 sessions and 19 signups, the largest single source, with a 66.1% engaged rate (251 of 380).
2. Reddit UTM sessions engaged at 65.0% against 55.0% for the whole site.
3. Posts with a tagged link (five) sent 729 of the 824 logged tagged clicks, so original posts carry volume while each reply is small.

Did not work or cannot be shown:
1. The devops community: 32 sessions across three campaigns and 2 signups; low volume.
2. Replies: 7 tagged replies sent 95 sessions in total and 7 signups, and none produced a visible tail.
3. Equal signup rate: Reddit sessions did not convert better than the site average (5.0% each).

## Tracking recommendations

1. Make the day-level referrer view available: export section B by day and by landing page, with signups, so untagged Reddit sessions (142) can be located.
2. Add a UTM to every link the team posts, including replies, and a landing page per subreddit (for example `/r/postgres`) so devops-style low volume can be told apart from a bad page. Check each subreddit's link rules first.
3. Report the quickstart and pricing visits for the Reddit segment, so quality can be compared with the site on the same metric.
4. Track the Reddit app and in-app browser as a separate source if the tool allows, and record the share of sessions hidden by the consent banner.
5. Keep the export period and the read date on the first line of every report so out-of-period rows like the 12-01 row are caught.
