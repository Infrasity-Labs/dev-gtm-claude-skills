# Example run: Founder Posts

A recorded run of `/gtm-founder-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I have nothing to say on LinkedIn and no time. Write my posts for this week from what actually happened. I want booked conversations with heads of platform, not likes. Do not name customers.

## The result

# Founder posts, week of 2026-12-29

Product and customers are FICTIONAL (sample files). Voice: plain, first person, short sentences (no samples were given). Channels assumed: LinkedIn and X. Goal: booked conversations. No customer is named. Numbers marked 'confirm' come from sample data.

## 1. Ten post seeds (5 types)

| # | Type | Seed and source | Status |
|---|---|---|---|
| 1 | Build log | Shadow run for 1.0, six weeks out (brief) | chosen as post 1 |
| 2 | Build log | Blog has 14 posts but docs traffic is 5,200 visits a month with 310 signups and 42 activated (brief, sample numbers): what we will change first | not chosen: needs the founder's view on what changed |
| 3 | Lesson from a mistake | Quickstart takes 25 minutes (brief) | chosen as post 2 |
| 4 | Lesson from a mistake | Only 42 of 310 signups activated last month (brief, sample): we counted visits, not first successful runs | not chosen: the 'we counted visits' part is not in the input, would be invented |
| 5 | Customer insight | Eleven minute index lock and invisible lock risk (transcript) | chosen as post 3 |
| 6 | Customer insight | A pilot at 600 USD flat can be approved on a team card; the real gate is a one page security note (transcript) | not chosen: customer in an open deal, needs approval |
| 7 | Technical explanation | Lock queue and lock_timeout retry (this week's local run) | chosen as post 4 |
| 8 | Technical explanation | SET NOT NULL scans the whole table under a strong lock unless a CHECK already proves it (https://atlasgo.io/guides/postgres/table-locks, opened, not our own experience) | not chosen: cited from another page, not our event |
| 9 | Strong opinion | Checklists are not a safety system (transcript) | chosen as post 5 |
| 10 | Strong opinion | Open source core plus a paid cloud: where we draw the line (brief: Apache-2.0 core, Cloud 40 USD per seat per month) | not chosen: the reasoning for the line is not in the input; ask the founder |

ICP check for chosen five: each is about migrations, lock risk or onboarding, which a head of platform or backend engineer would stop on.

## 2. The five posts

### Post 1 (Monday): Build log

Source event: `product-brief.md`: next launch Lattice 1.0 in six weeks with a new shadow run feature; 11 design partners (sample).

Hook (12 words): Lattice 1.0 is six weeks out. Here is what is in it.

Body (121 words):

```
Lattice 1.0 is six weeks out.

The headline feature is shadow run. Before a migration touches your database, Lattice plans it, runs it in a shadow copy, and shows you the lock risk and the estimated duration. If checks fail when it is applied, it rolls back by itself.

Why this one first: reviewers read SQL, but SQL does not tell you how long a table will be locked.

We have 11 design partners using the current version (sample number, confirm before posting). Their feedback decided the order of the 1.0 work.

I will post what breaks as we go, not only what works.

If you run migrations on a production database today, what do you check before you merge one?
```

Short version for X (238 characters):

```
Lattice 1.0 is six weeks out. Headline feature: shadow run. We run your migration on a shadow copy and show lock risk and estimated duration before anything touches prod. If you run prod migrations, what do you check before you merge one?
```

### Post 2 (Tuesday): Lesson from a mistake

Source event: `product-brief.md`: quickstart in docs is install, init, write migration, run; users report 25 minutes to a first successful run.

Hook (9 words): Our quickstart takes 25 minutes. That is our bug.

Body (115 words):

```
Our quickstart takes 25 minutes to a first successful run.

That is not a user problem. The steps are four: install, init, write a migration, run. Users tell us it takes about 25 minutes (a number from user reports, confirm the exact figure before posting).

If a tool for safe migrations takes half an hour to try once, most people will not try it twice.

So this month I am timing the quickstart myself, step by step, on a clean machine, and publishing the result in the docs.

