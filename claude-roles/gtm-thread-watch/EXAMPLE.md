# Example run: Thread Watch

A recorded run of `/gtm-thread-watch` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Where do my buyers hang out? Find threads I should reply to this week and set up community listening. I have about 2 hours a week. I have a personal Hacker News account and a GitHub account with some history; no Reddit account history.

## The result

# Thread watch, 2026-12-29 (community/thread-watch-2026-12-29.md)

Product: Lattice (FICTIONAL, from product-brief.md). Founder accounts: HN (some history), GitHub (some history), Reddit/Stack Overflow/Discord (none, so "participate first" there). Budget: 2 h/week.
All thread and community facts below come from pages or public APIs opened on 2026-12-29. Community sizes are not shown on the pages opened, so none are quoted ("not shown").

## 1. Keyword list
**Problem phrases (10):** "zero downtime schema migration", "migration locks table postgres", "alter table lock timeout", "safe database migration CI", "rollback failed migration", "estimate migration duration", "test migration on production copy", "shadow database migration", "autogenerate migrations unsafe", "backfill large table migration".
**Competitor and category (5):** Flyway, Liquibase, Atlas (ariga), Alembic, "schema migration tool".
**Adjacent (5):** online schema change mysql, declarative vs imperative DDL, blue-green database deploys, CI/CD database changes, kubernetes rolling update schema.

## 2. Communities and rules
Status: green = on topic, promotion allowed with disclosure; amber = answer only, no links; red = no promotion, member only. Founder history decides "participate first".

| # | Community | URL | Rules page opened | Rule summary (from that page) | Self-promo / disclosure | Status |
|---|---|---|---|---|---|---|
| 1 | Hacker News | https://news.ycombinator.com | https://news.ycombinator.com/newsguidelines.html | Be kind, no generated text or AI-edited text in comments, do not use HN primarily for promotion (ok to post own work "part of the time"), do not solicit upvotes. | No disclosure rule stated; own work allowed occasionally. Disclose anyway. | Amber (comment only; Show HN is a separate decision for launch) |
| 2 | Stack Overflow | https://stackoverflow.com | https://stackoverflow.com/help/promotion | Promotion is voted down; some answers about your product are ok but not all; links only to support the answer; "you must disclose your affiliation". | Disclosure mandatory | Amber. Founder has no history: participate first |
| 3 | DBA Stack Exchange | https://dba.stackexchange.com | https://dba.stackexchange.com/help/promotion | Same wording as Stack Overflow: affiliation must be disclosed, links must support the answer. | Disclosure mandatory | Amber. No history: participate first |
| 4 | dev.to | https://dev.to | https://dev.to/code-of-conduct | Harassment-free standards, cite sources, follow AI guidelines and disclose AI assistance. Page has no self-promotion clause. | Not stated: treat disclosure as required | Amber |
| 5 | Lobsters | https://lobste.rs | https://lobste.rs/about | Self-promo should be under a quarter of one's stories and comments in the last year; new users (first 70 days) may not submit self-promo; invitation only. | Rule of thumb on ratio; hats exist for employees | Red for the founder (no account; invite needed). Read only |
| 6 | GitHub Discussions (GitHub Community CoC) | not opened (only the CoC page was) | https://docs.github.com/en/site-policy/github-terms/github-community-code-of-conduct | "don't post unsolicited links to your own projects or sites on other user's threads"; links need a full explanation; no cross-posting. | Unsolicited own-project links disallowed | Red for pitching; helpful answers only |
| 7 | PostgreSQL community (lists, forums) | https://www.postgresql.org/community/ | https://www.postgresql.org/about/policies/coc/ | Professional, courteous conduct; focus on code, technology and community projects. Page excerpt opened did not contain a promotion rule. | Not stated | Red until per-list rules are read |
| 8 | Python Discord | https://www.pythondiscord.com | https://www.pythondiscord.com/pages/rules/ | "Do not post unapproved advertising"; no AI copy-paste answers; keep to channel topic. | Needs staff approval | Red (no ads without approval) |
| 9 | Django Forum | https://forum.djangoproject.com | https://forum.djangoproject.com/guidelines | Subject to Django CoC; post once, right category; no stolen IP. No promotion clause on the page. | Not stated | Amber |
| 10 | Go community (CoC for Go spaces) | https://go.dev/conduct | https://go.dev/conduct | Be friendly, constructive; avoid derailing; no harassment. No promotion clause. | Not stated | Amber (Atlas is written in Go, assumption, not verified on a page) |
| 11 | Reddit r/PostgreSQL | https://www.reddit.com/r/PostgreSQL/ | **Not opened** (bot challenge blocked https://www.reddit.com/r/PostgreSQL/ in this run) | A third-party summary (not verified) says no clear self-promo rule. Not relied on. | Not verified | Red until the founder opens the rules page by hand. No Reddit history: participate first |

