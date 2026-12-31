# Example run: Dev.to Posts

A recorded run of `/github-dev-to-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a Dev.to tutorial from our Lattice repo that shows how to rehearse a Postgres migration safely. I work on Lattice. Claude is drafting it, I will review and publish myself.

## The result

# Dev.to post: Rehearse a Postgres migration before you run it (2026-12-29)

Draft only. Lattice is FICTIONAL (sample data) and the repo cannot be opened, so no command below was executed. Nothing is published (`published: false`).

## Front matter
```yaml
---
title: Rehearse a Postgres migration on a copy before you run it
published: false
description: A step-by-step walkthrough of planning a Postgres schema change, rehearsing it on a shadow copy and applying it with automatic rollback.
tags: postgres, database, tutorial, devops
canonical_url:
cover_image: https://example.com/PLACEHOLDER-cover-1000x420.png
series:
ai_disclosure_level: some_ai
---
```
Notes on each field (all from https://dev.to/p/editor_guide, opened 2026-12-29): `tags` accepts a maximum of four, comma separated; `cover_image` best size 1000 x 420; `canonical_url` is left empty because this is not a cross-post (if the text also lives on the company blog, set it to that URL); `ai_disclosure_level` accepts `not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`; Claude drafted the text, so `some_ai`; no series.

Tag check against each tag page's "submission guidelines" (pages opened 2026-12-29):
- #postgres (https://dev.to/t/postgres): "Posts on tips and tricks, using and learning about PostgreSQL ..." Fits.
- #database (https://dev.to/t/database): "Posts on building, using, and learning about databases." Fits.
- #tutorial (https://dev.to/t/tutorial): "Tutorials should teach by example. This can include an interactive component or steps the reader can follow." Fits because the post is step by step.
- #devops (https://dev.to/t/devops): "Content centering around ... the automation of repetitive work tasks." Fits (migration automation).
- Rejected #opensource (https://dev.to/t/opensource): its guidelines say not to use it for "Tutorials/articles that happen to use an open source tool" or for promoting projects. Rejected #showdev (https://dev.to/t/showdev): "Don't just use this tag to share posts or tutorials your proud of - this is really for projects." Rejected #go: tutorial is about migrations, and the tag page only says "keep it clean and civil", which gives no fit guidance.

Cover image instruction: a 1000 x 420 terminal-style graphic showing a plan with a lock-risk line; alt text "Terminal showing a migration plan with lock risk and estimated duration". Do not use a competitor's screenshot.

## Article

*Disclosure: I am a maintainer of Lattice, the open source tool used in this tutorial. This draft was written with help from Claude (an AI assistant) and reviewed by me for accuracy, as Dev.to's AI guidelines ask (https://dev.to/guidelines-for-ai-assisted-articles-on-dev).*

### Rehearse a Postgres migration on a copy before you run it

You add a column to a big table. It works on staging with 10 rows. In production it takes a lock and the app stalls. This walkthrough shows a way to find out before that happens: plan the change, rehearse it on a copy, then apply it with a rollback.

I use Lattice, a Go command line tool, but the idea works with any tool that can run the change on a copy.

## What you will build
A tiny migration for a `users` table, a shadow-run report, and a rollback-safe apply.

## Prerequisites
- Go 1.22 or newer (the 1.0 release candidate sets that minimum)
- A PostgreSQL database you can write to (a local Docker container is fine)
- About 10 minutes

## Step 1: Install
```bash
go install github.com/lattice-sample/lattice@latest
lattice --version
```
Expected: a version string. **Not executed** (fictional repo), format unverified.

## Step 2: Initialise
```bash
lattice init --db "postgres://localhost:5432/app"
```
The `--db` flag on `init` is from the 1.0 release candidate notes. Expected: a `migrations/` folder and a config file using the key `database.url` (the old key `db_url` was removed in 1.0). **Not executed.**

## Step 3: Write the migration
Create `migrations/0002_add_last_seen.sql`:
```sql
ALTER TABLE users ADD COLUMN last_seen timestamptz;
```
This adds a nullable column with no default. Which lock it takes, and for how long, depends on your Postgres version: read the ALTER TABLE page of the PostgreSQL docs for your version. (Not verified here.)

## Step 4: Plan and rehearse
```bash
lattice plan --shadow
```
Expected output (shape only, **unverified**; paste your real output here before publishing): a list of statements, a lock-risk line per statement, and an estimated duration. If your copy is small the estimate is small; the report is most useful on a copy with production-sized tables.

## Step 5: Apply
```bash
lattice apply
```
In 1.0 `lattice run` was renamed `apply`; `run` still works with a warning until 1.2. Expected: statements applied, then checks run; if a check fails the tool rolls back automatically. **Not executed.**

## Gotchas
- The shadow report is an estimate. Compare it with your own timing on a restored backup for critical tables.
- SQLite support is beta; this tutorial uses Postgres.
- Upgrading from 0.9: rename `db_url` to `database.url` and use Go 1.22.

## Next steps
Repo: https://github.com/lattice-sample/lattice (fictional). Try the same flow on a restored copy of your largest table and tell me in the comments where the estimate was wrong.

Cover image alt text: see above. Headings start at level 2, as the editor guide asks (the post title is the level-1 heading).

## Fact and run check
- Executed: nothing. The repo is fictional and cannot be cloned or built.
- Taken from sample files (fictional): `plan --shadow` behaviour, the `run` to `apply` rename, `db_url` to `database.url`, Go 1.22 minimum, `init --db` flag (sample-release-diff.md); `go install` path (sample-readme.md).
- Not verified: every "Expected" output, install version string, lock behaviour of the Step 3 statement (the article tells the reader to check the PostgreSQL docs).
- Length: about 440 words, roughly 2 minutes of reading; below the 8 to 12 minute target because real outputs and the repo example were not available. Do not pad it; add real output and an example repo before publishing.
- Structure compared with recent popular Dev.to posts via the API (https://dev.to/api/articles?tag=postgres&top=365): "I Replaced Redis with PostgreSQL (And It's Faster)" (https://dev.to/polliog/i-replaced-redis-with-postgresql-and-its-faster-4942, 342 reactions, 9 min, 45 code blocks, problem-first sections), "your agent can think. it can't remember." (https://dev.to/ghostbuild/your-agent-can-think-it-cant-remember-5e1o, 142 reactions, 7 min, a vendor post with only 1 code block) and "SQL-First PostgreSQL Migrations Without the Magic" (https://dev.to/alzhi_f93e67fa45b972/sql-first-postgresql-migrations-without-the-magic-22b0, 0 reactions, 6 min, 12 code blocks, a tool post that opens with a pain point). Lesson used: lead with a problem and keep code blocks dense; the vendor-style post did well only with a big brand behind it, so do not copy it.
- Competitor text: none copied. Competitors were not discussed in the article.

## Promotion plan
1. Publish only after a human runs the steps and replaces the unverified outputs; set `published: true` then.
2. Link the post from the README quickstart and the docs migration guide.
3. Share it where rules allow: for Reddit, see the Reddit plan (r/golang bans GPT-quality content, so a Claude-drafted post must be rewritten by hand there; flag affiliation). Do not post it to Show HN.
4. Reply to every Dev.to comment by hand for a week. Dev.to asks that comments are not AI generated (https://dev.to/guidelines-for-ai-assisted-articles-on-dev).
5. Dev.to's AI guidelines say AI-assisted articles should not promote a business, so keep the product mention factual and the tutorial useful on its own.

## Sources
https://dev.to/p/editor_guide ; https://dev.to/guidelines-for-ai-assisted-articles-on-dev ; https://dev.to/code-of-conduct ; https://dev.to/t/postgres ; https://dev.to/t/database ; https://dev.to/t/tutorial ; https://dev.to/t/devops ; https://dev.to/t/opensource ; https://dev.to/t/showdev ; https://dev.to/t/go ; https://dev.to/api/articles?tag=postgres&top=365 ; the three article URLs above
