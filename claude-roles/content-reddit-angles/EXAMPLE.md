# Example run: Reddit Angles

A recorded run of `/content-reddit-angles` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We published "How to run a zero-downtime Postgres migration" (https://lattice-sample.example/blog/postgres-zero-downtime-migrations, fictional). Which subreddits fit, what do the rules say, and what could we post? I will post myself. Today is 2026-12-29.

## The result

# Reddit angles for "How to run a zero-downtime Postgres migration"

Based on sample data: the post, the product brief and Lattice are FICTIONAL. Subreddit facts are from pages opened on 2026-12-29. Nothing was posted.

## 0. How the rules were read (important)

reddit.com refused every automated read: www.reddit.com returned a bot-protection challenge (https://www.reddit.com/r/PostgreSQL/ and https://www.reddit.com/r/golang/about/rules were blocked), and the JSON rules endpoint returned HTTP 403 and later "Too Many Requests". I did not try to evade the block. Rules and sizes below come from rules-mirror pages I did open. They are SECONDARY sources. Their wording can be out of date. The human poster must read each live rules page on reddit.com before posting. Where a mirror gave no rule, the verdict says so.

Also not done: opening top posts of the last month and 5 recent threads per subreddit (blocked). Threads not opened. The angles below are written for question types, not for specific threads. The human must find a live thread before replying.

## 1. Account status

The brief says there is no Reddit presence. Recommendation: do not post any angle yet. First spend about three weeks as a normal participant with the founder's real, disclosed account: answer other people's questions without links, and put "I work on Lattice (open source migration tool)" in the profile bio. Then start with the reply angles (A, B), not with posts.

## 2. Subreddit table

| Subreddit | Size as shown (source) | Self-promotion rule, quoted (source URL) | Verdict |
|---|---|---|---|
| r/devops | 501K members (https://oneup.today/tools/reddit-self-promotion-checker/devops) | "Self promotion goes in the weekly self promotion thread. Any personal affiliation with a product or tool must be fully disclosed at the top of a post or comment. We won't mind you promoting projects you're part of but if this is your sole purpose in this subreddit we don't want it." (same mirror page, "last checked 2026-07-13"; secondary source) | RESTRICTED: use the weekly thread, or a disclosed reply that answers a real question. No standalone post. |
| r/programming | 6.9M (https://oneup.today/tools/reddit-self-promotion-checker/programming) | "r/programming is not the place to post a project to get feedback, ask for help, or otherwise promote it. Technical write-ups on what makes a project technically challenging, interesting, or educational are allowed and encouraged, but just a link to a GitHub page or a list of features is not." (same page, rule titled No Product Promotion/"I Made This" Project Demo Posts; secondary) | FORBIDDEN for our product post. EXCLUDED. |
| r/webdev | 3.3M (https://oneup.today/tools/reddit-self-promotion-checker/webdev) | "Read and follow reddiquette; no excessive self-promotion. Please refer to the Reddit 9:1 rule when considering posting self promoting materials." (same page; secondary) | RESTRICTED (9:1) but topic is front-end web, a weak fit for database migrations. EXCLUDED on fit. |
| r/ExperiencedDevs | 404K (https://oneup.today/tools/reddit-self-promotion-checker/experienceddevs) | "No Surveys/Advertisements ... If you think this shouldn't apply to you, get approval from moderators first." (same page; secondary; the mirror shows only part of the rule) | RESTRICTED and a poor fit for a tutorial. EXCLUDED. |
| r/golang | 368K (https://oneup.today/tools/reddit-self-promotion-checker/golang) | No promotion rule on the mirror. It shows only the site-wide guideline: "Be constructive. Avoid derailing: stay on topic ... offer - or at least solicit - suggestions as to how things may be improved." A second mirror says "Rules do not clearly say" (https://www.threadotter.com/subreddit-rules/golang). | RESTRICTED by uncertainty: ask the mods by modmail before any showcase post. Discussion angle allowed. |
| r/dataengineering | size not shown on the page I opened (https://www.threadotter.com/subreddit-rules/dataengineering, "last checked July 2026") | Mirror's wording of the rule: "You must clearly disclose any company ties and mark posts with the Brand Affiliate flag; self-promo is limited to once a month." (paraphrase by the mirror, not verbatim from Reddit) | RESTRICTED: disclose, use the Brand Affiliate flag, at most one self-promo a month. |
| r/sql | size not shown (https://www.threadotter.com/subreddit-rules/sql, "last checked October 2026") | Mirror's wording: "Promotion is allowed only with moderator permission (or inside designated threads)." (mirror summary, not verbatim) | RESTRICTED: modmail first. |

Not checked, rules not retrievable: r/PostgreSQL. It is the best topical fit, but https://www.threadotter.com/subreddit-rules/postgresql says "We haven't profiled r/postgresql yet" and reddit.com is blocked. VERDICT: not verified, no draft until a human reads https://www.reddit.com/r/PostgreSQL/about/rules.

## 3. Angle drafts (disclosure first, answer stands without the link)

Facts used in the drafts: a standard CREATE INDEX locks out writes but not reads, and CONCURRENTLY does not take locks that block inserts, updates or deletes; the concurrent build does two table scans, takes significantly longer, and a failed build leaves an INVALID index (all from https://www.postgresql.org/docs/current/sql-createindex.html, opened). Nothing about Lattice is claimed beyond the post: init, plan, apply.

### Angle A - r/devops, reply to an existing question about running schema changes safely (find a live thread first)

> Disclosure: I work on Lattice, an open-source migration tool, so weigh this accordingly.
>
> For adding an index on a busy Postgres table, the main thing is that a plain CREATE INDEX blocks writes until it finishes (reads keep working), while CREATE INDEX CONCURRENTLY does not block inserts, updates or deletes. The trade-off per the Postgres docs: it scans the table twice, takes noticeably longer, and if it fails it leaves an INVALID index you must drop and retry, so check for that after any failed run. I'd rehearse it on a copy first and watch write latency while it runs.
>
> (Optional, only if asked for a walkthrough: we wrote the steps up here: <link>.)

### Angle B - r/devops weekly self-promotion thread (the thread is the allowed place; find the current one)

> Disclosure: I work on Lattice (Apache-2.0, Go, single binary). We published a short tutorial on adding an index to a live Postgres table without blocking writes: plain CREATE INDEX vs CONCURRENTLY, then a three-command init, plan, apply flow. Feedback on what we got wrong is welcome. <link>

### Angle C - r/golang, discussion post (after modmail confirms it is allowed)

> Title: How do you check lock risk before running a migration from a Go service?
>
> Disclosure: I work on Lattice, an open-source Go migration CLI, so I have a stake in the answer. My team's rule of thumb: anything that takes a write-blocking lock gets rewritten (for indexes, CREATE INDEX CONCURRENTLY). What do you do: review by eye, run on a copy, or something automated? I will summarise the answers in a comment. (A write-up of our approach exists; I will link it only if people ask.)

### Angle D - r/dataengineering, discussion post with the Brand Affiliate flag (once per month at most)

> Title: What do you verify before adding an index to a hot Postgres table?
>
> [Brand Affiliate flag] I work on Lattice, an open-source migration tool. Question for people who run Postgres in production: do you always use CONCURRENTLY, and how do you catch the INVALID-index case after a failed build? Our own notes are in a blog post; I can share it in the comments if anyone wants it.

### Angle E - r/sql, modmail (not a post)

> Hi mods, I work on an open-source migration tool called Lattice. We wrote a tutorial on adding indexes to a live Postgres table without blocking writes. Is a link post allowed, or would you prefer I only answer questions in threads? Happy to follow whatever you decide.

## 4. Account rule

- Use only the founder's real account. Profile bio states the affiliation.
- No alt or throwaway accounts, no accounts created to evade a removal or a ban.
- No upvote or comment requests, no coordinated voting by staff, friends or partners. Staff who comment must state affiliation.
- If a post is removed, read the removal reason and message the mods. Do not delete and repost.
- Never use bots or purchased karma.

## 5. Posting cadence

| Week | Action |
|---|---|
| 1-3 | Participate only: answer 3 to 5 questions a week in r/devops, r/golang, r/dataengineering with no link. Read the live rules of every target, including r/PostgreSQL. Send the r/sql and r/golang modmails. |
| 4 | Angle A (reply, only if a live thread asks the question). |
| 5 | Angle C if mods agreed. |
| 6 | Angle D (flair set, once a month). |
| Any week | Angle B only in the current weekly thread. |

One link, one subreddit at a time. Never the same link in several subreddits in the same week.

## 6. Response plan

Reply to criticism with specifics and the exact Postgres docs line. If someone points out an error in the post, fix the post, say so in the thread and thank them. Do not argue about down-votes. If the thread turns hostile to the affiliation, stop replying.

## 7. Do-not-post list

- r/programming (product promotion forbidden per its rule).
- r/webdev, r/ExperiencedDevs (poor fit and restrictive).
- r/PostgreSQL until the live rules are read.
- Any subreddit where the live rules page has not been read by the poster.
- Any thread older than a few weeks, any thread where the question is already answered well.
- Do not post this refresh-needed post at all until its stale claims (Postgres 14 "newest", "fastest tool") are fixed.
