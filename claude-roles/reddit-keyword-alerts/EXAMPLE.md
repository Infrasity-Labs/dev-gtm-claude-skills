# Example run: Keyword Alerts

A recorded run of `/reddit-keyword-alerts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to catch relevant Reddit questions within hours without reading Reddit all day. Give us the exact queries and how to wire them up. We just use email and an RSS reader.

## The result

# Keyword alerts for Lattice (2026-12-29)

Based on sample data for the product (Lattice is FICTIONAL); every relevance count below was measured on Reddit search result pages I opened on 2026-12-29, logged out. Alert tools assumed: RSS reader plus email (stated by the user).

How I measured: each query was opened at `https://www.reddit.com/search/?q=<query>&t=month|year&sort=relevance`. Reddit loaded 14 results on the first scroll for the first pass and up to 35 for later passes; I read the first 14 or 20 and say which. "Relevant" means a thread about schema or database migrations, locks or rollbacks in PostgreSQL or MySQL, or about the named migration tool. The relevance judgment is mine from titles on the result page, so treat counts as a guide. Reddit search is fuzzy, which the results show.

## Pass 1: 24 queries, four groups, priority, measured relevance (first 14 results, t=month)
| # | Group | Query | Pri | Relevant / read | Verdict |
|---|---|---|---|---|---|
| 1 | A problem | postgres add column lock | P1 | 3/14 | rewrite (see W3) |
| 2 | A problem | migration lock timeout postgres | P1 | 4/14 | rewrite (W3) |
| 3 | A problem | zero downtime schema migration | P1 | 2/14 | rewrite (W2) |
| 4 | A problem | rollback failed migration | P1 | 0/14 (Windows patches, phone firmware) | drop |
| 5 | A problem | alter table lock production | P1 | 3/14 | rewrite (W3) |
| 6 | A problem | migration took down production database | P1 | 6/14 (43%) | keep |
| 7 | B comparison | flyway alternative | P2 | 0/14 (flight apps) | drop |
| 8 | B comparison | liquibase vs flyway | P2 | 0/14 (web hosting) | drop |
| 9 | B comparison | atlas vs liquibase | P2 | 0/14 (cars, games) | drop |
| 10 | B comparison | alembic alternative | P2 | 0/14 (pharma, apps) | drop |
| 11 | B comparison | best database migration tool | P2 | 2/14 | rewrite (R5) |
| 12 | B comparison | schema migration tool golang | P2 | 1/14 | rewrite (W5) |
| 13 | C competitor | flyway migration | P3 | 0/14 (human migration news) | drop |
| 14 | C competitor | liquibase rollback | P3 | 0/14 | drop |
| 15 | C competitor | atlas schema migration | P3 | 0/14 (game, credit card) | drop |
| 16 | C competitor | alembic migration | P3 | 0/14 | drop |
| 17 | C category | schema migration CI | P3 | 3/14 | rewrite (W6) |
| 18 | C category | database migration tool | P3 | 2/14 | rewrite (R1 to R4) |
| 19 | D brand | lattice migration | P1 | 0/14 (HR software, blender, cryptography) | rewrite (W7) |
| 20 | D brand | lattice database migrations cli | P1 | 0/14 | rewrite (W7) |
| 21 | D brand | latice migrations (typo) | P1 | 0/14 (lactose) | drop |
| 22 | D brand | lattice migrate | P1 | 0/14 | rewrite (W7) |
| 23 | A problem, scoped | subreddit:PostgreSQL migration lock | P1 | 3/3 (only 3 results) | keep |
| 24 | B comparison, scoped | subreddit:devops flyway OR liquibase OR atlas | P2 | 0/14 (the OR form broke the scoping) | drop, use single-term form (R2) |

Pass 1 finding: competitor names that are also common words (Flyway, Atlas, Alembic, Lattice) return mostly noise unless the query is scoped to a subreddit with `subreddit:<name>`.

