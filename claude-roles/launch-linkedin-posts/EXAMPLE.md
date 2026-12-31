# Example run: LinkedIn Posts

A recorded run of `/launch-linkedin-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the LinkedIn posts for Lattice 1.0 launch day, Wednesday 2027-03-10: the founder, the company page, and a few for the team. Our buyers are heads of platform and VPs of engineering. Don't make anything up.

## The result

# LinkedIn posts: Lattice 1.0 launch

Date: 2026-12-29 (sample run). Lattice, its team and its design partners are FICTIONAL; all product statements are based on sample data (`product-brief.md`, `founder-interview-answers.md`). Launch day: Wednesday 2027-03-10.

## Format notes and examples reviewed (pages opened 2026-12-29)
- Post limit: "Posts can contain up to 3,000 characters"; longer pieces go to an article. Source: https://www.linkedin.com/help/linkedin/answer/a528176
- The same page warns that excessive post creation or automation tools may reduce visibility, and that pages and members can restrict comments. Implication: no scheduling bots posting in volume, no automation of comments.
- Scheduling is supported in the composer. Source: https://www.linkedin.com/help/linkedin/answer/a1347212
- Where the "see more" cut falls: not verified (no help page I opened states a character count). The hooks below are kept to two short lines of about 150 characters in total.
- Examples (LinkedIn feed posts require a login, so I read public announcements by database tool vendors instead; no feed post was opened):
  - https://www.prisma.io/blog/prisma-orm-8 : leads with the news and the effort (14 months), thanks the people who filed issues, one visual per feature. Pattern to borrow: thank contributors by role, show the thing.
  - https://atlasgo.io/blog/2026/11/17/atlas-v1-4 : a bulleted list of what is in the release with a named command. Pattern to borrow: name the concrete capability; avoid its "excited to announce" opener.
  - https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl (dated 2025-09-30, older than "recent"): "Key Takeaways" bullets before the prose. Pattern to borrow: lead with the three things that matter. 
- Three real LinkedIn launch posts by developer tool founders: not verified.

## Founder post, version 1 (hook: the incident; link in the first comment)
```
A migration that looked harmless in code review took our checkout down for 11 minutes.

That was a Tuesday afternoon at a previous job. An index on a big table. It held a lock the whole time, and nobody in the review could have told us, because the SQL looked fine.

I built a script that diffed two schemas and printed warnings. Two colleagues used it for a month. It was the first version of Lattice.

Today we shipped Lattice 1.0, and the feature I care about is shadow run. Lattice plans your migration, runs it in a copy of the database, shows lock risk and estimated duration, and only then applies it, with automatic rollback if checks fail.

What it means for a platform team: the review question "will this lock?" gets an answer from a run instead of a guess.

Honest limits: it supports PostgreSQL and MySQL, SQLite is still in beta, and it does not make a bad migration good. It tells you what the migration will do.

We are three people with 11 design partners. The core is open source under Apache-2.0.

If you own migrations, run shadow run on a staging migration and tell me where it is wrong. Link in the first comment.
```


## Founder post, version 2 (hook: the question; link in the text)
```
Every migration review ends with the same question: "will this lock the table?"

Nobody can answer it by reading SQL. I learned that when an index migration took checkout down for 11 minutes at a previous job.

Lattice 1.0 changes how that review works. The new shadow run executes the migration in a copy, shows lock risk and estimated duration for each step, and then Lattice applies it with automatic rollback if a check fails.

For heads of platform, this is the part that matters: you can approve a migration from a result, not from a reviewer's confidence.

One of our design partners told me on a call that the dry run was the only reason their platform lead would approve migrations on Fridays.

Limits, so nobody is surprised: PostgreSQL and MySQL only, SQLite in beta. Shadow run does not fix a bad migration.

Lattice is open source (Apache-2.0), built by a team of three with 11 design partners: https://lattice-sample.example/?utm_source=linkedin&utm_medium=social&utm_campaign=lattice-1-0