Sizes and activity: not shown on any page opened; not quoted. Activity from the thread dates below: HN and Stack Overflow had only a handful of on-topic posts in the last 30 days (see section 3).

## 3. Live threads (created 2026-11-29 or later)
Fit score 0-2 each: R = relevance, A = answerable without a pitch, F = freshness (2 = under 14 days, 1 = 14-30). Total /6.

| # | Platform | URL | Date | Question / topic | Answered? | Poster level | R | A | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Stack Overflow | https://stackoverflow.com/questions/80019754 | 2026-12-01 | DDL scripts, imperative vs declarative (tagged snowflake) | Yes (1 accepted answer; asker rep 184091) | Expert | 2 | 0 | 1 | 3 |
| 2 | Liquibase GitHub | https://github.com/liquibase/liquibase/issues/8268 | 2026-12-15 | Can't create BIT(1) column in MySQL anymore | 2 comments, open | User | 1 | 1 | 1 | 3 |
| 3 | HN | https://news.ycombinator.com/item?id=50805885 | 2026-12-08 | Zero-Downtime PostgreSQL Migration Between Locations (link to 3hcloud.com) | 0 comments, 1 point | Vendor post | 1 | 1 | 1 | 3 |
| 4 | HN | https://news.ycombinator.com/item?id=50836493 | 2026-12-10 | Show HN: Migr8, Flyway-inspired migrations in Python | 0 comments | Maker | 1 | 1 | 1 | 3 |
| 5 | Flyway GitHub | https://github.com/flyway/flyway/issues/4329 | 2026-12-28 | `validate -outputType=json` exits 0 when validation fails | Open, 0 comments | User | 1 | 0 | 2 | 3 |
| 6 | Flyway GitHub | https://github.com/flyway/flyway/issues/4325 | 2026-12-23 | S3 wagon pulls Log4j 1.2.17 | Open, 2 comments | User | 0 | 0 | 2 | 2 |
| 7 | Alembic GitHub | https://github.com/sqlalchemy/alembic/issues/1905 | 2026-12-17 | Autogenerate drops PG Identity column with DROP DEFAULT | Closed | User | 1 | 0 | 1 | 2 |
| 8 | Alembic GitHub | https://github.com/sqlalchemy/alembic/issues/1907 | 2026-12-18 | autogenerate bulk reflection cache keyed without schema | Closed | User | 1 | 0 | 1 | 2 |
| 9 | Liquibase GitHub | https://github.com/liquibase/liquibase/issues/8266 | 2026-12-14 | BigQuery catalog name ignored in tracking table | Open, 0 comments | User | 0 | 0 | 1 | 1 |
| 10 | HN | https://news.ycombinator.com/item?id=51035585 | 2026-12-24 | Show HN: Pgdorm, ORM that closes the SQL testing gap | 0 comments | Maker | 1 | 1 | 2 | 4 |
| 11 | HN | https://news.ycombinator.com/item?id=51059355 | 2026-12-26 | Show HN: Asyncopation, Django ORM on async drivers | 0 comments | Maker | 0 | 1 | 2 | 3 |
| 12 | HN | https://news.ycombinator.com/item?id=50706840 | 2026-11-30 | Migrating 77 managed Postgres databases to FoundationDB | 0 comments | Vendor post | 0 | 1 | 1 | 2 |

