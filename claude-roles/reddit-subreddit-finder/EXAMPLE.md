# Example run: Subreddit Finder

A recorded run of `/reddit-subreddit-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are a 3 person seed team and want to start Reddit work for Lattice, our database migration CLI. We have no list of communities. Which subreddits should we be in? Rank them, and tell us what to do first in each. Nobody has joined anything yet.

## The result

# Subreddit finder for Lattice (2026-12-29)

Based on sample data for the product (Lattice is FICTIONAL); all subreddit facts below were read from public Reddit pages opened logged out on 2026-12-29.

## Assumptions
- Buyer: backend engineer or platform lead who types problems like "add column lock postgres" or "rollback failed migration" into a search box (derived from `product-brief.md`, no seed terms were supplied).
- Reddit's new pages show "weekly visitors" and "weekly contributions", not subscriber counts. Column "Weekly visitors" is that number. Subscriber counts: not verified for every sub.
- "Mod health" is scored only from the visible rules, mod apps and the last 10 threads. Whether mods answer or remove was not observable from logged-out pages: not verified.
- Fit scores are judgments (1 to 5), a prioritisation aid, not measurements.

## Seed queries (13), all opened as `https://www.reddit.com/search/?q=<query>&t=month` or `&t=year`
postgres add column lock; migration lock timeout postgres; zero downtime schema migration; rollback failed migration; alter table lock production; migration took down production database; flyway alternative; liquibase vs flyway; atlas vs liquibase; alembic alternative; best database migration tool; schema migration tool golang; subreddit:Backend schema migration.
Web search with `site:reddit.com` was attempted and the search tool refused the domain (not verified through that route). Competitor-name queries were noisy (Flyway returned flight apps, Atlas returned games and cars); subreddit-scoped queries worked far better.

## Candidates (20 evaluated, all pages opened)
Score columns: Fit = buyer fit, Q = question frequency, Promo = promotion tolerance from the visible rules (5 = welcoming, 1 = banned), Mod = moderation health. Total /20.

| Subreddit | URL | Weekly visitors / contributions | Last 10 threads on topic? | Fit | Q | Promo | Mod | Tier | Why |
|---|---|---|---|---|---|---|---|---|---|
| r/PostgreSQL | https://www.reddit.com/r/PostgreSQL/ | 20,041 / 276 | Mostly yes (locks, queries, tools); a few off-topic | 5 | 4 | 3 | 4 | 1 | Threads such as "Working around Postgres locks to rebuild 20,000 tables" and "How do you review Postgres schema changes as a team before they run?" (found via search) are the exact problem. Rules visible: "Be nice", "Be helpful"; no promo rule shown, so tolerance unknown. |
| r/devops | https://www.reddit.com/r/devops/ | 145,907 / 907 | Mixed: culture and AI chat; migration threads exist ("We took production down for 20 minutes because of a DB migration", "Database Migrations via CI/CD") | 4 | 3 | 3 | 5 | 1 | Platform leads and CI integration questions. Rule 5: self promotion goes in the weekly thread, affiliation must be disclosed at the top. Rule 3 bans referral links. Mod apps listed (Bot Bouncer, Scan Slop) suggest active moderation. |
| r/Backend | https://www.reddit.com/r/Backend/ | 21,623 / 328 | Yes, about half are migration or data-model questions | 5 | 5 | 3 | 3 | 1 | Search returned 10+ migration threads here: "Database migrations without downtime", "How to handle DDL rollbacks when a migration fails midway?", "DB Migrations - when to stop". Highest question density of any sub checked. No promo rule seen in the visible text. |
| r/golang | https://www.reddit.com/r/golang/ | 56,578 / 680 | Yes (Go topics); migration threads appear ("Directory-based migrations?", "Best practices for managing migration scripts with Goose") | 4 | 3 | 3 | 4 | 1 | Lattice is a Go single binary. Rule 9 allows open-source Go tools and bans closed-source or paid software not aimed at Go developers, so only the OSS core fits; Lattice Cloud is paid and must not be pushed. |
| r/dataengineering | https://www.reddit.com/r/dataengineering/ | 80,823 / 506 | Yes, but warehouse and pipeline focus | 3 | 3 | 2 | 4 | 2 | Rule 4: "Limit self-promotion posts/comments to once a month", rule 5: "No shill/opaque marketing". Schema changes in CDC pipelines appear but buyer is not mainly backend. |
| r/mysql | https://www.reddit.com/r/mysql/ | 3,487 / 44 | Yes; recent threads include "A deploy failed a migration 3 times" | 4 | 2 | 1 | 3 | 2 | Rule 2 is "No Self Promotion". Small. Participate as helper only; treat as watch list. |
| r/platformengineering | https://www.reddit.com/r/platformengineering/ | 2,537 / 83 | Partly (only 3 posts rendered) | 4 | 1 | 3 | 3 | 2 | Exact buyer title but tiny volume; rules "No Spam", "Submissions must include discussion information". |
| r/Database | https://www.reddit.com/r/Database/ | 16,321 / 247 | Half: many beginner and job threads | 3 | 2 | 2 | 3 | 2 | Rules include "No Excessive Self Promotion" and "No blatant advertising". Rule text bodies were not shown (titles only). |
| r/SQL | https://www.reddit.com/r/SQL/ | 37,173 / 334 | Mostly learners and query help | 2 | 2 | 3 | 3 | 2 | Few rules visible. Audience is analysts and learners more than migration owners. |
| r/kubernetes | https://www.reddit.com/r/kubernetes/ | 40,608 / 289 | Infra news, not schema changes | 2 | 1 | 2 | 4 | 2 | Rule 6: "New tool" posts must be in the weekly thread. Adjacent buyer, wrong topic. |
| r/softwarearchitecture | https://www.reddit.com/r/softwarearchitecture/ | 38,866 / 354 | Partly | 2 | 2 | 1 | 4 | 3 | Rule 2: "No promotion of personal/business services". General topic. |
| r/ExperiencedDevs | https://www.reddit.com/r/ExperiencedDevs/ | 124,197 / 1,619 | Career and process, not tooling | 3 | 2 | 1 | 5 | 3 | Rule 1 requires 7+ years of experience to take part and rule 8 reads "No Surveys/Advertisements". Wrong format for tool help. |
| r/programming | https://www.reddit.com/r/programming/ | 180,479 / 1,319 | General | 2 | 1 | 1 | 4 | 3 | Rule 5: "No Product Promotion/'I Made This' Project Demo Posts". Large, general, worst fit. |
| r/sysadmin | https://www.reddit.com/r/sysadmin/ | 708,519 / 9,319 | IT administration, mostly Windows and security | 1 | 1 | 1 | 4 | 3 | Wrong audience; rule 3 "Advertising". |
| r/selfhosted | https://www.reddit.com/r/selfhosted/ | 434,688 / 7,216 | Home-lab apps | 1 | 1 | 1 | 4 | 3 | Wrong audience; rule 2 spam and self-promotion, "New Projects" only in a megathread. |
| r/SQLServer | https://www.reddit.com/r/SQLServer/ | 14,108 / 239 | Yes, for SQL Server | 1 | 2 | 3 | 3 | 3 | Lattice supports PostgreSQL and MySQL only. |
| r/aws | https://www.reddit.com/r/aws/ | 73,640 / 614 | Account and service questions | 1 | 1 | 3 | 3 | 3 | Wrong audience for a database-agnostic CLI. |
| r/django | https://www.reddit.com/r/django/ | 10,262 / 197 | Yes, framework | 1 | 2 | 3 | 3 | 3 | Django ships its own migrations; buyers there have no gap to fill. |
| r/rails | https://www.reddit.com/r/rails/ | 10,964 / 190 | Yes, framework | 1 | 1 | 3 | 3 | 3 | Same reason as Django (framework migrations). |
| r/node | https://www.reddit.com/r/node/ | 26,842 / 286 | Yes, runtime | 1 | 1 | 3 | 3 | 3 | No migration density in the last 10 threads. |