I would like to hear where it breaks on your schemas.
```

Note on version 2: the design partner quote is paraphrased from the founder's notes, not named, and needs that partner's OK before publishing; drop that paragraph if not given.

## Company page post (neutral tone)
```
Lattice 1.0 is available. New: shadow run. Lattice runs your migration in a copy of the database, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail. Supports PostgreSQL and MySQL; SQLite is in beta. Open source under Apache-2.0. https://lattice-sample.example/?utm_source=linkedin&utm_medium=company&utm_campaign=lattice-1-0
```
Attach: video `lattice-launch-clip03-shadowrun-16x9.mp4` (25 s, burned-in captions; not recorded yet, see clip-cuts). Alt/description: "Terminal recording of a migration running in a copy of the database."

## Three employee posts (each: to be edited by the person in their words; different subject)
All three use only supplied facts. Bracketed prompts are for the person to fill with their own experience; nothing here is a quote from them.

1. Engineering (subject: how shadow run works). Draft outline: "[One sentence: the part of shadow run you built or reviewed.] The sequence is plan, run in a copy, report lock risk and estimated duration, apply, rollback if checks fail. [One thing that was harder than expected, in your words.] Supported: PostgreSQL and MySQL; SQLite in beta." Attach: a screenshot of the lock risk output (capture needed). To be edited by the person in their words.
2. Product (subject: the first 25 minutes). Draft outline: "Users told us it took about 25 minutes to get a first successful run with the quickstart. [What you changed or decided because of that, only if true.] [What you would still like to improve.]" Attach: none, or a before/after of the quickstart steps if they exist. To be edited by the person in their words.
3. Customer perspective (subject: building with 11 design partners). Draft outline: "[Something a design partner asked for that shipped in 1.0, without naming them unless they agreed.] Design partners asked for shadow run. [What you learned from the calls.]" Attach: none. To be edited by the person in their words.

## Design partner post outline (only for partners who agreed)
No design partner has confirmed they will post, so nothing is drafted for any named person. If a partner agrees (for example Dana Okoye, a sample design partner active on X; Marcus Lind does not use social media), send this outline and let them write it in their own words: what problem they had with migrations, how they use shadow run, one honest limit. Disclosure line to include when there is a business relationship: "Disclosure: we are a Lattice design partner." No metrics unless the partner supplies them.

## Comment plan
- Response window: reply to every comment within the first 3 hours (founder 08:30 to 11:30 PT, then check hourly until 18:00 PT).
- Seeded questions (the founder posts one as a first comment or a follow-up comment, not tagging anyone):
  1. "How does your team decide today whether a migration is safe to run on a Friday?"
  2. "What is the longest lock a migration has caused on your busiest table, and how did you find out?"
  3. "Which database should we support after PostgreSQL and MySQL?"
- Rules: no request for likes, no tagging anyone who has not agreed, no engagement pods, no automated comments.

## Schedule (audience assumed to be US-based engineering leaders; audience location not supplied)
| When (Pacific; UTC-8 if standard time, confirm in the scheduler) | Who | What |
|---|---|---|
| Wed 2027-03-10 08:30 (16:30 UTC) | Founder | Version 1 (use version 2 for the founder's second post on Thu 2027-03-11 if the first lands well; do not post both on one day) |
| Wed 08:45 | Company page | Company post with the clip |
| Wed 10:00 | Engineering | Own post |
| Wed 11:30 | Product | Own post |
| Wed 13:00 | Customer-facing | Own post |
| Thu 2027-03-11 09:00 | Founder | Version 2 |

Employee posts are staggered, not simultaneous, so the feed does not show duplicates. Alt text: clip and screenshots as noted above. No document or carousel is planned because no real asset exists.

## Checks
- Founder version 1: 1135 characters; version 2: 1058 characters (target 1,000 to 1,500, counted by script, including the URL). Company post: 370 characters (limit 700). All under LinkedIn's 3,000.
- Hooks: first two lines of each founder version are the hook (incident; question).
- Honest limit present in both founder versions (PostgreSQL and MySQL only, SQLite beta, does not fix a bad migration).
- Media: company post attaches the clip; employee posts say what to attach; no document or carousel.
- No post asks for likes; no one is tagged; no metric beyond the sample counts (11 design partners, team of three).
- Link tested: not tested (fictional domain). Hook version 1 uses 'first comment' for the link; place it before posting.