## Pass 2: rewrites (t=year; first 20 results unless fewer exist)
| Id | Group | Query | Pri | Relevant / read | Verdict |
|---|---|---|---|---|---|
| R1 | B | subreddit:PostgreSQL flyway | P2 | 5/6 | keep |
| R2 | B | subreddit:devops liquibase | P2 | 3/7 (43%) | keep |
| R3 | B | subreddit:Python alembic | P2 | 4/9 (44%) | keep |
| R4 | B | subreddit:devops atlas schema migration | P2 | 2/20 | drop |
| R5 | B | "database migration" flyway OR liquibase OR alembic | P2 | 7/20 (35%) | drop (pharma and real estate noise on "Alembic") |
| R6 | B | flyway liquibase alternative | P2 | 3/20 | drop |
| R7 | C | subreddit:golang database migration | P2 | 5/20 (25%) | rewrite (W5) |
| R8 | A | subreddit:mysql migration rollback | P2 | no results | drop |
| W1 | A | subreddit:Backend flyway | P2 | 1/3 | drop (merged into the next query) |
| W2 | A | subreddit:Backend zero downtime migration | P1 | 9/20 (45%) | keep |
| W2b | A | subreddit:Backend schema migration | P1 | 12/20 (60%) | keep |
| W3 | A | subreddit:PostgreSQL migration lock table | P1 | 10/20 (50%) | keep |
| W4 | A | subreddit:PostgreSQL rollback migration | P2 | 2/4 | keep (tiny sample) |
| W5 | C | subreddit:golang goose migrations | P2 | 6/10 (60%) | keep |
| W6 | A | subreddit:devops database migration rollback | P2 | 4/20 (20%) | drop |
| W7 | D | "lattice" subreddit:PostgreSQL migration | P1 | 0 results (no mentions and no noise) | keep as alarm |
| W7b | D | "lattice" "shadow run" migration | P1 | 0/20 (climbing, bags, cryptography) | drop |
| W8 | B | subreddit:Python alembic alternative | P2 | 1/2 | drop (covered by R3) |

## Final live query set (11)
P1 (same day): W2b, W2, W3, `subreddit:PostgreSQL migration lock`, `migration took down production database`, W7 (brand alarm: zero hits is expected today, the product in the sample is fictional).
P2 (within 24 hours): R1, R2, R3, W5, W4.
P3 (weekly): none survived the noise test; category-wide queries stay in the weekly manual read.

## Alert routes opened
Reddit's RSS routes were opened in a browser tab on 2026-12-29 and none returned posts from this environment:
- https://www.reddit.com/r/PostgreSQL/new/.rss returned an Atom feed titled "Not Found" (and HTTP 404 for a plain fetch).
- https://www.reddit.com/r/PostgreSQL/new.rss and https://www.reddit.com/r/PostgreSQL/.rss: same "Not Found" feed.
- https://www.reddit.com/search.rss?q=flyway%20alternative&sort=new and https://www.reddit.com/r/devops/search.rss?q=liquibase&restrict_sr=1&sort=new: same "Not Found" feed.
- https://old.reddit.com/r/PostgreSQL/new/.rss: redirected to a login page.
So the RSS routes are NOT verified as working here (it may be an automation block). Test each in your own browser and reader before relying on it. The verified route is manual: the search page URLs in the tables, saved as bookmarks and opened twice a day. Third-party alert tools: not checked, and their limits and prices are not verified.
Daily or rate limits of Reddit feeds: not verified.

## Setup per tool
- RSS reader: add the `.../new/.rss` URL of each Tier 1 sub only if it returns posts in your browser; otherwise use the bookmark route.
- Email: if your reader can mail items, forward P1 hits to a shared inbox; otherwise open the bookmarks at the start and end of the working day.

## Maintenance rule
Monthly: re-measure each query on 20 results; drop any with under 2 relevant hits; rewrite any under 4 in 10; add new vocabulary from threads read (for example "dangerous migrations", "migration linter", "deploy-unsafe migrations" appeared in results on 2026-12-29).

## What alerts must not be used for
No automation that posts replies, votes or comments, and no bots. Reddit lists bots that facilitate spam among spam behaviours: https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam (opened 2026-12-29). Alerts are only for a human to read.

## Sources
Search pages: https://www.reddit.com/search/?q=postgres%20add%20column%20lock&t=month and the other 41 queries as listed (each built from the pattern above), RSS URLs listed above, https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam .
