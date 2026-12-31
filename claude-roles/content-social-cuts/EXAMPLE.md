# Example run: Social Cuts

A recorded run of `/content-social-cuts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn our post "How to run a zero-downtime Postgres migration" into social posts for X and LinkedIn for the next two weeks. Company account and my own account. Plain voice, no hype. I will post them myself. Today is 2026-12-29.

## The result

# Social cuts for "How to run a zero-downtime Postgres migration"

Based on sample data: the post (draft-post.md), Lattice and all URLs on lattice-sample.example are FICTIONAL. Nothing was posted. Handles were not provided, so none appear. Channels assumed: X and LinkedIn, company and founder accounts.

## 1. Facts from the post (with source line)

Line numbers refer to draft-post.md.

| # | Fact | Line |
|---|---|---|
| F1 | `lattice init --db postgres://localhost/app` starts a project against a Postgres database | 10 |
| F2 | `lattice plan add_index.sql` plans the migration file | 11 |
| F3 | `lattice apply add_index.sql --safe` applies it | 12 |
| F4 | A plain CREATE INDEX blocks writes | 15 |
| F5 | Use CREATE INDEX CONCURRENTLY instead | 15 |
| F6 | The flow in the code block is three commands: init, plan, apply | 9 to 13 |

## 2. Held back (do not publish until the post is fixed)

| Line | Why held back |
|---|---|
| "Postgres 14 is the newest version, so this guide targets it." (line 7) | Stale. Postgres Weekly #678 (Dec 16, 2026) reports that Postgres 19 was released in November 2026 (https://postgresweekly.com/issues/678?layout=bare). |
| "The `--safe` flag is on by default." (line 15) | Contradicts the example, which passes `--safe` explicitly. Copy below only shows the command as written and makes no claim about the default. |
| "Lattice is the fastest migration tool available." (line 15) | Unsupported superlative, no benchmark in the post. |
| "Updated: never", link to `/docs/old-cli` (lines 5 and 17) | Looks abandoned; the doc link name suggests an old CLI. Fix before driving traffic. |

Recommendation: refresh the post, then run this schedule. Day 1 should not start before the post is corrected.

## 3. Six hooks

| ID | Type | Hook | Source fact | Used in |
|---|---|---|---|---|
| H1 | Failure story | "You ship a plain CREATE INDEX to a busy Postgres table. It blocks writes until it finishes." | F4 | X thread opener |
| H2 | Surprising number | "Three commands: init, plan, apply." (the post has no statistic, so the count of commands is used) | F6 | Code snippet card |
| H3 | Contrarian claim | "A plain CREATE INDEX does not belong in a production migration." | F4, F5 | X single 2 |
| H4 | One-line how-to | "Add an index without blocking writes: CREATE INDEX CONCURRENTLY." | F5 | X single 1 |
| H5 | Checklist | "Checklist before you add an index to a busy Postgres table" | F1 to F5 | LinkedIn post |
| H6 | Question | "Do you plan a migration before you run it, or read the SQL and hope?" | F2 | X single 3 |

## 4. Drafts

