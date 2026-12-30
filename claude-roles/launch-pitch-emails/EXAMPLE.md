# Example run: Pitch Emails

A recorded run of `/launch-pitch-emails` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the pitch emails for the Lattice 1.0 launch. Use the press list we just built. We have no embargo plan, so pitch for launch-day publication. Do not invent proof we do not have.

## The result

# Pitch emails: Lattice 1.0 "shadow run" (2026-12-29)

Product facts are sample data (Lattice is fictional). Facts about each recipient come from the pieces re-opened and read in this run. Nothing has been sent. Launch: 2027-03-10 (Wednesday), no embargo, so every pitch is for launch-day publication and says so.

## Hook per target

Shared news (from the sample brief only): Lattice 1.0 adds a "shadow run": it runs a PostgreSQL or MySQL migration in a shadow copy, reports lock risk and estimated duration, then applies it with automatic rollback if checks fail. Open source core, Apache-2.0, single Go binary. No benchmark or demo result was supplied, so no email claims a measured result.

| Target | Piece re-opened (date) | Detail used | What the piece did not cover (how checked) | Hook for their audience |
|---|---|---|---|---|
| Peter Cooper (Go Weekly, Postgres Weekly) | https://golangweekly.com/issues/629 (18 Dec 2026) and https://postgresweekly.com/issues/678 (16 Dec 2026) | Go Weekly looked back at the top Go tools of 2026 and flagged two AI SDKs adding 75 MB to a Go binary | I searched both issues' text for "migrat", "schema" and "shadow": no hits, so no database migration tool appeared in either | New capability that fits both lists: an open source Go tool that shows how long a Postgres table stays locked before you ship |
| Adam Stacoviak (Changelog) | https://changelog.com/podcast/684 (published 25 Aug 2026) | Show notes: agents shipping schema changes through deploy requests, and whether to open source Neki | Searched the notes: they cover PlanetScale's hosted flow, nothing on an open source migration safety tool from a small team | Unusual open source story: what stays open when the product is a safety tool |
| David Mytton (Console) | https://console.dev/ (issue of 17 Dec 2026) | Reviews of GPUI Kit and Sprites 2, with a "what we don't like" line (Sprites 2: US Virginia region only) | Searched the page: no database or migration tool in that issue | New capability, self-serve and open source, with honest trade-offs (SQLite is beta) |
| Jeremy Schneider (Ardent Performance Computing) | https://ardentperf.com/2026/03/25/database-schema-migrations-in-2026-survey (25 Mar 2026) | Three categories of tool (app frameworks, DB-agnostic, DB-specific) and a Mattermost `--dry-run` flag | The survey shows how migrations are triggered; I searched it for lock-risk or duration estimates before running and found none | A gap in a survey he invites corrections to: pre-flight lock and duration reports |
| Sean Lobjoit | https://www.seanlobjoit.com/posts/2026-05-25-your-database-schema-is-not-zero-downtime (25 May 2026) | ALTER TABLE ... ADD COLUMN ... NOT NULL DEFAULT on a 50-million-row Postgres table takes an ACCESS EXCLUSIVE lock and queues every query behind it; mentions gh-ost style shadow tables | It gives "seconds to minutes depending on the operation" but no way to know the window before deploying | Counterpoint plus capability: try his own example on a shadow copy |
| Kousigan A | https://www.kousigan.com/blog/ai-generated-database-migrations (17 Oct 2026, updated 24 Dec 2026) | Part 17 of the AI-Assisted Engineering series: review table for agent-written migrations, locks, rollbacks, production kept out of the agent's reach | Searched for "rehears", "copy of production", "estimate": no hits, so trying the migration on a copy is not in the review table | Shadow run as an extra review step for agent-written migrations |

Not emailed, with reasons: Postgres FM takes suggestions through a Google doc and social messages (a short text for that doc is under Open items, not an email); Haki Benita's latest pieces (partition pruning, row locks with joins) give no real hook for a migration tool, so no pitch. Postgres Weekly shares an editor with Go Weekly, so Peter Cooper gets one email, not two.

## Emails

Sender line in every email: `[Founder name], founder, Lattice` (name not supplied, see Open items). Demo and sample-report links are `[to be supplied]`.

### 1. Peter Cooper, editor@cooperpress.com (route: https://cooperpress.com/contact)

