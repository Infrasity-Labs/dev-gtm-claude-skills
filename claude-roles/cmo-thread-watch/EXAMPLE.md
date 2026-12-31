# Example run: Thread Watch

A recorded run of `/cmo-thread-watch` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice (fictional open-source migration tool, see product-brief.md). We have no Reddit presence. Find threads where developers ask about safe database migrations, lock risk, rollbacks, or Flyway/Liquibase/Alembic/Atlas alternatives, and tell me where we should show up and where to stay quiet. Today is 2026-12-29.

## The result

# Thread watch 2026-12-29 (Lattice, fictional product; product facts from product-brief.md)

## Source reachability
- Reddit: NOT VERIFIED. Tried https://old.reddit.com/r/PostgreSQL/search?q=migration (login wall), https://www.reddit.com/r/PostgreSQL/new.json and /about/rules.json (HTTP 403), old.reddit.com rules page (block page), site:reddit.com web search (refused). Retried once. No Reddit thread is listed below as seen. Subreddits worth a manual check by a person with a browser: r/PostgreSQL, r/mysql, r/devops, r/golang, r/Python (not verified, not opened).
- Hacker News (Algolia API), Stack Overflow and DBA Stack Exchange (public API) loaded. The watchlist uses these. Threads were fetched with their bodies or comment trees via https://hn.algolia.com/api/v1/items/<id> and https://api.stackexchange.com/2.3/questions/<id>.

## Queries run (14)
HN: "database migration", "flyway alternative", "liquibase vs", "alembic rollback", "postgres migration lock", "schema migration zero downtime", "migration rollback production". Stack Exchange (dba and stackoverflow): "flyway", "liquibase", "alembic migration", "postgres migration lock", "zero downtime schema migration", "schema migration rollback", "atlas schema". The "atlas schema" query returned only unrelated results (not verified that any Atlas thread exists).

## Watchlist (21 threads opened; age counted to 2026-12-29)
Scores: Rel = relevance 1-3, Help = helpfulness we can offer without the product 1-3.

| Thread URL | Community | Age | Rel/Help | Risk | Action | Reason |
|---|---|---|---|---|---|---|
| https://stackoverflow.com/questions/79980863 | Stack Overflow | 167 days (2026-07-15), 1 answer, not accepted | 3/3 | medium | answer without mention (stale, optional) | Online ALTER on huge MySQL tables; Lattice supports MySQL but asker wants a strategy, not a tool. Comments already name pt-online-schema-change. Question was once closed then reopened-vote noted. |
| https://stackoverflow.com/questions/79928834 | Stack Overflow | 253 days (2026-04-20), 3 answers, none accepted | 3/2 | low | upvote and learn only | Already has three solid answers saying "do not autogenerate in CI". Nothing to add; useful as a theme. |
| https://stackoverflow.com/questions/79842158 | Stack Overflow | 385 days (2025-12-09), 1 answer, none accepted | 3/3 | low | answer without mention (stale, optional) | Alembic migration with Kubernetes rolling update; pods racing to migrate. A helpful answer needs no product. Ranking for a target query not verified. |
| https://dba.stackexchange.com/questions/326791 | DBA Stack Exchange | 3.6 years (2023-05-05), 0 answers | 3/3 | low | answer without mention (stale) | Flyway long data migrations holding locks vs losing rollback. Unanswered; a good general answer exists. Mention only if disclosed and asked for tools; it was not. |
| https://stackoverflow.com/questions/80019754 | Stack Overflow | 28 days (2026-12-01), 1 answer, accepted, CLOSED (needs more focus) | 2/1 | high | skip | Closed and answered. |
| https://stackoverflow.com/questions/79886195 | Stack Overflow | 323 days (2026-02-09), 3 answers | 2/2 | medium | upvote and learn only | Shared Postgres schema across microservices (Prisma); about service boundaries more than migration safety. |
| https://stackoverflow.com/questions/79378264 | Stack Overflow | ~11 months (2025-01-22), answered, accepted | 2/1 | low | skip | Asks to replace Liquibase with JSON config; accepted answer exists. |
| https://dba.stackexchange.com/questions/342676 | DBA Stack Exchange | ~2.2 years (2024-09-28), 0 answers | 2/2 | low | skip | Column order after ALTER in replicated Postgres; only loosely about migrations. |
| https://dba.stackexchange.com/questions/325373 | DBA Stack Exchange | ~3.7 years (2023-03-30), accepted answer | 3/1 | low | skip | Answered. |
| https://stackoverflow.com/questions/79940174 | Stack Overflow | 231 days (2026-05-12), 1 answer, not accepted | 1/1 | low | skip | Spring Boot plus H2 plus Flyway wiring; off-target for Lattice. |
| https://stackoverflow.com/questions/79931261 | Stack Overflow | 249 days (2026-04-24), accepted | 1/1 | low | skip | Flyway schema validation error in Spring Boot; solved, off-target. |
| https://news.ycombinator.com/item?id=51086835 | Hacker News | 1 day (2026-12-28), 0 comments | 3/1 | high | upvote and learn only | Show HN by someone else: tool that shows which Postgres statements lock a table. A direct competitor-style launch; commenting with Lattice would be hijacking. Lock-risk is clearly a live theme. |
| https://news.ycombinator.com/item?id=50836493 | Hacker News | 19 days (2026-12-10), 0 comments | 2/1 | high | skip | Show HN Migr8, Flyway-inspired for Python. Someone else's launch, no question asked. |
| https://news.ycombinator.com/item?id=50815602 | Hacker News | 21 days (2026-12-08), 0 comments | 3/1 | high | upvote and learn only | Show HN QueryGate, Postgres migration lock/rewrite/EXPLAIN check. Same reason. |
| https://news.ycombinator.com/item?id=50678252 | Hacker News | 31 days (2026-11-28), 0 comments | 3/1 | high | skip | Show HN lock analysis in browser; over 30 days and no ranking check. |
| https://news.ycombinator.com/item?id=46477561 | Hacker News | ~12 months (2026-01-03), 1 comment | 2/1 | high | skip | Show HN Jetbase (Alembic alternative). Others' launch. |
| https://news.ycombinator.com/item?id=44115310 | Hacker News | ~19 months (2025-05-28), 0 comments | 3/1 | high | skip | Reshape link post; old, no question. |
| https://news.ycombinator.com/item?id=40500805 | Hacker News | ~31 months (2024-05-28), 0 comments | 3/1 | high | skip | pgroll link post; old, no question. |
| https://news.ycombinator.com/item?id=36532566 | Hacker News | ~3.5 years (2023-06-30), 0 comments | 2/1 | medium | skip | Flyway vs Liquibase link post; no discussion. |
| https://news.ycombinator.com/item?id=47123631 | Hacker News | 309 days (2026-02-23), 22 top-level comments | 1/1 | high | skip | PgDog (scaling, not migrations); someone else's Show HN. |

