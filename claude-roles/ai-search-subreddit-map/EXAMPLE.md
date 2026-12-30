# Example run: Subreddit Map

A recorded run of `/ai-search-subreddit-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are a 3-person seed team with an open-source Go migration CLI (Lattice, FICTIONAL) and no community presence. Map where backend and platform engineers discuss database migrations, which places AI engines draw from, what each allows from vendors, and where we should start.

## The result

# Subreddit and forum map: Lattice (FICTIONAL brand), database migrations

Date seen: 2026-12-29 (all "as seen" numbers). Lattice facts are from the FICTIONAL brief. Everything else was read from the pages listed. "Opened: yes" means the page itself was read without login. "Cited by AI": no engine citation data exists for real threads (the sample citations are on fictional .example domains), so it reads "not checked" or "proxy: appears in search results for the category prompts".

## Table
| Community | URL | Members or activity (as seen 2026-12-29) | Opened | Vendor rules | Rules URL | Fit | Cited by AI | Role |
|---|---|---|---|---|---|---|---|---|
| Go Forum (Discourse) | https://forum.golangbridge.org/ | about 15 new topics in the 10 days to 2026-12-28 on the front page; a Nov 2026 topic on migration approval has 0 replies | yes | No vendor clause; "Don't post spam", "Improve the Discussion" | https://forum.golangbridge.org/guidelines | High: Go practitioners; vendors visibly post (some with "Disclosure:") | proxy | Answer questions when relevant |
| Hacker News | https://news.ycombinator.com/ | Atlas launch thread 237 points, 90 comments (2022); sqldef thread 263 points, 61 comments (2026-02-01) | yes | "Please don't use HN primarily for promotion"; no soliciting votes; no generated text | https://news.ycombinator.com/newsguidelines.html | High for objections (lock risk) and launches | proxy | Read and learn (Show HN page not opened; read it before any launch) |
| Lobsters | https://lobste.rs/about | databases tag: 20 stories listed, newest from 2026-12-21; most under 10 comments | yes | self-promo under a quarter of your stories and comments; new users (first 70 days) cannot submit self-promo | https://lobste.rs/about | Medium: expert readers; invite-only accounts | not checked | Read and learn |
| Stack Overflow tag: flyway | https://stackoverflow.com/tags/flyway/info | question count not shown on the tag page | yes | tag page has none; site promotion policy not opened | rules not found | Medium: pains with a competitor | not checked | Read and learn |
| Stack Overflow tag: postgresql | https://stackoverflow.com/tags/postgresql/info | count not shown; wiki points advanced questions to dba.stackexchange.com | yes | rules not found | rules not found | Medium | not checked | Read and learn |
| Stack Overflow tag: go | https://stackoverflow.com/tags/go/info | count not shown | yes | rules not found | rules not found | Low: too general | not checked | Do not engage |
| Atlas GitHub Discussions (competitor) | https://github.com/ariga/atlas/discussions | newest listed item 2026-08-16; many unanswered Q&A | yes | page links GitHub's community guidelines (not opened) | https://docs.github.com/articles/github-community-guidelines (not opened) | Medium: a competitor's space | not checked | Read and learn |
| golang-migrate Discussions | https://github.com/golang-migrate/migrate/discussions | newest 2026-09-09 announcements; a "Dry-run feature?" idea with 15 comments | yes | links GitHub community guidelines (not opened) | same | Medium: dry-run demand | not checked | Read and learn |
| goose Discussions | https://github.com/pressly/goose/discussions | newest 2026-12-24 | yes | links GitHub community guidelines (not opened) | same | Medium | not checked | Read and learn |
| Liquibase Community Forum (competitor) | https://forum.liquibase.org/ | topics dated 2026-12-20, 12-14 (x2), 12-08; most 0 to 2 replies | yes | guidelines page returned no readable text | rules not found | Low: a competitor's support forum | not checked | Do not engage |
| pgsql-general mailing list | https://www.postgresql.org/list/pgsql-general/ | 66 messages listed on the 2026-12 archive page | yes | list page states scope only; no vendor rule read | rules not found | Medium: DB core users, few migration-tool questions | not checked | Read and learn |
| dev.to #postgres | https://dev.to/t/postgres | at least 100 articles in the 7 days to 2026-12-28 (API max page) | yes | rules not found | rules not found | Medium: articles, not Q&A | proxy | Share major releases only where permitted (rules unread) |
| PostgreSQL community hub / Planet | https://www.postgresql.org/community/ | links to lists, IRC, Planet aggregator | yes | rules not found | rules not found | Low | not checked | Read and learn |
| r/golang | https://www.reddit.com/r/golang | 382k (secondary, dated 2026-11-03) | no (bot challenge) | Open-source Go dev tools on topic; no AI-generated content (secondary) | https://www.reddit.com/r/golang/about/rules (not readable) | High | proxy | Answer questions when relevant (after human reads live rules) |
| r/devops | https://www.reddit.com/r/devops | 520k (secondary, 2026-11-03) | no | self-promotion in the weekly thread; affiliation disclosed at the top (secondary) | https://www.reddit.com/r/devops/about/rules (not readable) | High: platform leads | proxy | Answer questions when relevant |
| r/programming | https://www.reddit.com/r/programming | 6.9M (secondary, 2026-11-03) | no | no product promotion or "I made this" demos (secondary) | https://www.reddit.com/r/programming/about/rules (not readable) | Low | proxy | Do not engage |
| r/PostgreSQL | https://www.reddit.com/r/PostgreSQL/ | not verified | no | rules not found | rules not found | High | proxy | Read and learn |
| r/Database | https://www.reddit.com/r/Database/ | not verified | no | rules not found | rules not found | Medium | proxy | Read and learn |
| r/Backend | https://www.reddit.com/r/Backend/ | not verified | no | rules not found | rules not found | Medium | proxy | Read and learn |

Opened directly: 13 (Go Forum, HN, Lobsters, three SO tags, three GitHub Discussions, Liquibase forum, pgsql-general, dev.to, postgresql.org community). Reddit: 6 listed, 0 opened. Secondary source for Reddit sizes and rules: https://www.subredditmarketing.com/use-cases/reddit-marketing-for-developer-tools (opened; the page says it read the rules and member counts on 2026-11-03; it is a vendor page, so treat as unconfirmed).

## Example threads and sentiment (two per community where found)
- Go Forum: https://forum.golangbridge.org/t/42889 (approval handoff, 0 replies), https://forum.golangbridge.org/t/42111 (miglite, a new Go migration tool announced June 2026; the announcement is the vendor posting its own tool, the sentiment is not known).
- Hacker News: https://news.ycombinator.com/item?id=30020288 (lock-risk worry; Atlas creator replies and discloses), https://news.ycombinator.com/item?id=46845239 ("How is this better than Liquibase?").
- Lobsters: https://lobste.rs/s/fi3g6k (databases tag, 32 points); no migration-tool thread found in the tag listing.
- golang-migrate: https://github.com/golang-migrate/migrate/discussions/985 (dry-run feature idea, 15 comments), https://github.com/golang-migrate/migrate/discussions/1284 (transactional DDL idea). Demand for dry-run supports Lattice's shadow run.
- goose: https://github.com/pressly/goose/discussions/973 (running migrations in docker compose), https://github.com/pressly/goose/discussions/1231 (querycompat show-and-tell).
- Atlas: https://github.com/ariga/atlas/discussions/3774, https://github.com/ariga/atlas/discussions/2670 ("Is the cloud offering ... a feature paywall?", answered).
- Liquibase forum: https://forum.liquibase.org/t/using-dry-run-sql-previews-in-ci-schema-pipelines/11147, https://forum.liquibase.org/t/which-schema-sql-do-you-commit-when-liquibase-contexts-change-the-ddl/11143.
- dev.to: https://dev.to/naveenparashar/7-postgresql-migration-lock-traps-that-cause-silent-downtime-with-safe-beforeafter-sql-4f3p, https://dev.to/ebrahimsamir102/we-let-ai-agents-migrate-our-database-here-is-how-we-checked-their-work-173b.
- pgsql-general: https://www.postgresql.org/list/pgsql-general/2026-12/ (archive page).
- Stack Overflow tags: no example thread URLs collected (tag listings returned HTTP 403 to the reader and search did not return Stack Overflow pages). Gap, not a finding.
- Reddit (excerpt only, from search results): r/devops https://www.reddit.com/r/devops/comments/wy2byn and r/golang https://www.reddit.com/r/golang/comments/17whnvc/which_database_migration_tool_atlas_dbmate_goose; r/PostgreSQL https://www.reddit.com/r/PostgreSQL/comments/143awq3/tool_for_generating_automatic_migrationsschema and https://www.reddit.com/r/PostgreSQL/comments/xknq1k; r/Database https://www.reddit.com/r/Database/comments/wl5zg3.

## Priority top 5
1. Go Forum: open, unanswered migration thread, vendors already post with disclosure.
2. r/golang: Lattice is a Go CLI (on topic per secondary source); human must read live rules first.
3. r/devops: the buyer persona; disclosure at the top is already the rule (secondary).
4. Hacker News: objections to automatic migrations (locks) are discussed there; rules are explicit and low-risk if we do not promote.
5. golang-migrate Discussions: documented demand for a dry-run feature; we answer only with facts and disclosure, never in a competitor's thread uninvited, so this is "read" until a question asks.

## 4-week plan (owner: Priya, Lattice maintainer, personal account; no one else posts)
- Week 1: read the live rules of r/golang and r/devops in a normal browser; read the Go Forum guidelines and the HN Show HN page; confirm Priya's accounts are real and have history. Run Rules Check before any post. No posting.
- Week 2: Go Forum: post the one reply drafted in Reply Drafts (Go Forum topic 42889), disclosure in the text, rewritten in Priya's voice. Read HN threads and r/golang migration threads; note recurring complaints (locks, rollback).
- Week 3: answer 1 or 2 further unanswered migration questions on Go Forum and, if the live rules allow replies, r/golang or r/devops. Start every vendor-touching reply with "Disclosure: I work on Lattice". Fix the 25 minute quickstart in the docs meanwhile.
- Week 4: review replies and referrals (docs visits, repo stars are weak signals). Decide whether the 1.0 launch goes to the weekly project thread or Show HN after reading their rules. No vote asks, no extra accounts.