Counting rules: X limit 280, links count 23 each (https://docs.x.com/fundamentals/counting-characters). LinkedIn counted with spaces and line breaks (post limit 3,000 per https://www.supergrow.ai/blog/linkedin-character-limits, a third-party guide).

### X thread (company account, hook H1). Link in the last post.

**Hook post** (130 characters; facts: F4)

> You ship a plain CREATE INDEX to a busy Postgres table.
>
> It blocks writes until it finishes.
>
> The fix is one word. A short thread:

**Reply 1** (99 characters; facts: F4, F5)

> The rule from our guide: a plain CREATE INDEX blocks writes. Use CREATE INDEX CONCURRENTLY instead.

**Reply 2** (89 characters; facts: F1)

> Then run the change as three commands. First:
>
> lattice init --db postgres://localhost/app

**Reply 3** (73 characters; facts: F2)

> Second, plan the migration before you run it:
>
> lattice plan add_index.sql

**Reply 4** (72 characters; facts: F3, F6)

> Third, apply it:
>
> lattice apply add_index.sql --safe
>
> Init, plan, apply.

**Reply 5** (130 characters; facts: F1 to F6)

> The full walkthrough with the commands is here: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=x&utm_medium=social&utm_campaign=postgres-zero-downtime-migrations
>
> I work on Lattice, the open-source tool used in the post.

### Single X posts (founder account for 2 and 3, company account for 1). Founder posts add the disclosure in the text or profile.

**Single 1, H4 how-to** (164 characters)

> Add an index to a live Postgres table without blocking writes: use CREATE INDEX CONCURRENTLY, not a plain CREATE INDEX.
>
> Steps and commands: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=x&utm_medium=social&utm_campaign=postgres-zero-downtime-migrations

**Single 2, H3 contrarian** (162 characters)

> Hot take: a plain CREATE INDEX does not belong in a production migration. It blocks writes. Use CREATE INDEX CONCURRENTLY.
>
> How we run it: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=x&utm_medium=social&utm_campaign=postgres-zero-downtime-migrations

**Single 3, H6 question** (149 characters)

> Do you plan a migration before you run it, or read the SQL and hope?
>
> Our short guide uses three commands: init, plan, apply. https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=x&utm_medium=social&utm_campaign=postgres-zero-downtime-migrations

Founder disclosure line to append when the founder posts Single 2 or 3 (adds about 20 characters, still under 280): "I work on Lattice."

### Code snippet card (hook H2, image text, 104 characters of code)

```
lattice init --db postgres://localhost/app
lattice plan add_index.sql
lattice apply add_index.sql --safe
```

Caption (X, 34 characters, no link): "Three commands: init, plan, apply."

### LinkedIn post (founder account, hook H5), 905 characters (limit 900 to 1,300 per the skill; platform limit 3,000)

> Checklist before you add an index to a busy Postgres table:
>
> [ ] Use CREATE INDEX CONCURRENTLY, not a plain CREATE INDEX. A plain one blocks writes.
> [ ] Plan the migration before you run it.
> [ ] Apply the file you planned.
>
> The guide's argument starts there: a plain CREATE INDEX blocks writes, so use CREATE INDEX CONCURRENTLY instead. It then shows the rest as three commands with Lattice, the open-source migration tool I work on:
>
> lattice init --db postgres://localhost/app
> lattice plan add_index.sql
> lattice apply add_index.sql --safe
>
> Init, plan, apply. The guide uses one example file, add_index.sql, and takes it from init to apply, so you can follow along.
>
> If you have your own rule for index changes on hot tables, I would like to hear it. What do you check before you run one?
>
> Disclosure: I work on Lattice, so I am not a neutral reviewer. The guide is linked in the first comment.
>
> #Postgres

First comment (link, tracked): Guide with the full commands: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=linkedin&utm_medium=social&utm_campaign=postgres-zero-downtime-migrations

## 5. Tracked links

| Channel | Link |
|---|---|
| X (all posts) | https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=x&utm_medium=social&utm_campaign=postgres-zero-downtime-migrations |
| LinkedIn (first comment) | https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=linkedin&utm_medium=social&utm_campaign=postgres-zero-downtime-migrations |

Convention used: `utm_source=<channel>&utm_medium=social&utm_campaign=<post-slug>`, the skill default, since none was provided. If the same post is shared by company and founder, add `utm_content=company` or `utm_content=founder` to compare.

## 6. 14-day schedule (start on the first day after the post is fixed)

Times are hypotheses to test, not best practice. Pick one morning slot and one afternoon slot in the audience's main time zone, post at one per week in each, then measure clicks and replies per post and keep the better slot.

| Day | Channel | Cut | Time to test |
|---|---|---|---|
| 1 | X (company) | Thread, H1 | morning slot |
| 1 | LinkedIn (founder) | Checklist post, H5, link in first comment | afternoon slot |
| 3 | X (company) | Single 1, H4 | morning slot |
| 5 | X (company) and LinkedIn (company page) | Code card, H2 | afternoon slot |
| 7 | X (founder) | Single 2, H3 | morning slot |
| 9 | X (founder) | Single 3, H6 | afternoon slot |
| 11 | LinkedIn (founder) | Reply to the best comment with a short answer, no new link | any |
| 14 | X and LinkedIn | Review: clicks per post by UTM, replies, one-line summary of what to repeat. No new post required | n/a |

## 7. Disclosure rule

Company and founder posts are posted from the clearly named accounts. Founder posts say "I work on Lattice". Staff or partners who share must say so in the post ("I work at Lattice" or "partner of Lattice"). Nobody is asked to hide affiliation or to use another account.

## 8. Reply plan

- Who answers: the founder replies to LinkedIn comments and X replies on the founder account; the company account handles the thread.
- Target: first reply within 24 hours, working days.
- Technical questions get the exact doc link, not a pitch. Doc links to confirm before use: the post links `/docs/old-cli`, which is flagged above.
- If someone finds an error (for example the Postgres 14 line), thank them, fix the post, and reply with the fixed link.
- No likes, shares or comments requested. No more than two hashtags: only #Postgres is used.