URLs for the same pages with the pattern https://www.reddit.com/r/<name>/ were opened for every row. Page dates: opened 2026-12-29.

## Tier 1 (participate): r/PostgreSQL, r/Backend, r/devops, r/golang
Only 4 of 20 reached Tier 1 on evidence. The list was not padded to reach a larger number; r/dataengineering is the next candidate if the team has capacity, but its once-a-month promotion limit keeps it in Tier 2.

## Tier 3 rejects with reasons
r/softwarearchitecture (no business promotion), r/ExperiencedDevs (7+ year gate, no ads), r/programming (no product promotion), r/sysadmin (wrong audience), r/selfhosted (wrong audience), r/SQLServer (unsupported database), r/aws (wrong audience), r/django and r/rails (framework migrations built in), r/node (no migration density).

## First safe action per Tier 1 community (no product link)
- r/PostgreSQL: read the top-of-year posts, then answer unanswered lock or migration questions with plain Postgres facts for two weeks, no links.
- r/Backend: answer open migration questions (rollback, zero downtime) from first-hand experience for two weeks, no links.
- r/devops: read the weekly self-promotion thread rules and answer CI and migration questions with disclosure of affiliation in the profile; no links for two weeks.
- r/golang: read the "Small Projects" thread and rules; answer Go database questions for two weeks, no links to Lattice Cloud.

## Next skills to run
1. Rules Digest for the four Tier 1 subs. 2. Audience Notes for r/PostgreSQL. 3. Keyword Alerts using the query results above.

## Sources (all opened 2026-12-29)
https://www.reddit.com/r/PostgreSQL/ , /r/devops/ , /r/Backend/ , /r/golang/ , /r/dataengineering/ , /r/mysql/ , /r/platformengineering/ , /r/Database/ , /r/SQL/ , /r/kubernetes/ , /r/softwarearchitecture/ , /r/ExperiencedDevs/ , /r/programming/ , /r/sysadmin/ , /r/selfhosted/ , /r/SQLServer/ , /r/aws/ , /r/django/ , /r/rails/ , /r/node/ (all under https://www.reddit.com), plus the search pages https://www.reddit.com/search/?q=flyway%20alternative&t=year and the 13 seed query URLs above.
