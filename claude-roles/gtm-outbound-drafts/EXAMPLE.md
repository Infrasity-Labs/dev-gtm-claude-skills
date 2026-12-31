# Example run: Outbound Drafts

A recorded run of `/gtm-outbound-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I have no SDR. Write me cold outreach to three companies I think have the schema-migration problem. I want to send it myself this week and learn from replies. Draft the emails and a plan for replies.

## The result

# Outbound drafts: Lattice (FICTIONAL product, sample run)

Date: 2026-12-29. Sender persona: Maya Ortiz, founder of Lattice (sample persona from product-brief.md). Lattice is fictional, so these are test drafts and must not be sent. Public facts about the three target companies come from pages opened during this run (URLs below). Anything about Lattice is based on sample data. No email addresses are given or guessed: find each contact through the company's own public channels before sending.

## Signals confirmed this run

| Account | Signal (what the page says) | URL opened | Fresh? |
|---|---|---|---|
| Defacto | Post dated September 4, 2025, authors Julien Gilli and Gabriel Juchault. Stack: PostgreSQL, SQLAlchemy, Alembic. Failed migrations are retried up to 100 times after a lock timeout; Squawk linter in pre-commit. Page says they have "completely eliminated outages caused by database schema migrations". | https://www.getdefacto.com/article/database-schema-migrations | Yes, page live, still dated 2025 |
| Defacto (company context) | ACPR-licensed financial institution, "25,000+ SMEs supported". Public GitHub org has 3 repos including a pre-commit hook for dropping SQLAlchemy columns. | https://www.getdefacto.com and https://github.com/d3facto | Yes |
| GoCardless | Post by Chris Sinjakli, page "Last edited Jun 2024": about 15 seconds of API downtime when a foreign key migration waited for an AccessExclusive lock on a heavily used referenced table. Page banner says GoCardless is now part of Mollie. | https://gocardless.com/blog/zero-downtime-postgres-migrations-the-hard-parts | Page live; post is older than 18 months, so only the article is referenced. Author's current role: not verified |
| Retool | Post by Peter Johnston, published 2021-02-24: a 2 minute outage from a runaway migration, then `statement_timeout` set to 2 minutes as a safety net; Retool ships migrations to on-premise customers it cannot access. | https://retool.com/blog/running-safe-database-migrations-using-postgres | Page live but 2021. Reference only as a published article. Who owns migrations there today: not verified. LinkedIn activity of all contacts: not verified (not opened, login wall) |

Dropped: nothing. Retool is kept as the weakest account (stale), flagged for the founder to drop if no current contact is found.

## Account 1: Defacto (contact: engineering, Julien Gilli named as post author; current role not verified)

Subject options (lowercase, under 6 words):
1. lock risk before merge
2. your 100 migration retries
3. question on your migrations post

**Email 1 (77 words, counted with opt out line)**
> Hi Julien, I read your September 2025 post on schema migrations. One detail stuck: failed migrations retry up to 100 times after a lock timeout. Do you see a change's lock risk before merge, or only once retries start? I'm Maya, founder of Lattice, an open-source Go CLI that runs a migration in a shadow copy and reports lock risk and duration. Open to a 20 minute call? Not relevant? Tell me and I won't write again.

**Follow-up 1 (day 3 to 4)**
> Hi Julien, one more thought on your post. You listed concurrent index creation as the confusing part (it cannot run inside a transaction and takes unpredictable time). That is the case I would want a duration estimate for. If useful, I can send a short note on how Lattice's shadow run estimates it, no call needed. Maya, Lattice.

**Follow-up 2 (day 8 to 10, break-up)**
> Hi Julien, I will stop here so I do not clutter your inbox. If lock risk at review time ever becomes a topic, I am at the address on this email. Thanks for writing the post. Maya, Lattice.

**LinkedIn variant (41 words; use only if the founder finds the person actually posting publicly; activity not verified)**
> Hi Julien, I'm Maya, I build Lattice, an open-source migration CLI. Your Defacto post on lock timeouts and retries was a useful read. I'm curious whether you see lock risk at review time. Happy to compare notes, no pitch.

## Account 2: GoCardless (contact: database or platform engineering; Chris Sinjakli is the post author, current role not verified)

Subject options:
1. the 15 second foreign key
2. lock risk at review time
3. question on your postgres post

**Email 1 (79 words, counted with opt out line)**
> Hi Chris, your write-up of the 15 seconds of API downtime from a foreign key migration is a good one. The ALTER was fast; waiting for a lock on a busy referenced table caused the outage. Could a lock report at review time have flagged that table? I'm Maya, founder of Lattice, an open-source Go CLI that does shadow runs and lock risk reports. Open to a 20 minute call? Not relevant? Tell me and I won't write again.

**Follow-up 1 (day 3 to 4)**
> Hi Chris, a question rather than a pitch: after that incident, did you add any review-time check for locks on referenced tables, or does it rely on lock_timeout and splitting changes (both in your post)? Maya, Lattice (open-source migration CLI).

**Follow-up 2 (day 8 to 10, break-up)**
> Hi Chris, closing the loop. No reply is fine; I will not write again. If you ever want a second opinion on a risky migration, a shadow run on a copy of your schema is the offer. Maya, Lattice.

**Community variant (not drafted)**
> No public community thread or active profile was opened for this account, so no variant is written. Fallback: skip rather than guess a channel. The 3 touches are the email sequence.

## Account 3: Retool (contact: whoever owns database tooling today; name not verified)

Subject options:
1. migrations on customer databases
2. after the statement_timeout post
3. lock risk before merge

**Email 1 (75 words, counted with opt out line)**
> Hello, I read the Retool engineering post on safe Postgres migrations (published February 2021). It ends with statement_timeout as the safety net after a rewrite blocked a key table. Is that still your main guard, or do reviewers see lock risk before merge? I'm Maya, founder of Lattice, an open-source Go CLI that runs migrations in a shadow copy first. Open to a 20 minute call? Not relevant? Tell me and I won't write again.

**Follow-up 1 (day 3 to 4)**
> Hello, your post says you ship migrations to on-premise customers whose databases you cannot see. That seems like the hardest version of this problem. If you have a view on what a pre-flight lock report would need to show for that case, I would value two lines. Maya, Lattice.

**Follow-up 2 (day 8 to 10, break-up)**
> Hello, last note from me. If migrations are not a priority now, ignore this and I will not follow up. Thanks for the clear write-up. Maya, Lattice.

**LinkedIn variant (not drafted):** no person confirmed active; contact name not verified. Skip.

## Sending guide
- Send 20 to 30 per day maximum, from Maya's own domain address, individually, after finding each address on the company's public pages (never guess or buy lists).
- Check bounces after the first 10 sends. If more than a couple bounce, stop and fix the addresses.
- Stop the sequence for a person the moment they reply, or opt out. Remove them from follow-ups.
- Re-open each signal URL the day you send. Drop any whose page changed.
- Every message already identifies the sender and says the sender builds Lattice. Do not add urgency or fake "re:" subjects.
- Opt out wording used in email 1: "Not relevant? Tell me and I won't write again." Keep it in follow-ups if sent as separate threads.

## Reply handling (draft answers)

| Likely reply | Draft answer |
|---|---|
| Not now | "Understood, thanks for replying. I will not follow up. If a migration incident or a 1.0 upgrade of your tooling comes up later, I am easy to find." Mark do-not-contact until a date they give. |
| Who are you? | "Fair question. I'm Maya, one of three people building Lattice, an open-source Go CLI for safe database migrations (shadow run, lock risk report, auto rollback). I wrote to you because of your public post on migrations, linked in my first email. No obligation." |
| Send info | "Sure. One page: what shadow run does, the supported databases (PostgreSQL, MySQL; SQLite beta) and how to try it on a copy of your schema. If you tell me your database and version, I will point you at the exact steps." |
| Wrong person | "Thanks, and sorry for the miss. Who owns database tooling or platform at your company? I will only write to them once and mention you pointed me." Only mention the referrer if they agreed. |
| We use X (for example Alembic or Flyway) | "Makes sense, X is common. Lattice does not replace your schema files; the question is whether you see lock risk and duration before merge. If not, a shadow run on a copy of your schema is the 20 minute demo." Do not describe X's weaknesses: not verified in this run. |

## Metrics sheet

| Metric | Definition | Week 1 value |
|---|---|---|
| Sent | emails sent, per day and total | not run |
| Replies | any reply, including no | not run |
| Positive replies | wants a call or info | not run |
| Booked | calls on calendar | not run |

Rule: if positive reply rate is under about 5 percent after 40 or more sends, change one thing at a time: first the opening observation (is it specific and recent?), then the ask (offer a written note instead of a call), then the target role. Do not change all three. Sample note: none of this was sent; sample sizes here are three accounts only.

## Assumptions and open items
- Contact emails, current roles and LinkedIn activity were not verified.
- Competitor tools (Alembic, Squawk) are mentioned only as the Defacto post describes them.
- The product is fictional, so these drafts are not to be sent.