Counts: 21 opened; 0 recommend a Lattice mention; 3 recommend a possible answer with no product mention (all stale, over 30 days, so no search ranking was verified); 4 upvote and learn only; 14 skip.

## Skipped and why
Summarised in the table. The skipped set covers: closed or accepted threads (80019754, 79378264, 325373, 79931261), stale threads without a verified ranking (older than 30 days unless listed as optional), off-target topics (79940174, 342676, PgDog), and other people's Show HN posts where nobody asked for tools. No thread asked "what tool should I use?", so no product mention is recommended anywhere.

## Rules notes (read pages)
- Stack Overflow, https://stackoverflow.com/help/promotion : self-promotion is voted down; if you mention your product you must disclose affiliation; links must support what you wrote, not replace it; do not talk about your product too much; answers must solve the problem on their own. Allowed ratio: some, "but not all" answers may mention the product.
- DBA Stack Exchange, https://dba.stackexchange.com/help/behavior : same disclosure requirement; no signatures, taglines, greetings or thanks; "if a large percentage of your posts include a mention of your product, you're probably here for the wrong reasons".
- Hacker News, https://news.ycombinator.com/newsguidelines.html : do not use HN primarily for promotion; do not solicit upvotes or comments; do not post generated or AI-edited text in comments (so any draft must be rewritten by the human); do not create accounts routinely.
- Reddit communities: rules NOT VERIFIED (pages blocked). No Reddit thread may be marked actionable until a human reads https://www.reddit.com/r/<sub>/about/rules in a browser.

## Recurring themes (feed content and docs)
1. Lock risk before running ALTER on large tables (Postgres and MySQL); several 2026 Show HN tools target it (51086835, 50815602, 50678252). Based on search results, demand for a "what will this lock" answer is visible. Candidate Lattice doc: "How to read a lock risk estimate".
2. Running migrations safely in CI/CD and Kubernetes rolling updates (79928834, 79842158): concurrency, one runner, no autogenerate against shared databases.
3. Long data migrations that conflict with transactional rollback (dba 326791).
4. Rollback story for SQL-script tools (79378264, 79886195).
5. Sample-based note: Lattice's "shadow run" (1.0, six weeks out, fictional) matches themes 1 and 3; no claim is made that these threads are about Lattice.
