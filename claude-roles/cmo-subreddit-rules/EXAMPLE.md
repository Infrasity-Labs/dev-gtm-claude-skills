# Example run: Subreddit Rules

A recorded run of `/cmo-subreddit-rules` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are the Lattice team (fictional product, see product-brief.md: open-source Go migration CLI for PostgreSQL and MySQL). We have no Reddit presence. Before anyone posts, make us a rules sheet for r/golang, r/PostgreSQL and r/devops. We want to answer questions and eventually share a tutorial and announce Lattice 1.0 in six weeks.

## The result

# Subreddit rules sheet - 2026-12-29

Product context: Lattice (FICTIONAL sample product, github.com/lattice-sample/lattice does not exist). Intended actions: answer questions, share a tutorial, announce Lattice 1.0 in six weeks.

Access note: every primary Reddit rules page was blocked from this environment. Tried 2026-12-29: old.reddit.com/r/golang/about/rules and old.reddit.com/r/PostgreSQL/about/rules (redirect to login wall), www.reddit.com/r/golang/ and /r/PostgreSQL/ (bot challenge), .json endpoint (network block). Retried once; same result. So no row below is verified against the live rules. No Reddit account was used.

## r/golang
Primary rules page: https://www.reddit.com/r/golang/about/rules - blocked, not opened (2026-12-29).
Secondary pages opened 2026-12-29 (secondary, not verified against the live rules page):
- https://www.threadotter.com/subreddit-rules/golang (says last checked October 2026)
- https://www.launchwake.com/channels/r-golang

| Rule | Source | Allowed? |
|---|---|---|
| Self-promotion | Thread Otter: "rules do not clearly say", no explicit rule; LaunchWake: tolerated but policed, own tools allowed as a self-post with context, pure promotion and paid products get flagged. Sources disagree, strict reading used. | Unclear, ask a moderator (unverified) |
| Links | Thread Otter: links permitted. LaunchWake: no link in the title. | Allowed with conditions (unverified) |
| Disclosure | Neither page quotes a rule; LaunchWake advises disclosing. We disclose anyway. | Required by our policy |
| Account minimums | LaunchWake: no hard rule, 30+ days and 100+ karma recommended, citing general norms, not r/golang rules. | Unclear (unverified) |
| Small projects | LaunchWake mentions a weekly Small Projects thread per a wiki page; wiki not opened. | Ask a moderator first |
| AI-generated text | LaunchWake: no AI-generated text in project posts. | Forbidden (unverified) |

Action classification
- Answer questions (not about Lattice): allowed.
- Share a tutorial: allowed with conditions (self-post, value in the post body, disclosure, not a link-only post).
- Announce Lattice 1.0: ask a moderator first (Lattice is open source, but Lattice Cloud is paid, which LaunchWake says gets flagged).

What it rewards (secondary, Thread Otter): technical, practical posts, thoughtful how-to questions, tools and releases; avoid blatant marketing. Top-posts review of the month: not done, page unreadable.

## r/PostgreSQL
Primary https://www.reddit.com/r/PostgreSQL/about/rules - blocked, not opened. Thread Otter has no profile (https://www.threadotter.com/subreddit-rules/postgresql, opened 2026-12-29: "not profiled yet"). Result: not verified.

| Rule | Source | Allowed? |
|---|---|---|
| Self-promotion, links, disclosure, account minimums, AI content | none opened | Unclear, ask a moderator |

Actions: answering questions: allowed with conditions (read rules first; unverified). Tutorial and release announcement: ask a moderator first.

## r/devops
Primary https://www.reddit.com/r/devops/about/rules - not opened (same block, not individually retried). Thread Otter has no profile (https://www.threadotter.com/subreddit-rules/devops, opened 2026-12-29). Result: not verified. All rows: unclear, ask a moderator. Actions: all ask a moderator first.

## Moderator message drafts (to send from the real team account by modmail, not yet sent)
r/golang: "Hi mods, I am an engineer at Lattice, an Apache-2.0 Go CLI for database migrations (fictional example). Before posting anything I want to follow your rules. Is a self-post tutorial about safe migrations, with the project disclosed and the lesson fully in the post, acceptable? Is there a Small Projects thread we should use for a 1.0 release note? Our paid hosted product is separate and we will not promote it. Thanks."
r/PostgreSQL and r/devops: "Hi mods, I work on Lattice, an open source migration tool, and I want to take part honestly. Do your rules allow disclosed mentions of a project when it answers a question, a tutorial self-post, or a release note? Is there a thread or flair you prefer? I will follow whatever you say."

## 5 hard lines
1. Never post about Lattice without saying we work on it.
2. Never ask for or arrange upvotes, comments or awards.
3. Never repost the same text across communities or after a removal.
4. Never use a second account, shared login or bought account, and never work around automod or a ban.
5. Never treat "rules not mentioned" as permission.

## Review date
Re-open the primary pages (or a user-pasted copy) before the 1.0 campaign starts in about six weeks, and again quarterly: next review by 2027-03-29 at the latest, and before any post.
