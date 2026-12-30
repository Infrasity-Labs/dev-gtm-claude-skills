# Example run: Launch Thread

A recorded run of `/reddit-launch-thread` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 (FICTIONAL, see `product-brief.md`) ships in six weeks, on 2027-02-09, with the new "shadow run" feature. We have never posted on Reddit as a team. Plan the Reddit launch for the communities that allow it and write the post drafts. Do not post anything.

## The result

# Launch thread plan: Lattice 1.0 (release 2027-02-09), drafted 2026-12-29

Based on sample data for the product, release and accounts (FICTIONAL: Lattice, Tomas Eklund, Priya Raman). Subreddit rules were read as Wayback Machine snapshots because direct reddit.com fetches were blocked; snapshot dates are given and the rules may have changed since. Nothing has been posted or sent.

## 1. Venue table (rules evidence)
| Subreddit | Verdict | Evidence (snapshot) | Angle | Window | Mod status |
|-----------|---------|---------------------|-------|--------|------------|
| r/opensource | **Allowed**: standalone post with the "Promotional" flair, as long as it is not a link farm and the account is not drive-by | Rules 2, 6 and 8: "We encourage you to be proud of/promote your work to a degree", less than 10% of posts promotional, no drive-by posting, flair "Promotional is when you are sharing a project, yours or otherwise". https://web.archive.org/web/20260726134356/https://old.reddit.com/r/opensource/about/rules (2026-07-26) | Open-source license, honest open core vs hosted split, what 1.0 changes | Day 0, 2027-02-09, 15:00 to 19:00 UTC | Rules do not require permission. Courtesy modmail on day minus 21, wait for a reply before posting if mods answer |
| r/devops | **Allowed only in the weekly self promotion thread**, with disclosure at the top, self-contained, no blog funnel. A standalone post is not allowed | Rule 4: "Self promotion goes in the weekly self promotion thread. Any personal affiliation with a product or tool must be fully disclosed at the top of a post or comment." https://web.archive.org/web/20260716085836/https://old.reddit.com/r/devops/about/rules (2026-07-16). The thread's own page could not be read, so its pinned text is not verified | Pipeline safety: what to know before running an ALTER on a big table, and 1.0 as a tool for that | First weekly thread on or after Tuesday 2027-02-16 (day 7), after the r/opensource post | Rules allow it without permission. Modmail only for the separate AMA request |
| r/programming | **Dropped, bans it** | Rule 5 "No Product Promotion / I Made This Project Demo Posts": "r/programming is not a place to post your project, get feedback, ask for help, or promote your startup." Only technical write-ups where the write-up is the focus. https://web.archive.org/web/20260524044417/https://old.reddit.com/r/programming/about/rules (2026-05-24) | None | None | Do not post |
| r/selfhosted | **Dropped, off topic** | Rule 1: all posts must be about self-hosting; rule 2: promoted apps must be production ready and have docs. A migration CLI is not a self-hosted service. https://web.archive.org/web/2025/https://old.reddit.com/r/selfhosted/about/rules (rendered 2026-06-12) | None | None | Do not post |
| r/golang | **Hold, not verified.** Rules page could not be read in any snapshot | A public mod comment on a migration-tool post in this sub says the mod would generally remove it as "Not Related to Go" unless the conversation is about Go (https://web.archive.org/web/20241208121912/https://www.reddit.com/r/golang/comments/1btda6q/the_myth_of_down_migrations_introducing_atlas/ ). That is evidence of risk, not a rules verdict | No draft | None | Read the live rules by 2027-01-26, then modmail before any draft |
| r/PostgreSQL | **Hold, not verified.** Rules page could not be read in any snapshot | Home page snapshot (2026-07-04) shows posts flaired Tools, Projects and Feature, which is not a rule. https://web.archive.org/web/20260704075645/https://old.reddit.com/r/PostgreSQL/ | No draft | None | Read the live rules by 2027-01-26, then modmail |
| r/SQL | **Hold.** Rules read but silent on project posts, and silence is not permission | Rules list has no project or promotion rule (snapshot rendered 2026-08-26). https://web.archive.org/web/2025/https://old.reddit.com/r/SQL/about/rules | No draft | None | Ask the mods first |

Two venues get drafts. Posting accounts: u/tomas_lattice_sample for r/opensource (3 years old, 2,100 karma, Go and Postgres comments, one disclosed Lattice mention) and u/priya_lattice_sample for r/devops (14 months, 620 karma, no Lattice posts). Dana Okafor's account (2 months, 80 karma, no history in these subs) posts nowhere. Both accounts must take part in ordinary threads in the sub for a few weeks first (rule 6 of r/opensource bans drive-by posting).

## 2. Draft A: r/opensource (flair: Promotional), by Tomas Eklund

Angle (one sentence): an open-source (Apache-2.0) tool that tries your database migration on a copy before you run it, and an honest account of what is free and what is paid.

Title: "Maintainer here: Lattice 1.0, an Apache-2.0 tool for safer Postgres and MySQL schema migrations. What would make you trust it?"

Body:
> Disclosure: I am Tomas Eklund, co-founder and CTO of Lattice. The tool is open source under Apache-2.0; my company also sells a hosted add-on, Lattice Cloud (dashboards, approvals, audit log, 40 USD per seat per month). The core below is the free part.
>
> What it is: a single Go binary that plans a migration, runs it on a shadow copy of your database, shows the lock risk and an estimated duration, and then applies it, rolling back automatically if the checks fail.
>
> Problem: schema changes that hold a lock on a big table are hard to predict from the SQL alone.
>
> New in 1.0: the shadow run.
>
> Walkthrough (steps from our docs, exact commands to be pasted by Tomas from the real CLI before posting): 1. install the binary, 2. init in your repo, 3. write a migration, 4. plan it, 5. review the shadow run report (lock risk, estimated duration), 6. apply.
>
> Limits: PostgreSQL and MySQL are supported, SQLite is beta. The duration is an estimate from a copy, not a promise. First setup takes about 25 minutes today, which we think is too long. The free part is the Apache-2.0 core; the paid part is the hosted Lattice Cloud features (dashboards, approvals, audit log).
>
> Link: lattice-sample.example/docs/quickstart (UTM tagged, see section 6).
>
> Feedback wanted: is an open core plus a paid hosted add-on a split you would accept, and what would you need in the licence or repo to trust it?

## 3. Draft B: r/devops weekly self promotion thread comment, by Priya Raman

Angle (one sentence): before a big ALTER hits production, learn what lock it will take; 1.0 adds a way to test that on a copy.

Comment (self-contained, no blog link):
> Disclosure: I am Priya Raman, co-founder and lead maintainer of Lattice, an Apache-2.0 migration tool for PostgreSQL and MySQL. My company also sells a hosted product, Lattice Cloud, so I have a commercial interest.
>
> The question we are trying to answer in our 1.0 release (out since 9 Feb): can I find out how long and how blocking an ALTER will be before I run it in prod? The 1.0 shadow run applies the migration to a copy, reports lock risk and an estimated duration, then applies for real with automatic rollback if checks fail. The honest caveat: a copy does not reproduce production traffic, so treat the estimate as a guide.
>
> What it does not do: SQL Server and Oracle are not supported, SQLite is beta, and it does not make an old app version compatible with a new schema in a rolling deploy.
>
> Repo (Apache-2.0): github.com/lattice-sample/lattice
>
> Question for you: how do you decide today that an ALTER is safe on a large table, and where does that process break?

## 4. Distinctness check
A and B differ in venue angle (licence and open core trust versus operational safety in pipelines), account, format (post with flair versus a comment in a thread), the question asked, the limitations paragraph (A says 25 minute setup and the paid boundary, B says rolling deploy compatibility and the unreproducible production load) and the link (docs with UTM versus the repo).

## 5. Schedule (release day 0 = Tuesday 2027-02-09; today is 2026-12-29)
| Date | Day | Action |
|------|-----|--------|
| 2027-01-19 | minus 21 | Mod outreach: send the r/opensource courtesy modmail (draft A, ask if the mods want anything changed) and, separately, the r/devops AMA request (Mod Outreach skill). Both accounts start ordinary participation in each sub now |
| 2027-01-26 | minus 14 | Read the live rules of r/golang and r/PostgreSQL. If they allow release posts, add a distinct draft and send a modmail; otherwise they stay dropped |
| 2027-02-02 | minus 7 | Final drafts and tone check: no claims beyond the brief, limitations paragraph present, disclosure in the first line, exact CLI commands pasted from the real tool |
| 2027-02-09 | 0 | Post draft A in r/opensource at 15:00 UTC (inside the team's Tue to Thu 15:00 to 19:00 UTC window; the audience's best hour is not verified). Only if the mods have not objected |
| 2027-02-09 to 2027-02-11 | 0 to 2 | Answer every comment within 3 hours during 15:00 to 19:00 UTC, and first thing in the next window otherwise |
| 2027-02-12 | 3 | Write the first feedback summary and a changelog of fixes if any, and edit or reply in the r/opensource post only to add it (no new post) |
| 2027-02-16 | 7 | Post draft B in the first r/devops weekly self promotion thread on or after this Tuesday (check the live thread day and its pinned text first, 15:00 UTC). Second summary and changelog; log results in the Lead Tracker; decide whether to stop |

Venue posts are 7 days apart and each follows its sub's rules. The r/devops post is on a Tuesday because the team is only available Tuesday to Thursday 15:00 to 19:00 UTC.

## 6. Tracking link plan (Lead Tracker)
- r/opensource: https://lattice-sample.example/docs/quickstart?utm_source=reddit&utm_medium=social&utm_campaign=lattice-1-0&utm_content=r-opensource
- r/devops: the repo link is plain, with no UTM, because rule 4 asks for self-contained posts that do not funnel traffic. Count replies and repo stars only. Whether GitHub shows Reddit referrers is not verified in this run.
- The UTM domain is fictional. Log each post in `sample-reddit-log.csv` format.

## 7. Response plan for bugs and criticism (Follow-ups and Support Handoff)
- Bug report: thank them, ask for the version, database and a minimal case, link or open a GitHub issue, and reply with the status in the thread. Fix claims go into the day 3 and day 7 changelog.
- Criticism, including "this is an ad" or licence worries: acknowledge the point first, answer the fact, say what we do not know. Do not argue and never reply from another account.
- Competitor comparisons: use only official docs; say where the rival is stronger.
- Questions we cannot answer: "we do not know yet" and take it to the issue tracker.

## 8. Stop rule
If a post is removed, or the mods object or ask us to stop, stop in that venue at once. Thank them, ask what would have worked, record it in the Removal Log, and do not repost, edit-and-repost, or post from another account. Silence from mods where permission was requested means no post.

## 9. Do not
No asks for upvotes or comments from friends or staff, no crossposting the same text, no claims beyond the brief (for example no benchmark), no posting in r/programming, r/selfhosted or any hold venue.

## Not run, not verified
- The CLI commands in the walkthrough, the exact thread day in r/devops, and the best posting hour are not verified.
- r/golang and r/PostgreSQL rules were not readable.
- Two caveats in draft B (a copy does not reproduce production traffic, no help with old-app and new-schema compatibility) are the likely honest answers but are marked "needs team input" in the question prep; Tomas confirms them before posting. Release facts otherwise come only from the product brief.