I would rather show you a slow number and fix it than describe it as "quick".

If you tried Lattice and gave up, which step lost you?
```

Short version for X (246 characters):

```
Our quickstart takes about 25 minutes to a first successful run (user reports). That is our bug, not yours. This month I am timing it step by step on a clean machine and fixing the slowest step. If you tried Lattice and quit, which step lost you?
```

### Post 3 (Wednesday): Customer insight (anonymised)

Source event: `sales-call-transcript.md`: first discovery call, head of platform at a 140 engineer company; index build held a lock for eleven minutes; reviewer could not see lock risk; checklist skipped. Customer not named (no approval).

Hook (12 words): A migration locked a table for eleven minutes. The reviewer saw nothing.

Body (124 words):

```
A platform lead told me about a bad night.

An index build on a busy table held a lock for eleven minutes. Checkout was degraded. Four engineers and the lead rolled it back by hand.

The part that stuck with me: the reviewer had read the SQL. Nothing in the SQL showed the lock risk.

They added a checklist afterwards. People skip it.

The company is not named here. The story is shared with the shape of the incident only (confirm with the person before posting, even anonymised).

I think the lesson is that risk you cannot see in a diff will not be reviewed, however good the reviewers are.

How does your team find out how long a migration will lock a table?
```

Short version for X (227 characters):

```
A platform lead told me an index build held a lock for eleven minutes and degraded checkout. The reviewer had read the SQL. Nothing in it showed the lock risk. How does your team find out how long a migration will lock a table?
```

### Post 4 (Thursday): Technical explanation

Source event: Our run this week: lock_timeout retry script on local PostgreSQL 14.19, 100,000 row table (see gtm-technical-blogs test record). Mechanism also described at https://xata.io/blog/migrations-and-exclusive-locks (opened).

Hook (11 words): Your fast ALTER TABLE can block every read. Here is why.

Body (123 words):

```
Your fast ALTER TABLE can block every read on the table.

The statement needs an exclusive lock. If an old transaction touched the table, the statement waits. While it waits, every new query queues behind it, even a plain SELECT.

The fix is to make the migration give up quickly and retry:

SET lock_timeout = '200ms';
ALTER TABLE orders ADD COLUMN note text;

I ran this in a loop on a local PostgreSQL 14.19 with a transaction left open on a 100,000 row table. It timed out six times and applied on the seventh. Plain queries stayed between 50 and 105 ms. One laptop, one run.

Pick a wait well under your request timeout.

What lock_timeout do you use for migrations, if any?
```

Short version for X (258 characters):

```
A fast ALTER TABLE can block every read: it waits for an old transaction, and new queries queue behind it. Fix: SET lock_timeout = '200ms' and retry. On local PG 14.19 it failed 6 times, applied on the 7th, reads stayed 50 to 105 ms. What timeout do you use?
```

### Post 5 (Friday): Strong opinion

Source event: `sales-call-transcript.md`: after the incident the team added a checklist and 'people skip it'; they did not want another schema language (Atlas considered).

Hook (8 words): A migration checklist is not a safety system.

Body (115 words):

```
A migration checklist is not a safety system.

A platform lead told me they added one after a lock incident. People skip it. That is not laziness, it is how checklists work when the thing they check is invisible in a code review.

I think risky steps should be checked by a machine at the moment of the change: run the migration somewhere safe, measure the lock, and block the merge if it is bad.

I build a tool that does this, so weigh my opinion accordingly. But I would hold the same view without it: a human gut feel on two or three scary migrations a month does not scale.

