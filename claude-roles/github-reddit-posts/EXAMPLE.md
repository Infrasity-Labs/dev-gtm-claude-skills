# Example run: Reddit Posts

A recorded run of `/github-reddit-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are a 3-person team behind Lattice, an open source Go CLI for safe database migrations. We have no Reddit presence. Which subreddits fit, what do their rules say, and draft what we could post. I am the maintainer.

## The result

# Reddit plan for Lattice (2026-12-29)

Nothing was posted. u/ana_m_placeholder is a PLACEHOLDER; Lattice and its repo are FICTIONAL (sample data). No live reddit.com page could be opened: reddit.com, old.reddit.com and the .json endpoints answered 403 or a JavaScript challenge to scripted fetches, and the web search tool returned only third party summaries. Rules below were read from Internet Archive snapshots of each subreddit's own sidebar or rules.json. Each row gives the snapshot date; a snapshot can be out of date, so the human must re-read the live rules page before posting.

Platform rules (opened live): https://redditinc.com/policies/reddit-rules - Rule 2: "Abide by community rules ... do not spam or engage in disruptive behaviors (including content manipulation)"; Rule 5: "Be authentic ... do not intentionally mislead others".

## Subreddit table
| Subreddit | Rule source and date | Rules that matter | Members seen | Status |
|---|---|---|---|---|
| r/golang | Sidebar, snapshot 2026-05-24: https://web.archive.org/web/20260524223258/https://old.reddit.com/r/golang/ | Rule 9: posts must relate to Go; includes "Announcements & articles about open source Go libraries or applications"; closed-source/paid software not aimed at Go developers is not wanted. Rule 12: "No GPT-generated or GPT-quality content" in posts, post targets or comments. A weekly "Small Projects" post by AutoModerator exists on the front page. | 360,438 readers (snapshot) | ALLOWED with conditions: OSS tool written in Go fits rule 9; the human writes the text by hand (rule 12); lead with the OSS CLI, not Lattice Cloud; use the Small Projects thread unless the wiki says otherwise (wiki not read). |
| r/dataengineering | Sidebar, snapshot 2026-11-15: https://web.archive.org/web/20261115005513/https://old.reddit.com/r/dataengineering/ | "Limit self-promotion posts/comments to once a month"; the limit applies to all accounts of one organisation; if you have a monetary interest you "must clearly state your relationship" and use the Brand Affiliate flag; no technical bug questions. | 486,275 readers (snapshot) | ALLOWED with conditions: databases are in the sidebar's topic list; Brand Affiliate flag; at most one promotional item a month. Topic fit for a schema-migration tool is plausible but not certain. |
| r/opensource | Sidebar, snapshot 2026-08-02: https://web.archive.org/web/20260802122308/https://old.reddit.com/r/opensource/ | "No Spam / Excessive self-promotion"; "Reddit recommends that <10% of your posts promote your content"; "Promotional" flair is for sharing a project, "yours or otherwise"; no drive-by posting from accounts with no intention to engage. | not shown | ALLOWED with Promotional flair; only after real participation. |
| r/PostgreSQL | Sidebar, snapshot 2026-07-04: https://web.archive.org/web/20260704075645/https://old.reddit.com/r/PostgreSQL/ ; rules.json 2018 snapshot had no rules | No rules text found in the sidebar; links list only. Wiki not readable. | not shown | NEEDS MOD APPROVAL (because rules are not verified): send the modmail below. Do not post until the mods answer. |
| r/devops | Sidebar, snapshot 2025-10-30: https://web.archive.org/web/20251030060406/https://old.reddit.com/r/devops/ | "No vendor spam. Buy an ad from reddit instead."; articles need a 3-5 sentence submission statement; no editorialised titles. | not shown | NOT SUITABLE for now: Lattice has a paid Cloud product, so a post risks the vendor spam rule, and the snapshot is 14 months old. Revisit after months of participation or by modmail. |
| r/programming | rules.json snapshot 2026-02-12: https://web.archive.org/web/20260212202602/https://www.reddit.com/r/programming/about/rules.json | Rule: ""I made this", project and product demos" - "r/programming is not a place to post your project, get feedback, ask for help, or promote your startup. Technical writeups ... are allowed ... but just a link to a github page ... is not." | not shown | EXCLUDED: bans project promotion. Only a deep technical blog post could ever fit, not a repo post. |

Not usable for a decision: r/webdev (only a 2018 rules snapshot, which limited project sharing to a weekly thread, so rules not verified), r/selfhosted and r/SideProject (rules not read). Not verified, no drafts.

## Modmail draft: r/PostgreSQL (human sends from their own account)
Subject: Permission question: sharing an open source Postgres migration tool
> Hi mods. I am a maintainer of Lattice, an Apache-2.0 command line tool that plans Postgres and MySQL migrations and rehearses them on a shadow copy. I could not find a rule on project posts in the sidebar. Would a post describing what we learned about lock risk during migrations, with the repo linked at the end, be welcome? I would disclose that I work on the tool. If not, I am happy to just answer questions in threads. Thanks.

## Post drafts (SCAFFOLDS: r/golang bans GPT-generated content, so the maintainer rewrites each in their own words; titles and bodies differ per subreddit)
All facts below are SAMPLE data; confirm each before posting.

### r/golang (flair per their rules; Small Projects thread unless wiki allows a standalone post)
Title: `Lattice: a Go CLI that rehearses Postgres/MySQL migrations on a copy before applying them`
Body scaffold: "I am a maintainer of Lattice (Apache-2.0), so this is my own project. We hit a case where planning a migration on a table over 50M rows hung (fixed in the 1.0 release candidate). In Go we [fill in: what you did, for example how the plan step avoids loading the table]. Repo: [link]. Limits: SQLite is beta and lock-risk numbers are estimates. What Go patterns would you use for [real question]?"

### r/dataengineering (Brand Affiliate flag; counts as this month's one promotion)
Title: `How do you estimate lock risk before running a schema migration on a large Postgres table?`
Body scaffold: "Disclosure: I maintain Lattice, an open source migration CLI, and I have a stake in the topic. Our approach is to run the migration on a copy and report lock risk and duration; I want to hear how others do it and where this breaks. [Describe approach, link the repo once, last line.]"

### r/opensource (Promotional flair)
Title: `Lattice 1.0 release candidate: Apache-2.0 migration runner, looking for design feedback`
Body scaffold: "I am a maintainer. [Two sentences on what changed in the release candidate: shadow run, config key rename, run renamed to apply.] The breaking changes are listed in the release notes [link]. Feedback wanted on the upgrade path."

## Participation plan (one real account; PLACEHOLDER shown)
Account: u/ana_m_placeholder, assumed brand new. No other accounts, no team accounts, no vote requests.
- Week 1: join r/golang, r/PostgreSQL, r/dataengineering. Read each rules page in a browser and the r/golang wiki. Comment only where you can help; no links to Lattice.
- Week 2: continue answering migration and Postgres questions with real detail; include the line "I work on a migration tool" whenever the tool is relevant, but link nothing yet.
- Week 3: send the r/PostgreSQL modmail. Check each sub's minimum account age or karma in the live rules (none was stated in the sidebars read; not verified).
- Week 4: if the account has a history and the rules allow, post at most one item (r/golang Small Projects or r/dataengineering with the flag), then stay in the thread. Do not post in all subs the same week with the same text.

## Reply plan
Reply to every comment within hours for the first day, in the poster's own words; thank critics, concede true gaps, open an issue for each good point and link it; answer "why not Flyway/Atlas" factually; never reply from a second account; never ask for upvotes. Remove or edit the post if a mod points to a rule.

## Honest limits of this run
- Live subreddit pages were not opened; archive snapshots used (dates above). Rules may have changed.
- Recent post formats: the r/golang snapshot front page (2026-05-24) showed showcase-style posts such as a profiling guide (about 137 points), an error-handling article (about 147) and a terminal screensaver project (about 52) (scores as captured, titles taken from URL slugs). The r/opensource snapshot (2026-08-02) showed "Promotional" flagged posts scoring 0 to 33. Five popular promotional posts per subreddit could not be studied; format advice beyond this is not verified.
- Third party summaries (e.g. threadotter.com for r/golang) said golang's rules were unclear; the sidebar snapshot contradicts that, so the sidebar was used.

## Sources
https://redditinc.com/policies/reddit-rules ; the six archive.org URLs in the table ; https://www.threadotter.com/subreddit-rules/golang (secondary, superseded)
