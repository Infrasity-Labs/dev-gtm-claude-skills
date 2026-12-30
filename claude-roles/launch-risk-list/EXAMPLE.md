# Example run: Risk List

A recorded run of `/launch-risk-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Run a pre-mortem on the Lattice 1.0 launch. What could go wrong, and do we have a plan if the site goes down? Give me a go or no-go checklist.

## The result

# Lattice 1.0 launch risk list (launch-plan/risk-list-2026-12-29.md)

Lattice facts are based on sample data (fictional). Rule and competitor claims cite pages opened during this run. No past incidents were supplied, so the register uses general launch patterns plus the sample facts. Roles: Launch lead (founder, decider), Engineering lead, Third teammate (names not given).

## Dependency list
1. Install command and release binaries (download host: not provided).
2. Quickstart in docs (25 minutes to a first successful run today, sample).
3. Signup flow for Lattice Cloud and the confirmation email (provider not provided).
4. Docs site and pricing page (40 USD per seat per month, 600 USD pilot, sample).
5. Shadow run demo recording (not yet made).
6. GitHub repository and README.
7. Show HN post (must be tryable) and an optional small Product Hunt listing.
8. Discord (140 members) and Gophers Slack presence of the contributor Priya Raman.
9. Third-party status: GitHub, the signup email provider, the hosting provider (all not provided).
10. People online for a 16-hour day: Launch lead, Engineering lead, Third teammate (three people).

## Pre-mortem: ten reasons the launch failed in 30 days
Product: (P1) quickstart too slow, (P2) install or shadow run fails on a platform or database version.
Infrastructure: (I1) traffic spike breaks docs, signup or downloads, (I2) confirmation emails not delivered.
Message: (M1) a comparison claim is challenged and is wrong, (M2) the Show HN is ignored or demoted as a version bump or landing page, (M3) a dismissive thread ("just use an existing tool") takes over, (M4) supporters are asked to upvote and the post is penalised.
People: (H1) the launch lead is unavailable or one person owns everything, (H2) community posts read as spam.

## Ranked risk register (likelihood and impact, 1 to 3; score = product)
| Rank | Risk | L | I | Score | Early warning | Mitigation (before) | Fallback (during) | Owner |
|---|---|---|---|---|---|---|---|---|
| 1 | P1: Quickstart takes 25 minutes (sample) so visitors do not reach a first successful run | 3 | 3 | 9 | Signups rise but "first successful run" events do not, within the first 4 hours; comments say "gave up" | Cut the quickstart and time it on a clean machine at L-14 and L-1; add a copy-paste path | Pin a "fast path" comment with the shortest commands; stop pushing new traffic until fixed | Engineering lead |
| 2 | P2: Install or shadow run fails on a platform (macOS, Linux arm64, Windows) or MySQL or PostgreSQL version | 2 | 3 | 6 | Issues titled "install fails" or "panic"; Discord reports in hour 1 | Run install and shadow run in a container per supported OS and DB before freeze | Pin a known-issues comment; hotfix release; tell Show HN thread honestly | Engineering lead |
| 3 | I1: Traffic spike hits docs, signup or download host (hosting not provided) | 2 | 3 | 6 | Response time on a page rises above a normal load; 5xx errors | Put docs and downloads behind a CDN or static host; load check the signup page at L-3 | Switch signup to a simple waitlist form; link GitHub releases directly | Engineering lead |
| 4 | M1: "Lattice is the only tool that shows lock risk" is challenged | 3 | 2 | 6 | First critical comment with a link to Atlas lint or another tool | Rewrite copy to claim only what Lattice does (shadow copy plus lock risk plus duration plus auto rollback), see Tests 3 and 4 | Reply with an accurate comparison and thanks; fix the copy at once | Launch lead |
| 5 | M2: Show HN seen as a version bump or landing page | 2 | 3 | 6 | Post has zero comments after 30 minutes and is not on the Show page | Frame as the new shadow run capability, link to something tryable, no signup wall (see Test 1) | Do not delete and repost (rules); engage in comments; share the repo link in Discord with new material | Launch lead |
| 6 | M3: Dismissive thread or competitor fans take over | 3 | 2 | 6 | Top comment is "why not Flyway / Atlas / Liquibase / Alembic" | Prepare a calm, accurate comparison table from Tests 3 and 4 | Answer with specifics and concede where others are better; no arguing | Launch lead |
| 7 | M4: Supporters are asked to upvote or comment, and the post is penalised | 2 | 3 | 6 | Sudden votes from accounts with no history; the post drops or shows [flagged] | Brief supporters: tell them it exists, ask for nothing on HN or Product Hunt (Test 2) | Stop all asks; email the platform if unsure (hn@ycombinator.com or hello@producthunt.com) | Launch lead |
| 8 | H1: Launch lead unavailable or one person owns everything | 2 | 3 | 6 | Comments unanswered for an hour on launch morning | Written shifts in the 16-hour day; a second person has the HN login plan | Engineering lead takes the thread, Third teammate takes Discord | Launch lead |
| 9 | I2: Confirmation emails not delivered | 2 | 2 | 4 | Signups without activation; "no email" in chat | Send a test to three mailbox providers at L-3 | Offer GitHub login or manual activation | Engineering lead |
| 10 | H2: Community posts read as spam | 2 | 2 | 4 | Moderator warning or deleted post | Disclose that we are the makers; read each community's rules (Test 6) | Apologise and stop posting there | Third teammate |

## Tests run and what they showed
1. Hacker News Show HN rules, opened https://news.ycombinator.com/showhn.html . Saw: "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough to be Show HNs. A major overhaul is probably ok." and "Please make it easy for users to try your thing out, ideally without barriers such as signups or emails." and "Don't post landing pages". Effect: M2 mitigation. Verdict: risk is real.
2. HN and Product Hunt vote rules, opened https://news.ycombinator.com/newsguidelines.html ("Don't solicit upvotes, comments, or submissions"), https://news.ycombinator.com/newsfaq.html ("We penalize or ban submissions, accounts, and sites that break this rule") and https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid ("Don't ask for upvotes", "Don't use fake or extra accounts", "Don't pay for upvotes or comments"). Effect: M4 mitigation. The HN guideline page also says "Please don't put generated text in HN posts" and "Please don't delete and repost", which changes how the Show HN text is written (by a person) and what the fallback can be.
3. Competitor claim check, Atlas, opened https://atlasgo.io/versioned/lint . Saw: "Run atlas migrate lint to catch destructive changes, breaking changes, and table locks". Effect: "only tool that shows lock risk" would be wrong or at least challengeable. This is a page check of what Atlas documents, not a test of Atlas.
4. Competitor claim check, Alembic, opened https://alembic.sqlalchemy.org/en/latest/offline.html . Saw: Alembic can "generate migrations as SQL scripts, instead of running them against the database" (offline mode). Effect: a "preview" claim is not unique. Flyway and Liquibase claims: not verified (the Flyway dry-run documentation URL tried did not contain a dry run description; the Liquibase pages opened were the docs home only).
5. Signup page response time. Lattice has no real signup page (sample), so Lattice: not tested. Method demonstration only, on a public page that says nothing about Lattice: `curl` three loads of https://atlasgo.io/ run at 2026-12-28T20:00Z (system clock) from the test machine: 200, total 0.217 s, 0.169 s, 0.577 s; time to first byte 0.137 s, 0.114 s, 0.460 s. This stand-in shows the method and the variance between loads (0.169 s to 0.577 s), not any result for Lattice.
6. Subreddit self-promotion rules: the Reddit rules pages (https://www.reddit.com/r/golang/about/rules and https://www.reddit.com/wiki/selfpromotion/) were blocked by bot protection. Not verified. Reddit is "out" in the brief, so no Reddit posting until the rules are read by a person.
7. Clean-machine install and quickstart run: not tested (Lattice is a fictional product and cannot be installed). The 25 minute figure is from the sample, not measured.
8. Product Hunt vote-ring detection specifics: the web page https://www.producthunt.com/ returned HTTP 403; only the Help Center article above was read. Detection methods: not verified.

## Go or no-go checklist (run at L-24 hours; decider: Launch lead, with Engineering lead holding a veto on items 1 to 3)
1. Did a teammate run the quickstart from a clean machine in 25 minutes or less? yes/no
2. Does install plus shadow run pass on every OS and database we list as supported? yes/no
3. Is the Show HN link tryable without a signup wall? yes/no
4. Does every launch copy claim about other tools match a page opened this week (Atlas, Alembic, Flyway, Liquibase)? yes/no
5. Is the Show HN text written by a person, not generated? yes/no
6. Is it clear in the supporter message that we do not ask for upvotes or comments? yes/no
7. Has the signup page been load checked and a test confirmation email received at three providers? yes/no
8. Are the 16-hour shifts written down with names and a handover time? yes/no
9. Are the hosting, signup email and GitHub status pages open and green? yes/no
10. Is the freeze (L-7) respected, with no unapproved copy changes since? yes/no

Any "no" on items 1 to 3 is a no-go and triggers the backup date from the date picker.

## Rule pages consulted (all opened)
- https://news.ycombinator.com/showhn.html
- https://news.ycombinator.com/newsguidelines.html
- https://news.ycombinator.com/newsfaq.html
- https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid
- Not opened (blocked): Reddit rules pages, https://www.producthunt.com/ .
