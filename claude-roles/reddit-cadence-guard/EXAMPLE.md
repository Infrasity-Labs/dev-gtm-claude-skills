# Example run: Cadence Guard

A recorded run of `/reddit-cadence-guard` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are going from one poster to three for Lattice next week. How often can each person post and mention Lattice on Reddit? Give us limits and a tracker so we do not look like spam.

## The result

# Cadence guard: Lattice Reddit team, week of 2026-12-29

Date: 2026-12-29 (Tuesday, IST). Based on sample data for people, accounts and history (all fictional, see input.md). The subreddit rules were opened live on 2026-12-29. Reddit does not publish a posting-frequency limit for ordinary accounts on the pages I opened; every number labelled GUIDELINE below is a conservative starting point set by this plan, not a Reddit limit.

## 1. Rule limits found (with URLs)
| Subreddit | Explicit limit found | Source |
|---|---|---|
| r/devops | No numeric limit on posts per day or week and no numeric promotion ratio. Rule 5: "Self promotion goes in the weekly self promotion thread." Affiliation "must be fully disclosed at the top of a post or comment." Promoting a project you are part of is tolerated, but "if this is your sole purpose in this subreddit we don't want it." Posts should be self-contained and "not link to external blogs." Rule 3: no URL shorteners, referral links or "other disingenuous marketing tactics"; AI usage must be disclosed. Rule 6: link posts need commentary. Rule 7: surveys and polls need moderator approval. A pinned "Weekly Self Promotion Thread" (AutoModerator) is in Community highlights. | https://www.reddit.com/r/devops/ (opened 2026-12-29) |
| r/golang | No numeric limit on posts or promotion ratio in rules 1 to 12. Rule 9 allows "Announcements & articles about open source Go libraries or applications" and dev tools aimed at Go developers; no closed-source or paid software that is not aimed at Go developers. Rule 12 bans GPT or other AI-generated content in posts and comments ("Posts of projects have different rules"). Rule 4 bans "engagement hooks". A "Small Projects" thread is pinned in Community highlights; I did not open it, so its own rules are not verified. | https://www.reddit.com/r/golang/ (opened 2026-12-29) |
| r/PostgreSQL | Only two rules are listed: "Be nice" and "Be helpful". No promotion, frequency, link or domain rule. | https://www.reddit.com/r/PostgreSQL/ (opened 2026-12-29) |
| Sitewide | Spam is "repeated or unsolicited actions" and includes using tools that facilitate spam; people whose contributions are mostly links to their own business should be "thoughtful about the frequency of posting"; moderators decide what counts as spam in their community. Vote manipulation and ban evasion are barred. No number given. | https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam and https://support.reddithelp.com/hc/en-us/articles/360043066412-Disrupting-Communities |

Where a sub has no explicit limit, this plan says so and uses the GUIDELINE.

## 2. Per-person baselines (GUIDELINE, not Reddit limits)
| Person | Account | Max substantive comments per day (all subs) | Max original posts per sub per week | Note |
|---|---|---|---|---|
| Founder | 14 months, about 640 karma | 8 | 1 | Home community r/golang. |
| Backend engineer | 3 months, about 120 karma | 5 | 1 in r/PostgreSQL or r/golang only, 0 in r/devops | Young account: build helpful history first; no product mention for the first 30 days of this program. |
| Platform engineer | 2 years, about 3,100 karma | 8 | 1 | Home community r/PostgreSQL. |

Spread comments over the day. A comment counts only if it adds something (an answer, a fact, a question); one-liners do not count toward the daily quota.

## 3. Promotion budget and disclosure
- At most 1 in 10 contributions per person per subreddit may mention or link Lattice (GUIDELINE). Where the sub's rule is stricter, it wins.
- Disclosure: every Lattice mention begins with the affiliation in the first sentence (for example "Disclosure: I work on Lattice."). For r/devops this is also an explicit rule ("at the top of a post or comment"). If AI helped draft the text, say so, because r/devops rule 3 requires it and r/golang rule 12 may remove it.
- No tracking parameters, shorteners or referral links in any comment.

## 4. Per-subreddit caps
| Subreddit | Lattice mentions (whole team, per week) | Original posts (whole team, per week) | Where the number comes from |
|---|---|---|---|
| r/devops | 0 in discussion threads; at most 1 entry in the Weekly Self Promotion Thread, by one person | 0 promotional; 1 non-promotional discussion post | SUBREDDIT RULE for "promotion only in the weekly thread" (rule 5, https://www.reddit.com/r/devops/); the count of 1 per week is a GUIDELINE. Sample removal history (rule 4, self-promo, fictional sub) supports the strict reading. |
| r/golang | 1, and only in the Small Projects thread or a post that rules 9 and 12 allow; check the thread's rules first | 1 | SUBREDDIT RULE for what content is allowed (rules 9 and 12, https://www.reddit.com/r/golang/); the weekly counts are a GUIDELINE. Small Projects thread rules not verified. |
| r/PostgreSQL | 1 | 1 | GUIDELINE only: no promotion or frequency rule exists on https://www.reddit.com/r/PostgreSQL/ (only "Be nice", "Be helpful"); re-read the sub before each mention. |

The cap is the lower of the rule and the baseline. Do not raise any cap after a removal until the cause has been reviewed (see Removal Log).

## 5. Concentration and burst limits (GUIDELINE)
- No more than 30 percent of one person's activity in a single sub, except their home community (founder in r/golang, platform engineer in r/PostgreSQL).
- No more than 3 comments by one person in the same thread.
- The same link must not be posted in different subreddits within 7 days; also no copy-paste of the same text across subs.
- No bursts: no more than 3 posts or comments in one hour per person (GUIDELINE for posts; keep replies spaced out).
- Activity is never split across accounts to fit under a cap, and nobody posts from another person's account.

## 6. Tripwires (pause the program for the week)
| Trigger | Action |
|---|---|
| 2 removals by the team in 7 days | Stop all Lattice mentions; run Removal Log on each item; Rules Check before restart. |
| Any warning in modmail | Stop that person in that sub; read and log the message; follow Ban Watch; reply only through modmail, politely, once. |
| Comment scores below 1 for 3 days in a row | Stop mentions; review tone and relevance; resume only after a clean Friday review. |
| A moderator asks us to stop | Stop at once, acknowledge once, do not argue. |
| Any suspension or ban | Follow the Ban Recovery skill; no alternate accounts. |

## 7. Weekly tracker (week starting 2026-12-29; fill in daily)
| Person | Sub | Substantive comments (cap 8/5/8 per day) | Original posts (cap 1 per week) | Lattice mentions (cap per sub in section 4) | Links posted | Removals | Notes |
|---|---|---|---|---|---|---|---|
| Founder | r/devops | / | / | / | / | / | |
| Founder | r/golang | / | / | / | / | / | |
| Founder | r/PostgreSQL | / | / | / | / | / | |
| Backend engineer | r/devops | / | / | / | / | / | |
| Backend engineer | r/golang | / | / | / | / | / | |
| Backend engineer | r/PostgreSQL | / | / | / | / | / | |
| Platform engineer | r/devops | / | / | / | / | / | |
| Platform engineer | r/golang | / | / | / | / | / | |
| Platform engineer | r/PostgreSQL | / | / | / | / | / | |
| Team total | all | | | | | | |

Friday review: Friday 2027-01-01. Compare each cell with its cap, compute each person's promotional share (mentions divided by contributions, must be at most 10 percent) and the share of activity per sub (at most 30 percent outside home communities), list removals and tripwires hit, and write the caps for next week. Raise a cap only when the previous week was clean and the sub's rules still allow it.
