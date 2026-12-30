# Example run: Dedicated Video

A recorded run of `/creators-dedicated-video` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> @pipelinepete looks like our best fit. Plan a full dedicated sponsored video about Lattice for the 1.0 launch. Budget 2,400 USD. Goal: trials of the new shadow run feature. Tell me the concept, structure with timestamps, the demo, the search target, schedule and how we measure it.

## The result

# Dedicated video plan: Hussein Nasser channel (stand-in for fictional @pipelinepete), 2026-12-29

Stand-in notice: Hussein Nasser's real YouTube channel is used only as a stand-in for the fictional @pipelinepete. It was read, not contacted, not sponsored. Lattice is a FICTIONAL product (sample data). The demo below is "not run".

## 1. What the creator's real videos show (sources opened)
Median long-form views: the RSS feed (https://www.youtube.com/feeds/videos.xml?channel_id=UC_ML5xP23TOWKUcc-oAE_Eg) lists the latest 15 uploads; 8 are long-form (the other 7 are shorts). Long-form views: 259,112; 84,075; 82,209; 50,109; 46,215; 39,588; 16,936; 13,624. Median = 48,162. Not all are tutorials (some are opinion pieces).

Three Postgres or systems tutorial videos opened:
| Video | URL | Length | Views (feed) | Structure and sponsor handling |
|---|---|---|---|---|
| "you won't forget how postgres works after this" (2026-08-13) | https://www.youtube.com/watch?v=q9jixKv4h2I | 26:56 | 259,112 (5.4x median) | Whiteboard lesson, "Part 1" of Postgres architecture basics; no chapter list in the description; description links his own courses, book, Substack, membership; no third-party sponsor |
| "Postgres is half as fast in Linux 7.0, and we always knew why" (2026-06-17) | https://www.youtube.com/watch?v=gO4J5Bkd1Oc | 33:11 | 46,215 | Chapters 0:00 Intro, 2:30 The Discovery, 6:30 Spinlocks, 9:25 Preemption, 13:00 Root Cause, 17:00 How Postgres Processes exacerbated the problem, 22:30 Is the fix easy?, 25:50 Summary; described as a "backend engineering show" episode; own-product links only |
| "LLMs are worthless without this (Linux devmem)" (2026-09-03) | https://www.youtube.com/watch?v=en6Vx7En9HU | 14:21 | 50,109 | No chapters; one-paragraph description linking kernel docs; own-product links only |

Pattern: explanation first, deep "how it works" content, no third-party sponsor seen in these three descriptions, so a sponsor read would be new for this audience (inference; only three videos checked). Comments: not observed (comment threads did not load in my tools), so audience reaction to sponsors is unknown. The best performer is an explainer, not a tool demo.

## 2. Three concepts compared (pick one)
| # | Concept | Viewer problem | Fit with creator's past videos | Demo risk |
|---|---|---|---|---|
| 1 | "Change a live Postgres table without locking writes: rehearse the migration first" | An ALTER TABLE that waits behind a long query stalls every write | High: lock and process internals match the 259K whiteboard video and the lock/spinlock episode | Medium: needs seeded data and a held lock, testable in advance |
| 2 | "Why a one millisecond ALTER TABLE can take your site down (lock queue explained)" | Same problem, pure explanation | Very high, but the product is incidental | Low |
| 3 | "Lattice 1.0 tour: everything new" | None of the viewer's own | Low: it is a feature tour | Low |

Pick: concept 1. Reason: it keeps the creator's explainer style (the lock queue is explained on the whiteboard in the problem story, borrowing concept 2), and it gives the product a real job as the method for the shadow run, which serves the goal of trials of the new feature. Concept 2 is the fallback if the demo cannot be made reliable; concept 3 is rejected under "do not plan a feature tour".

## 3. Structure with timestamps (target about 18:00, inside the creator's observed 14:21 to 33:11 range)
- 0:00 Hook: a dashboard goes flat after a "harmless" column rename on a live table.
- 0:30 Disclosure: spoken "this video is sponsored by Lattice, I was paid, I chose the topic"; on-screen sponsor label; paid-promotion setting on; repeated in the description and pinned comment. (Inside the first minute.)
- 0:50 Problem story: lock queue on the whiteboard, why the wait blocks every write behind it (explained in the creator's own style).
- 4:30 The manual way: expand, backfill, contract, with lock_timeout (the standard method, as covered in https://www.devopsness.com/blog/zero-downtime-postgres-migrations-expand-contract), and why it takes several deploys.
- 6:30 Setup: the seeded database and the held long query.
- 8:00 Demo: plan, shadow run report with lock risk and estimated duration, change the migration, apply, forced check failure triggers rollback.
- 13:00 Honest trade-offs: when not to use a tool (small tables, no copy of data available), shadow copy cost, SQLite support is beta, Postgres and MySQL only.
- 15:30 Result: same rename, no stall; compare with the opening.
- 17:00 CTA: try the shadow run on a staging copy; link in description; promo code or UTM link.

## 4. Demo spec (not run; the Lattice CLI is fictional)
- Start state: PostgreSQL with an `orders` table seeded with 5 million synthetic rows (no customer data), a script writing about 200 inserts per second, and a long report query holding a lock on `orders`. Everything scripted in a repo so the team can reset it.
- Commands (names to be confirmed with the real CLI): init, plan the rename migration, run the shadow run, edit the migration to the safe form, apply; then a second migration with a failing check to show rollback.
- Visible result: the shadow run report names the lock risk and gives an estimated duration before production is touched; after apply the insert script shows zero errors; the failing check shows the automatic rollback and the schema unchanged.
- Test: the Lattice team runs the whole demo twice from a clean reset at least 3 days before filming; the creator gets the repo. Status in this sample run: "not run".

## 5. Search target
Query: "postgres zero downtime schema migration". Title: "Zero Downtime Postgres Schema Migrations: Rehearse It First". Description first line repeats the query and names the technique (expand-contract plus shadow copy).
Evidence: I searched and opened results pages on Bing for two phrasings (https://www.bing.com/search?q=postgres+zero+downtime+schema+migration+tutorial and https://www.bing.com/search?q=postgres+schema+migration+without+downtime); both returned only generic Postgres pages (postgresql.org downloads, W3Schools, Wikipedia, GeeksforGeeks, Neon's Postgres tutorial), so Bing was not useful. YouTube's results page did not render. The web search tool then returned ranking pages for the query; I opened two: https://www.devopsness.com/blog/zero-downtime-postgres-migrations-expand-contract (expand-contract in four deploys, NOT VALID constraints, CREATE INDEX CONCURRENTLY, lock_timeout) and https://neon.com/guides/pgroll (pgroll, which automates expand/contract; I read the first 300 of 553 lines). Other pages the tool listed (keplaris.com, alexcloudstar.com, dev.to) were not opened. No page-one results page was opened that I can vouch for, so the ranking is "top pages from the search tool", not an observed SERP.
Gap: in the pages opened I found explanation of the method and a tool that runs the expand/contract steps, but no walkthrough that rehearses a migration on a copy to report lock risk and duration before the real run (not found in the portion read; not verified for the rest). That is the gap the video fills.

## 6. Schedule (today 2026-12-29; launch about Tue 2027-02-09)
The creator's uploads in the feed are mostly Thursdays (4 of the last 5 long-form uploads were Thursdays; Fridays, Wednesdays also appear). Slow weeks cannot be verified from the feed (gaps of 5 to 6 weeks appear between some uploads), so confirm with the creator.
| Date | Checkpoint |
|---|---|
| Fri 2027-01-08 | Script outline from the creator due |
| Tue 2027-01-12 | Our review of the script (facts, disclosure, claims); team demo dry run done by Wed 2027-01-13 |
| Thu 2027-01-21 | Rough cut shared |
| Mon 2027-01-25 | Final cut due; Tue 2027-01-26 sign-off on disclosure and links only |
| Thu 2027-01-28 | Publish (12 days before launch; the 7-day minimum means the latest acceptable slip date is Tue 2027-02-02) |

Competing events near the window: CERN PGDay is on 2027-02-12 (listed in https://postgresweekly.com/issues/676), after the release; no other event found in the window (not exhaustively checked). The creator keeps editorial control of the script and chapters.

## 7. Success measures (against the creator's median)
- Baseline: stand-in median 48,162 long-form views (fictional @pipelinepete median 9,500, whose sample dedicated video reached 13,500 at 30 days).
- 30-day views: at or above 1.0x median is par, above 1.5x is a win, below 0.6x triggers review. Click rate: sample precedent is 410 clicks on 13,500 views, 3.0 percent; ask for the creator's real end-screen and description click rates.
- Signups by UTM and code, activation (first successful shadow run), and paid teams; sample precedent was 44 signups, 9 activated, 1 paid on 2,400 USD.
- Reviews: day 14 = Thu 2027-02-11 (check views curve, comment themes, fix the pinned comment); day 45 = Sun 2027-03-14, so review on Mon 2027-03-15 (tutorials keep growing, search impressions).
- Report to the creator the same numbers we use; ask for analytics screenshots (impressions, CTR, average view duration).