Where would you disagree?
```

Short version for X (240 characters):

```
Opinion: a migration checklist is not a safety system. A platform lead told me theirs gets skipped. Risk you cannot see in a diff should be checked by a machine before merge. I build a tool for this, so weigh that. Where would you disagree?
```

## 3. Thread outline (best post: Post 4, the lock queue)

Chosen because it carries a command, a run anyone can repeat, and an honest limit. Thread of 6 posts:
1. Hook: "Your fast ALTER TABLE can block every read. Here is why, and a 200 ms fix." (promise: command plus what happened on a real run)
2. The queue: an old transaction holds the table, the ALTER waits for it, new queries wait behind the ALTER.
3. The fix: SET lock_timeout and retry, with the two line snippet.
4. What happened in the run: failed 6 times, applied on the 7th, plain queries 50 to 105 ms, PostgreSQL 14.19, one laptop, one run.
5. The catch: it does not make the migration faster; it finishes when the old transaction ends. CREATE INDEX CONCURRENTLY cannot sit in the same transaction string, use PGOPTIONS instead.
6. Close and disclosure: "I build Lattice, a migration tool. You do not need it for this." Question: what lock_timeout do you use?

## 4. Comment plan (genuine contributions; affiliation visible in the profile)

Rule: comment only where you have a real point. Profile bio states "Founder, Lattice". When the product is relevant, say so in one clause.

| Day | Three posts or accounts to comment on | Notes |
|---|---|---|
| Mon | (1) LinkedIn or X discussion of the Coroot SRE Lab ALTER TABLE lock article, https://coroot.com/sre-lab/postgres-alter-table-lock (article opened; whether a social thread exists was not checked); (2) a founder in your feed posting a dev-tool build log; (3) a platform engineer posting about an incident | items 2 and 3 are chosen at posting time, not verified |
| Tue | (1) discussion of the Xata lock queue article, https://xata.io/blog/migrations-and-exclusive-locks (opened, social thread not checked); (2) Atlas lock guide discussion, https://atlasgo.io/guides/postgres/table-locks (opened); (3) a Postgres community post about migrations | |
| Wed | three posts from heads of platform or engineering managers about change management | chosen at posting time |
| Thu | three posts about developer onboarding or docs quickstarts (relevant to post 2) | chosen at posting time |
| Fri | replies on your own posts first, then two peer posts | |

Drafted comment 1 (for the Coroot article discussion):
"The part I found most useful was the table comparing a 2 second lock_timeout with a 200 ms one. A much shorter wait cost them no down seconds in their lab. I tried a smaller version locally on PostgreSQL 14.19 (one laptop, one run, 100,000 rows): it timed out six times and applied on the seventh, while plain reads stayed between 50 and 105 ms. Disclosure: I build a migration tool (Lattice), so I think about this a lot. Question: how would you choose the timeout when the app's own request timeout is 30 seconds instead of 2?"

Drafted comment 2 (for the Xata article discussion):
"Agree that retry is the half PostgreSQL does not give you. One gotcha I hit when wrapping it in a shell script: CREATE INDEX CONCURRENTLY refuses to run in the same psql -c string as the SET, because that string is one transaction. Setting PGOPTIONS='-c lock_timeout=200ms' for that call worked on 14.19. Disclosure: I work on a migration tool (Lattice). Has anyone found a cleaner way?"

## 5. Schedule and measurement

Schedule: Post 1 Monday, post 2 Tuesday, post 3 Wednesday, post 4 Thursday (thread), post 5 Friday. Post in the morning of your buyers' time zone as a starting guess. Best times are not verified for this audience; test two time slots over four weeks and compare.

Measure: replies and conversations started (DMs, booked calls). Do not use likes as the goal.

## 6. Quality check (step 7)

- Post 1: "11 design partners" and "six weeks" come from the brief; marked confirm. No adjectives without proof removed: none left.
- Post 2: "25 minutes" is from user reports in the brief, marked confirm. The line "most people will not try it twice" is an opinion, not a number, and is kept as one.
- Post 3: anonymised; the number eleven and the team of five come from the transcript. Marked: confirm with the platform lead before posting, even anonymised. No company name, no engineer count (140) used.
- Post 4: all numbers (6 timeouts, 7th attempt, 50 to 105 ms, 100,000 rows, PostgreSQL 14.19) are from the run log. Single run, stated.
- Post 5: no numbers; the checklist and 'people skip it' come from the transcript.
- Numbers not in the input: none. Seeds 2, 4 and 10 were dropped because they would need details the input does not contain.
