# Example run: Product Hunt Kit

A recorded run of `/cmo-product-hunt-kit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We decided Product Hunt is one of our launch channels for Lattice 1.0 (launch day Tuesday 2027-02-09, from our launch plan). Prepare the whole Product Hunt kit: listing copy, gallery, maker comment, how we ask people to look at it, and the replies and schedule for launch day.

## The result

# Product Hunt kit: Lattice 1.0 (shadow run)

Prepared 2026-12-29 for a launch on Tuesday 2027-02-09. Lattice facts are FICTIONAL sample data (product brief, README sample, quickstart sample). The repo, site and any demo output do not exist, so nothing below was produced by running Lattice. Anything that must come from a real run is marked "capture from a real run".

## Rules read (URLs)

Opened on 2026-12-29 (the help pages are dated 1 to 2 November 2026). The main www.producthunt.com pages (/launch, /community/guidelines and product pages) returned HTTP 403 from Cloudflare for automated reading, so those were not read and no bypass was attempted. Re-read the Community Guidelines by hand on 2027-02-02.

- https://help.producthunt.com/en/collections/19793093-launch-guide (index of 8 articles)
- https://help.producthunt.com/en/articles/17734306-1-how-product-hunt-works
- https://help.producthunt.com/en/articles/17734341-2-what-kind-of-products-get-featured
- https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date
- https://help.producthunt.com/en/articles/17834537-4-build-your-product-page
- https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid
- https://help.producthunt.com/en/articles/17734397-6-what-to-do-during-and-after-your-launch
- https://help.producthunt.com/en/articles/17734411-7-relaunch-your-product
- https://help.producthunt.com/en/articles/17734646-8-launch-faq-and-myths
- https://help.producthunt.com/en/articles/479557-how-to-post-a-product

Rules that shape this kit:
- Upvotes: "Never ask for upvotes." Do not run anything that requires or rewards upvotes. Do not pay for upvotes or comments, do not use fake or extra accounts, no mass DMs or scraped lists. Ask for feedback, comments and help spreading the word (article 5).
- Accounts: personal accounts only. Company and brand accounts cannot submit or comment. Co-makers use their own accounts. Submitting needs a verified email (articles 1 and 8).
- Limits: name up to 40 characters, tagline up to 60, description up to 500, launch tags required (up to 3), logo 240x240 up to 2 MB, at least 1 gallery image (1270x760 recommended), first comment up to 5,000 characters, promo code optional (article 4).
- Timing: live at 12:01 AM Pacific Time on the scheduled date and runs the full day; schedule from tomorrow up to 30 days ahead, so the earliest date to schedule 2027-02-09 is 2027-01-10 (article 3). If the same link launched in the last two months a relaunch request is needed; Lattice has no prior launch (article 7, brief says no launch planned; confirm at scheduling time).
- Fit: a closed beta nobody can join is usually not a fit; the product must work in production, signup included (article 2).
- Featuring is an editorial decision and not guaranteed (articles 1 and 2).

## Peer launches (URLs)

Live launch pages were blocked (403), so these are Wayback Machine copies of the real launch pages, opened 2026-12-29. The snapshot text did not show gallery counts or maker comments, so those fields are "not verified". Patterns only, nothing copied.

| Launch (snapshot URL) | Tagline | Topics | Result shown | Notes |
|---|---|---|---|---|
| Upstash, http://web.archive.org/web/20220623134053/https://www.producthunt.com/posts/upstash | Serverless data platform for Redis and Kafka | Developer Tools, Data, Database | 418 upvotes, 22 comments, day rank #3, featured 2022-03-15 | Description says what it is, how it is priced and that it has a REST API, in short sentences. Gallery and maker comment: not verified. |
| Xata, http://web.archive.org/web/20221102212518/https://www.producthunt.com/posts/xata | The data platform for modern web applications | Web App, Developer Tools, Database | 282 upvotes, 79 comments, day rank #8, featured 2022-11-02 | 15 makers listed, hunted by Chris Messina (per the page). Description lists concrete features (SDK, branching with zero downtime migrations). Gallery and maker comment: not verified. |
| PlanetScale, http://web.archive.org/web/20210530143320/https://www.producthunt.com/posts/planetscale | The last database you'll ever need. Go from idea to IPO. | Developer Tools (+4 more topics not shown) | 337 upvotes, #4 Product of the Day 2021-05-18 | Description is a 3 bullet list of concrete capabilities. The tagline is hype; current guidance says to skip "the best" style claims. 7 makers listed. |
| Bytebase 2.0, http://web.archive.org/web/20230512012518/https://www.producthunt.com/posts/bytebase-2-0 | Database schema change and version control for developers | Productivity, Developer Tools, Database | 46 upvotes, 9 comments, day rank #27, featured 2023-05-11 | The closest category match; modest result. Tagline names the job plainly. Gallery and maker comment: not verified. |
| Dolt, http://web.archive.org/web/20201112031456/https://www.producthunt.com/posts/dolt | Dolt is Git for data. | not shown | upvote count not shown | Maker kept the thread alive with dated updates over a year (private beta, then open source release). Today's guidance says closed betas are a poor fit, so launch only when people can try it. |

Patterns: most taglines name the job; descriptions list concrete capabilities; results range from 46 to 418 upvotes and the copies do not show why. Makers listed number 1 to 15. How the makers replied to comments: not verified (comment threads were not in the copies).

## Listing copy with 3 taglines

- Name (limit 40): Lattice (7 characters). No tagline or emoji in the name.
- Description (limit 500, target under 260): "Lattice is an open source CLI for PostgreSQL and MySQL migrations. It plans a migration, runs it in a shadow copy, reports lock risk and estimated duration, then applies it with automatic rollback if checks fail." (212 characters)
- Tagline options (limit 60):
  1. "Run database migrations in a shadow copy first" (46). Claim: the migration is tried on a copy before the real database.
  2. "See lock risk before a migration reaches production" (51). Claim: a lock risk report and duration estimate before apply.
  3. "Open source migrations with shadow run and rollback" (51). Claim: Apache-2.0 core, shadow run and automatic rollback.
  Recommended: option 1, because it states what the tool does and is the new feature in 1.0. Claim check against the brief: all three are stated in the brief.
- Launch tags (up to 3): Developer Tools, Database, Data. These three were observed on peer launches above; the "Open Source" tag was not seen in any opened page, so state open source through the Company info field (the help page says it has an open source option that needs the repository link).
- Links: https://github.com/lattice-sample/lattice (FICTIONAL, use the real repo URL when it exists), docs quickstart. Product Hunt asks for a direct link where people can use or download it. No link shorteners.
- Pricing: "Free options". Open source core under Apache-2.0 is free; Lattice Cloud is 40 USD per seat per month, with a 3 month pilot at a flat 600 USD (brief).
- Promo code: none. Do not invent one.

## Gallery plan

Logo 240x240. Images 1270x760. The page recommends 3 or more images and a short screen recording; a rough demo with a voice-over beats a polished trailer.

1. Demo video, 45 seconds: first 5 seconds show the finished result, a `lattice plan` risk report. Then: write a migration, `lattice plan`, shadow run, apply. Capture from a real run; no numbers on screen may be invented.
2. Image 1, problem. Caption: "A column type change can rewrite a whole table and block writes while it runs." Support the claim on screen with the PostgreSQL docs page you cite at capture time (not opened for this kit: not verified).
3. Image 2, command. Caption: "Plan first: lattice plan reads your migration and reports lock risk."
4. Image 3, result. Caption: "Shadow run tries it on a copy and shows estimated duration." Capture from a real run.
5. Image 4, comparison with verified facts. Caption: "Other tools approach this differently: Atlas lints for table locks on PostgreSQL and MySQL using a dev database (https://atlasgo.io/versioned/lint); Flyway is Apache-2.0 (https://github.com/flyway/flyway); Alembic autogenerates candidate migrations for SQLAlchemy projects (https://alembic.sqlalchemy.org/en/latest/autogenerate.html). Pick the one that fits your workflow." Neutral on purpose: Lattice has no verified advantage over Atlas on lock detection.
6. Image 5, pricing and open source. Caption: "Apache-2.0 core. Lattice Cloud: 40 USD per seat per month. 3 month pilot: 600 USD flat."

## Maker comment

(184 words; limit 5,000 characters, kept short on purpose. Posted and pinned automatically at launch. [Maker name] and the origin sentence need the real founder.)

Hi Product Hunt, I'm [maker name], one of three people building Lattice. It started in 2023 as a weekend project because [one honest sentence from the founder about the pain that started it].

Lattice is an open source command line tool (Apache-2.0, a single Go binary) for PostgreSQL and MySQL migrations. It plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail.

What is new in 1.0: shadow run, the step that tries the migration on a copy before it touches your database.

One limitation: SQLite support is beta and not every check is implemented there. The plugin system, Kubernetes operator and Slack notifications are planned, not shipped. Our quickstart is also too long today; users report about 25 minutes to a first successful run, and we are cutting it.

Question for you: which of your migrations make you nervous, and what would you want a report to tell you before you run them?

If you use Atlas, Flyway, Liquibase or Alembic today, tell us what is missing for you.

## Outreach message

For real users, design partners and friends who know the product. Send as a personal message from a personal account, one by one, no mass sends, no scraped lists.

"Hi [name], [Person A] here, co-founder of Lattice, so I am not neutral. We launch Lattice 1.0 on Product Hunt on 9 February. If you have a few minutes that day, I would value your honest reaction: try the install, read the page, and tell us what is confusing or broken, including criticism. Comments with real feedback help us most. There is nothing you need to do and no reward for anything. Thank you either way."

It does not mention upvotes, gives no reward, and states the relationship.

## Reply templates

Every fact comes from the brief, the README sample or an opened page. Replace [name]. Reply from personal accounts.

1. Pricing: "The CLI is open source under Apache-2.0 and free. Lattice Cloud (hosted dashboards, approvals, audit log) is 40 USD per seat per month, with a 3 month pilot at a flat 600 USD. Happy to help you decide whether you need Cloud at all."
2. Versus a competitor: "Fair question. Atlas also lints migrations for table locks on PostgreSQL and MySQL using a dev database (https://atlasgo.io/versioned/lint), so lock detection alone is not a reason to switch. What Lattice does is plan, try the migration in a shadow copy, report lock risk and duration, and apply with automatic rollback in one binary. If you already run Atlas or Flyway happily, keep them."
3. Security: "Core is open source so you can read the code. We have not published a security review or audit for 1.0 (status not verified in our inputs), so I will not claim one. Report issues to [security contact to be added]."
4. Roadmap: "Planned and not shipped: plugin system, Kubernetes operator, Slack notifications, Terraform provider. I will not give dates here; what you tell us decides the order."
5. Bug report: "Thank you. Can you share the version (`lattice --version`), database and the command you ran? I will open an issue at [repo issues link] and post the number here."
6. Is it open source: "The core CLI is Apache-2.0. Lattice Cloud is paid and not open source. The open core has no web UI."
7. Integration request: "Thanks for asking. Which tool and what would you want it to do? It goes on the list of planned integrations only if enough teams need it; I will not promise it."
8. Criticism: "Fair point. [Restate the criticism in one line.] Here is what is true: [fact]. Here is what we will do or not do: [action or 'we will not do this because ...']. Thanks for saying it plainly."

## 24 hour schedule

Hour 0 is 12:01 AM Pacific Time. Convert to the team's real time zone. Product Hunt asks makers to be present, split the day and cover overnight, so each shift below must be confirmed by the person named.

| Hours (PT) | Who answers | Notes |
|---|---|---|
| 00:01 to 06:00 | Person C | Launch goes live; check page at 00:15, 03:00, 05:30; answer comments and log bugs |
| 06:00 to 12:00 | Person B | Install questions and bug reports; update support issue list |
| 09:00 to 18:00 | Person A | Main replies, pricing and positioning; supporter messages sent after 09:00 |
| 12:00 to 18:00 | Person B and C | Reply backlog; fix links or docs problems |
| 18:00 to 24:00 | Person C, Person A on call | Final replies; list unanswered comments for next morning |

Checks at hour 2, 6, 12 and 24 of the working day: unanswered comments, install failures, links broken.

## Checklist

- [ ] Links work (repo, docs, pricing, demo)
- [ ] Install works from a clean machine from the released artefact; the quickstart reaches a first run in the time stated
- [ ] Pricing page matches 40 USD per seat per month and the 600 USD pilot
- [ ] Site and docs handle traffic; status page exists
- [ ] Every maker has a personal account with a verified email and a filled profile
- [ ] Launch scheduled inside the 30 day window; same product URL has not launched in the last two months
- [ ] Gallery, logo and demo made from a real run; first comment saved
- [ ] No company account is used; no one is asked for upvotes
- [ ] Rules re-read on 2027-02-02 including the Community Guidelines (not opened in this run)