Dates, comment counts and states came from the HN Algolia API (https://hn.algolia.com/api/v1/search_by_date), the Stack Exchange API (https://api.stackexchange.com/2.3/search/advanced) and the GitHub search API (https://api.github.com/search/issues); thread bodies read for #1 (Stack Exchange API) and #5 (GitHub API); #3's HN page opened directly. For threads 6-9, 11, 12 only title, date and counts were read, not the full thread.

**Honest finding:** only 12 loosely matching threads existed in the window and none is a plain "how do I migrate safely" question. Most are bug reports on competitor tools or Show HN launches. Older true questions exist (not live, skipped): https://stackoverflow.com/questions/79980863 (Laravel/MySQL zero-downtime, 2026-07-15, 1 answer) and https://stackoverflow.com/questions/79928834 (auto-generating Alembic migrations in CI, 2026-04-20, 3 answers, not accepted). Both are over 30 days old; reply only with a reason (still unaccepted and still ranking), and never as a pitch.

## 4. This week's picks (max 10, 2 h budget)
1. #1 SO 80019754 (3/6): answer only if a real contribution exists. Honest best answer is NOT Lattice: the question is about Snowflake, and the asker already names Snowflake `CREATE OR ALTER`, schemachange, Flyway and Liquibase. Lattice does not support Snowflake (brief: PostgreSQL, MySQL, SQLite beta). Skip the pitch. 
2. #10 HN Pgdorm (4/6): comment on testing migrations with real feedback; HN is amber, no pitch.
3. #4 HN Migr8 and #2 Liquibase 8268: Flyway and Liquibase are the better answers to their own bugs. Do not post Lattice into competitor issue trackers; GitHub's community CoC forbids unsolicited links to your own projects on other threads.
4. #3 HN zero-downtime Postgres between locations: a data-center move, not schema migration; read only.
Threads 5-9, 11, 12: no reply (bug reports for maintainers of other tools, closed, or off-topic).

**Product is not the best answer:** #1 (Snowflake: native `CREATE OR ALTER` or schemachange), #2 and #5 (Liquibase/Flyway maintainers must fix their bugs), #7 and #8 (Alembic maintainers, closed), #9 (BigQuery: not a Lattice target). Lattice is a fit only for lock-risk and shadow-run questions on PostgreSQL/MySQL, and none of the 12 live threads asks that.

## 5. Weekly plan (2 h)
- Daily 15 minutes (5 days = 75 min): run the saved queries below; reply only to threads scoring 4+/6 or that are a clear on-topic question.
- Weekly review 30 minutes: rate replies, update rule notes, drop dead communities.
- Remaining 15 minutes: participate-first work on Stack Overflow/DBA SE (answer 3 unrelated-to-Lattice questions per week to build history).
- **Disclosure and rules:** every mention of Lattice says "I work on Lattice" in the first line where it appears; none on red or amber sites unless the rules page allows; one account per person (the founder's own); no cross-posting the same reply; no links in amber answers.
- **Metrics:** useful answers given, conversations started, signups with a source (UTM only where links are allowed), rule violations (must be 0).

## 6. Alert setup (free, no logins needed, verified this run)
- HN: Algolia API returns JSON for any query sorted by date: `https://hn.algolia.com/api/v1/search_by_date?query=<keyword>&tags=story` (opened). Poll with a script or bookmark each keyword.
- Stack Overflow / DBA SE: Stack Exchange API `search/advanced` with `fromdate` (opened); no key needed for light use.
- GitHub issues: search API `https://api.github.com/search/issues?q=repo:flyway/flyway+created:>DATE` (opened, rate-limited unauthenticated).
- Lobsters: per-tag RSS feeds are documented on https://lobste.rs/about (opened).
- **Cannot monitor without logins or scraping:** Reddit (blocked here and the rules page was not opened), Discord and Slack servers, private groups. Not verified: Reddit/GitHub native notifications and third-party alert services (no page opened).