Subject options (sent subject is the first): 
1. Open source Go tool: lock risk for Postgres migrations
2. A Go binary that previews Postgres lock time
3. Lattice 1.0: shadow runs for Postgres and MySQL

Body:

Hi Peter,

Your 18 Dec Go Weekly looked back at the top Go tools of 2026 and flagged two AI SDKs adding 75 MB to a binary. I did not see a database migration tool in that issue or in Postgres Weekly's 16 Dec one.

Lattice 1.0 is an Apache-2.0 Go tool, one binary. It runs a Postgres or MySQL migration in a shadow copy and reports lock risk and estimated duration before applying it, with automatic rollback if checks fail. It ships 10 March 2027.

Repo: github.com/lattice-sample/lattice. Demo: [to be supplied].

It suits both your Go and Postgres readers. I can offer an early build or a call before launch.

[Founder name], founder, Lattice

### 2. Adam Stacoviak, editors@changelog.com (route: https://changelog.com/contact, "everything else")

Subject options:
1. Open core from three people: what we kept open
2. What a 3-person team opens up in a safety tool
3. Episode idea: open sourcing a migration safety tool

Body:

Hi Adam,

Episode 684 with Sam Lambert covered agents shipping schema changes through deploy requests, and whether to open source Neki. We are three people building the other side of that question.

Lattice is an Apache-2.0 Go migration tool. The safety checks are open; hosted dashboards, approvals and audit log are the paid Lattice Cloud. Version 1.0 lands 10 March 2027 with a shadow run that previews lock risk before a migration touches production.

This is an episode idea about the open-versus-paid line, not a product plug. Happy to talk any time before or after launch.

[Founder name], founder, Lattice

### 3. David Mytton, hello@console.dev (route: https://console.dev/about)

Subject options:
1. Self-serve Go tool previews Postgres lock risk
2. Lattice 1.0: preview migration locks, open source
3. Review request: open source migration shadow runs

Body:

Hi David,

Your 17 Dec issue paired GPUI Kit and Sprites 2 with a plain "what we don't like", such as Sprites 2 being US Virginia only. I saw no database tooling in it.

Lattice 1.0 (10 March 2027) is an open source, self-serve Go binary for PostgreSQL and MySQL migrations. A shadow run executes the migration on a copy and shows lock risk and estimated duration before it applies, rolling back automatically if checks fail.

Limits we would state ourselves: SQLite support is beta, and users report about 25 minutes to a first successful run today.

Early build available for review.

[Founder name], founder, Lattice

### 4. Jeremy Schneider, schneider@ardentperf.com (route: https://ardentperf.com/about/; the phone number on that page is not used)

Subject options:
1. Gap in the schema migration survey: pre-flight locks
2. Feedback wanted: DB-agnostic tool with shadow runs
3. A migration tool that reports lock time up front

Body:

Hi Jeremy,

Your 25 March survey sorts schema tools into app frameworks, DB-agnostic and DB-specific, and notes Mattermost's `--dry-run`. I could not find anything in it about estimating lock impact or duration before a migration runs.

We build Lattice, an Apache-2.0 Go tool in your DB-agnostic category (PostgreSQL, MySQL). Version 1.0 on 10 March 2027 adds a shadow run: the migration executes on a copy and reports lock risk and estimated duration.

I would value your read on the method, including where it is wrong. An early build is yours on request.

[Founder name], founder, Lattice

### 5. Sean Lobjoit, sean@perpetualsquared.com (route: https://www.seanlobjoit.com/contact)

Subject options:
1. Your 50M-row ALTER TABLE, tried on a shadow copy
2. Know the lock window before you deploy
3. Test your zero-downtime post on a shadow run

Body:

Hi Sean,

Your 25 May post showed ALTER TABLE ... ADD COLUMN ... NOT NULL DEFAULT taking an ACCESS EXCLUSIVE lock on a 50-million-row Postgres table, with every query queuing behind it. It stops at "seconds to minutes depending on the operation", with no way to know the window beforehand.

Lattice 1.0 (Apache-2.0, Go, launching 10 March 2027) runs a migration in a shadow copy and reports lock risk and estimated duration before applying it, with automatic rollback.

I would like to run your example through an early build and send you whatever it reports, good or bad.

[Founder name], founder, Lattice

### 6. Kousigan A, contact@kousigan.com (route: https://www.kousigan.com/about/, "email works best")

