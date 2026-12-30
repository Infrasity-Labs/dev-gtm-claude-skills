# Example run: Cited Threads

A recorded run of `/ai-search-cited-threads` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We just got the Perplexity citations for our four priority prompts. Which Reddit and Hacker News threads does AI pull from for database migration questions, and which are worth a transparent reply from us? We have no Reddit presence yet.

## The result

# Cited threads: Lattice (FICTIONAL brand), database migration prompts

Date: 2026-12-29. Brand facts are from the fictional brief (product-brief.md). Thread data below is real and was read on the date shown; nothing here is based on sample data except the two fictional citation URLs.

## Method note
- Real citations: none available. The sample answers log (FICTIONAL, captured 2026-12-14) cites two community URLs, both on `.example` and not openable: `reddit.example/r/devops/thread-a1` (Perplexity, P1) and `reddit.example/r/golang/thread-b7` (Perplexity, P2). They are listed as "sample, not opened" and are not treated as real threads.
- Proxy: every real thread below was found by web search for the prompt text plus "reddit", "hacker news" or a forum name. None is shown to be cited by an engine. Column "Cited by" says "proxy".
- Reddit access: www.reddit.com thread pages returned a "Prove your humanity" bot challenge, and old.reddit.com redirected to a login page. No login or bypass was used. Reddit rows therefore have Access = excerpt (title, age and snippet from the search result only), status unknown.
- Hacker News (news.ycombinator.com), Go Forum (Discourse) and Liquibase Community Forum (Discourse) opened in full without login. HN reply links are not shown to logged-out readers, so whether replies are still possible is "unknown".

## Table
| Thread URL | Community | Date | Access | Status | Prompt(s) | Cited by | Brands recommended | Brand mentioned | Accuracy | Action and reason |
|---|---|---|---|---|---|---|---|---|---|---|
| https://www.reddit.com/r/devops/comments/wy2byn | r/devops | about 4y ago (search label) | excerpt | unknown (page blocked) | P1, P3 | proxy | Atlas (poster says "In Atlas, we recently added" lint) | Lattice: no | n/a | monitor: very old, cannot confirm open; has the lock-risk angle Lattice cares about |
| https://www.reddit.com/r/golang/comments/17whnvc/which_database_migration_tool_atlas_dbmate_goose | r/golang | about 3y ago | excerpt | unknown | P2 | proxy | atlas, dbmate, goose, sql-migrate (title) | no | n/a | monitor: on-topic for Go buyers; verify status in a normal browser |
| https://www.reddit.com/r/golang/comments/1c7rnfp/golang_migrations_best_practices | r/golang | about 2y ago | excerpt | unknown | P2 | proxy | goose ("really good" per snippet) | no | n/a | monitor |
| https://www.reddit.com/r/PostgreSQL/comments/xknq1k | r/PostgreSQL | about 4y ago | excerpt | unknown | P1 | proxy | sqitch | no | n/a | leave alone: too old |
| https://www.reddit.com/r/PostgreSQL/comments/143awq3/tool_for_generating_automatic_migrationsschema | r/PostgreSQL | about 3y ago | excerpt | unknown | P1 | proxy | Atlas (replier states "One of Atlas's creators here", i.e. discloses) | no | n/a | leave alone: old; useful as a disclosure model |
| https://www.reddit.com/r/Database/comments/wl5zg3 | r/Database | about 4y ago | excerpt | unknown | P2 | proxy | Liquibase over Flyway (one commenter) | no | n/a | leave alone: old |
| https://news.ycombinator.com/item?id=45719578 | Hacker News | 2025-10-27 | full | readable; replies unknown; 4 comments, 1 point | P1 | proxy | Atlas | no | n/a | leave alone: 14 months old, tiny, asker already has Atlas |
| https://news.ycombinator.com/item?id=45788202 | Hacker News | 2025-11-02 | full | readable; replies unknown; 36 points | P1 | proxy | Atlas, Alembic | no | n/a | monitor: one commenter is "wary of the non open source features" of Atlas, a fair-pricing angle |
| https://news.ycombinator.com/item?id=46845239 | Hacker News | 2026-02-01 | full | readable; replies unknown; 263 points, 61 comments | P2 | proxy | sqldef, Liquibase, sqitch (as comparisons) | no | n/a | monitor: asks "How is this better than Liquibase?"; read for objections, not a reply target (someone else's launch) |
| https://news.ycombinator.com/item?id=30020288 | Hacker News | 2022-01-21 | full | readable; replies unknown; 237 points, 90 comments | P1, P3 | proxy | Atlas, Liquibase, Flyway | no | n/a | monitor: top complaint is lock risk on big Postgres tables, which is Lattice's angle; almost 5 years old, so not a reply target |
| https://forum.golangbridge.org/t/42889 | Go Forum (Discourse) | 2026-11-19 | full | open: 1 post, 37 views, 0 replies, not closed | P3 | proxy | go-migrate, goose | no | n/a | reply: unanswered, on-topic (migration approval and retry after a lost COMMIT), 40 days old. Author discloses "I maintain go-migrate" |
| https://forum.liquibase.org/t/using-dry-run-sql-previews-in-ci-schema-pipelines/11147 | Liquibase forum (vendor's own) | 2026-12-14 | full | open: 1 post, 0 replies | P1 | proxy | Liquibase | no | n/a | leave alone: a competitor's support forum |
| reddit.example/r/devops/thread-a1 | r/devops | n/a | not opened (fictional) | n/a | P1 | Perplexity (per FICTIONAL log) | unknown | unknown | n/a | sample, not opened |
| reddit.example/r/golang/thread-b7 | r/golang | n/a | not opened (fictional) | n/a | P2 | Perplexity (per FICTIONAL log) | unknown | unknown | n/a | sample, not opened |

Summaries (two sentences each, full-access threads only). HN 45788202: a Show HN-style post about a CLI for SQL schemas and migrations; commenters compare it with Alembic and Atlas and one worries about Atlas's closed features. HN 30020288: Atlas launch; the most upvoted worry is that automatic migrations take too many locks on large production Postgres, and an Atlas creator replies and discloses affiliation. Go Forum 42889: asks how Go teams hand off "plan shown" to "operator approves" and what evidence a pipeline needs before retrying after a connection loss during COMMIT. Quote under 20 words: "who inspects the writer?" (Go Forum 42889).

## Community tally
Hacker News 4, r/golang 2 (+1 sample), r/PostgreSQL 2, r/devops 1 (+1 sample), r/Database 1, Go Forum 1, Liquibase forum 1. Real threads: 12. Opened in full: 6. Excerpt only: 6.

## Inaccurate brand statements
None found. Lattice is not mentioned in any of the 12 real threads checked (sample URLs not opened), so no wrong fact about it can be listed. The fictional log claims (for example "shadow copy" in Perplexity P1) match the brief, but the page behind that answer, lattice-sample.example, is fictional and was not fetched.

## Notes for the next skills
Go Forum 42889 is the only thread with full access, open status, no replies and a question Lattice facts can help with, so it goes to Reply Drafts. Reddit threads need a human to open them in a normal browser before any "reply" rating.
