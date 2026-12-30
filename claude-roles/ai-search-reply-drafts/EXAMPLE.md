# Example run: Reply Drafts

A recorded run of `/ai-search-reply-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft replies for the threads from the cited-threads sheet that merit one. A real engineer on our team (Priya, a Lattice maintainer, personal account, age and karma unknown) will post them herself. Be transparent about who we are.

## The result

# Reply drafts: Lattice (FICTIONAL brand), 2026-12-29

Poster: Priya, a Lattice maintainer, from her own account. Account age and karma: unknown, assumption "account unchecked" (see checklist). Product facts come from the FICTIONAL brief. Outside facts come from pages opened today.

Summary: 1 go, 6 no-go.

## Thread 1: GO. Go Forum, "Where do you put migration approval in a Go deployment?"
- URL: https://forum.golangbridge.org/t/42889 (opened in full via the forum's public Discourse API). Posted 2026-11-19, 1 post, 0 replies, 37 views, not closed. Author states "I maintain go-migrate and used AI to help draft this post."
- Rules: Go Forum guidelines, https://forum.golangbridge.org/guidelines (opened). Relevant lines: "Don't post spam or otherwise vandalize the forum", "Improve the Discussion", "Don't cross-post the same thing in multiple topics". There is no vendor or AI-content rule on the page, and no self-promotion clause. Disclosure is therefore our own standard, not a requirement. Go because: unanswered, recent, on-topic, rules page opened, a short helpful reply is not spam.
- Draft (173 words, written for the asker's question; the human should rewrite it in her own voice):

> Short answer on the retry question: after a connection drops during COMMIT, the job cannot know whether the transaction landed. PostgreSQL can tell you. `pg_xact_status(xid)` reports `in progress`, `committed` or `aborted` for a recent transaction (NULL once the status is no longer kept). So log `pg_current_xact_id()` from the migration session before you COMMIT, and on reconnect ask for that status.
>
> My evidence rule before granting a retry: only retry on `aborted`. On `in progress`, wait and inspect the backend rather than retrying. On `committed`, mark the step done and verify the resulting schema, not re-run it.
>
> This does not cover steps that cannot run in a transaction: `CREATE INDEX CONCURRENTLY` cannot run in a transaction block, so those need an idempotent form (check if the index exists and is valid) instead.
>
> Disclosure: I work on Lattice, an open-source migration tool for PostgreSQL and MySQL that does a shadow run and shows lock risk before applying. If you need Go-function steps or SQL Server, Oracle or Db2, go-migrate or goose fit better than Lattice.

- Disclosure line: "Disclosure: I work on Lattice, an open-source migration tool for PostgreSQL and MySQL that does a shadow run and shows lock risk before applying." (facts from the fictional brief). The reply is complete without it; if the human prefers, delete the last paragraph and keep only a profile signature.
- Alternatives named: go-migrate (the OP's tool, mixed Go and SQL steps per the post) and goose ("Goose also supports mixed Go and SQL migrations", from the OP's post).
- Sources for outside facts: https://www.postgresql.org/docs/current/functions-info.html (opened: `pg_xact_status` result values and NULL case, `pg_current_xact_id`), https://www.postgresql.org/docs/current/sql-createindex.html (opened: "CREATE INDEX CONCURRENTLY cannot" run within a transaction block).
- Checklist: Priya's own account; no second account; no link in the reply (none needed); re-read the thread just before posting in case someone answered; do not ask anyone to upvote; reply to follow-ups within a day; confirm her forum account is real and has some history.

## No-go table
| Thread | Reason |
|---|---|
| https://news.ycombinator.com/item?id=46845239 (HN, 2026-02-01, sqldef launch, 61 comments) | Someone else's launch thread; a vendor reply would hijack it. HN rules page https://news.ycombinator.com/newsguidelines.html (opened) says not to use HN "primarily for promotion" and not to post generated text. Reply availability not verifiable logged out. |
| https://news.ycombinator.com/item?id=30020288 (HN, Atlas launch, 2022-01-21) | Almost 5 years old; far past the 12 month limit. |
| https://news.ycombinator.com/item?id=45788202 (HN, 2025-11-02) | About 14 months old, over the 12 month limit; no open unanswered question for us. |
| https://forum.liquibase.org/t/using-dry-run-sql-previews-in-ci-schema-pipelines/11147 (2026-12-14) | A competitor's own support forum, and the post is an introduction, not a question. Rules page not read (guidelines page returned no readable text). |
| https://www.reddit.com/r/devops/comments/wy2byn | Not verified: www.reddit.com served a bot challenge, old.reddit.com a login wall, so the thread was not read in full and status is unknown. Also about 4 years old per the search result. Rules page not opened. |
| https://www.reddit.com/r/golang/comments/17whnvc/which_database_migration_tool_atlas_dbmate_goose | Not verified, same blocking. About 3 years old per the search result. Rules page (https://www.reddit.com/r/golang/about/rules) was not readable. |