Subject options:
1. Shadow run for reviewing agent-written migrations
2. Try AI-written migrations on a copy first
3. An extra check for your migration review table

Body:

Hi Kousigan,

Part 17 of your AI-Assisted Engineering series (17 Oct, updated 24 Dec) tells reviewers to keep production out of the agent's reach and check locks and rollbacks by hand. I did not find a step for trying the migration on a copy first.

Lattice 1.0 is an open source Go tool (Apache-2.0, PostgreSQL and MySQL, launching 10 March 2027). Its shadow run executes a migration on a copy and reports lock risk and estimated duration.

You would keep full editorial control. I can send an early build if useful for a future update.

[Founder name], founder, Lattice

## Follow-up (one per recipient, at most)

Send once, 4 to 5 days after the first email, only if there was no reply. Then stop. Template (30 words before the new value is filled in; keep the filled text at 50 words or fewer), the bracket is the new value for that person:

Hi [first name], one addition to my note on [date]: [new value]. If it is not a fit, no problem and no further emails from me on this.

[Founder name]

New value per target: Cooper: a sample shadow-run report `[to be supplied]`. Stacoviak: the repo link and the day the repo goes public `[to be supplied]`. Mytton: a self-serve test project `[to be supplied]`. Schneider: the method note (how lock risk is estimated) `[to be supplied, from engineering]`. Lobjoit: the result of running his example, only if it was run `[not run]`. Kousigan: a one-page prompt-plus-shadow-run review step `[to be supplied]`.

## Decline and thank-you replies

Reply to a decline (36 words): "Thanks for letting me know, and for reading. I will not follow up on this one. If a later release suits your readers, I would be glad to share it, but only if you say so."

Thank-you after coverage (44 words): "Thank you for covering Lattice. I have shared your piece on our own channels with a link and no edits. If readers raise questions, I will answer them in your comments. If anything is factually wrong, tell me and I will help fix it."

## Attachments list (fact sheet)

- Product one-pager (what Lattice is, what is new in 1.0, licence, supported databases, SQLite beta) `[to be supplied]`
- Logo files `[to be supplied]`
- Screenshots of the shadow run report `[to be supplied]`
- Link to the demo video `[to be supplied]`
- Contact: `[Founder name]`, `[email]`, availability `[to be supplied]`
- Approved founder quote: none supplied, so none is included
- Repo: github.com/lattice-sample/lattice and site lattice-sample.example (both fictional sample addresses)

## Send plan (counted from launch 2027-03-10, the date in the signups CSV)

- Wed 2027-02-24: send emails 1 to 6, each from the founder, one per recipient, individually. They state launch-day publication and offer early builds. No "exclusive" is offered.
- Mon 2027-03-01 (5 days later): one follow-up each, only to non-repliers. No second follow-up.
- Wed 2027-03-10: launch. Send the thank-you note only to people who publish.
- Cooperpress newsletters return after the holidays on 6 Jan (Postgres Weekly) and 8 Jan (Go Weekly) 2027; both are weekly, so a 2 week lead time fits.
- Note: the brief says "six weeks", but 2026-12-29 is about 10 weeks before 2027-03-10. If the real date is six weeks away, shift every date above to launch minus 14 days (pitch) and minus 9 days (follow-up).

## Open items

1. Spokesperson name, email, availability (placeholders used).
2. Demo link, sample report, screenshots, logo, one-pager (all `[to be supplied]`).
3. Permission: no customer or design partner is named in any email. The sample supporter notes name people (for example Dana Okoye, Marcus Lind); none is mentioned here, and naming any of them would need their permission first.
4. Any number beyond the sample brief (benchmarks, speed claims) is deliberately absent. 25 minutes to first run is a sample number cited in email 3 as a limit.
5. Postgres FM suggestion text for the Google doc linked from https://postgres.fm/ (not an email): "Episode idea: how to estimate lock risk and duration of a DDL change on a copy before running it. Context: Lattice 1.0 launches 10 March 2027, open source. [Founder name]". Postgres FM's own Dec 2026 "Cliffs and Walls" episode (https://postgres.fm/episodes/cliffs-and-walls) covers locks and cliffs, which is why the topic fits.
6. Email 3 states a sample figure ("about 25 minutes") as a user report; confirm the user wants to disclose it before sending.
