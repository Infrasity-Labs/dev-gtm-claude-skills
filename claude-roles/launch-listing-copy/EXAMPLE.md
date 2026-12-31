# Example run: Listing Copy

A recorded run of `/launch-listing-copy` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We launch Lattice 1.0 on Product Hunt in about six weeks. Write our Product Hunt listing: name, tagline options, description, tags, gallery order and links. Check the current field limits, don't guess.

## The result

# Product Hunt listing copy: Lattice 1.0 (FICTIONAL product, sample run 2026-12-29)

Based on sample data: `product-brief.md`. Lattice, its site and its repo do not exist. Nothing here has been entered into Product Hunt.

## Rules and limits read (URLs)

Method: producthunt.com pages returned HTTP 403 (Cloudflare) to automated reads on 2026-12-29, so the rules were read on the Help Center (opened, native read) and the launch pages via archive.org copies.

| Field | Limit or rule | Source page opened |
|---|---|---|
| Name | up to 40 characters, "just the product's name, no taglines or emoji" | https://help.producthunt.com/en/articles/17834537-4-build-your-product-page |
| Tagline | up to 60 characters; "skip hype like 'the best' or '#1'" | same page |
| Description | up to 500 characters; lead with the value | same page |
| First (maker) comment | up to 5,000 characters, pinned at top, posted when the launch goes live | same page |
| Logo | required, recommended 240x240 px, JPG/PNG/GIF up to 2 MB | same page |
| Gallery images | at least 1 required, recommended 1270x760 px; 3 or more recommended ("make it stand out" list) | same page |
| Launch tags | required, up to 3 | same page |
| Promo code | optional: offer text up to 25 characters, code up to 15 characters | same page |
| Account | personal accounts only; company accounts cannot launch or comment | https://help.producthunt.com/en/articles/17734646-8-launch-faq-and-myths |
| Go-live | 12:01 AM Pacific Time on the scheduled date; schedule up to 30 days ahead | https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date |
| Votes | "Never ask for upvotes"; no contests or giveaways tied to upvotes; no paid votes or comments; no fake or extra accounts; no spam or mass copy-paste DMs | https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid |
| Spam, self-promotion | "asking for upvotes, incentivizing upvotes ... Self-promoting in comments will also be removed" | https://help.producthunt.com/en/articles/3615694-community-guidelines |

Scheduling note from the same build-page article: if the launch is not 100% finished, "Create draft", not "Schedule launch", because scheduled launches are reviewed and incomplete ones can be removed. Scheduling window: 30 days ahead, so Lattice 1.0 (about 2027-02-16) can be scheduled from about 2027-01-17. The date is a placeholder.

Comparable launch pages opened (archive.org copies; producthunt.com direct fetch blocked):
- Supabase UI Library launch: https://web.archive.org/web/2026/https://www.producthunt.com/products/supabase/launches/supabase-ui-library (tagline "Drop-in components based on shadcn/ui & powered by Supabase", 59 characters, consistent with the 60 limit). Product category shown: "Databases and backend frameworks". Launch tags of this launch: not verified (the archive copy shows product category, not launch tags).
- Munito AI product page: https://web.archive.org/web/2026/https://www.producthunt.com/products/munito-ai (categories shown "AI Infrastructure Tools", "LLM Developer Tools"). Launch tags of that launch: not verified in the copy I opened.

## Name

`Lattice` (7 characters, limit 40). The version goes in the first comment and gallery, not the name field.

## Tagline options (limit 60, character counts measured)

| # | Tagline | Chars | Clarity read (self-applied) |
|---|---|---|---|
| 1 | Shadow run your database migration before production | 52 | Clear: action, object, timing. Needs the word "shadow run" known. |
| 2 | See lock risk and run time before a migration hits prod | 55 | Clear, "prod" is dev slang, fine for this audience. |
| 3 | Migrate PostgreSQL and MySQL with automatic rollback | 52 | Clear, concrete databases, but no news. |
| 4 | Safe database migrations with shadow runs and rollback | 54 | Clear, but "safe" is a soft claim. |
| 5 | Rehearse Postgres and MySQL migrations before you ship | 54 | "Rehearse" is a metaphor, slightly less direct. |
| 6 | Plan, shadow-run and auto-roll back schema migrations | 53 | Clear to people who know "schema migration", dense. |
| 7 | Open-source CLI that rehearses schema changes first | 51 | States open source and CLI, "rehearses" is vaguer. |
| 8 | Know a migration's lock risk before you run it | 46 | Clear promise, does not say it also runs migrations. |
| 9 | Schema migrations that test themselves on a shadow copy | 55 | Clear, but "test themselves" overstates. |
| 10 | Go CLI for migrations you can rehearse and undo | 47 | Names the language; "Go" may mislead as a Go-only tool. |

Clarity test result: I applied the test to each line myself (would a backend developer outside the team say what it is after reading name plus tagline). Not tested with a real outside reader; run a 5 person check before scheduling.

Recommendation: option 1, "Shadow run your database migration before production". It names the 1.0 news and the job. Runners up: 2 and 3 (option 3 is the safe fallback if "shadow run" does not land in the check).
No option uses "the best", "revolutionary" or "AI-powered". All are at most 55 characters.

## Description (limit 500; this one is 433 characters)

Lattice is an open-source command line tool that runs database migrations safely. Lattice 1.0 adds shadow run: it plans your migration, runs it on a shadow copy of your database, and reports lock risk and estimated duration before anything touches production. If checks fail on the real apply, it rolls back automatically. Single Go binary, Apache-2.0, for PostgreSQL and MySQL (SQLite in beta). Built for backend and platform teams.

No proof line is included because the brief gives no verifiable proof beyond sample numbers. No emojis.

## Topics (launch tags, up to 3)

Proposed: Developer Tools, Database, Open Source.
Evidence: the tag taxonomy pages exist and were opened as archive copies: Developer Tools (https://web.archive.org/web/2026/https://www.producthunt.com/topics/developer-tools, "Software to help you write software"), Database (https://web.archive.org/web/2026/https://www.producthunt.com/topics/database, "A database hub for apps to store, sync, query, and secure data"), Open Source (https://web.archive.org/web/2026/https://www.producthunt.com/topics/open-source). How the two comparable launches were tagged: not verified (see above); the choice rests on the topic pages only. Confirm the tag names in the editor before scheduling.

## Gallery order with captions (assets are all planned, not yet made; recommended size 1270x760)

Logo: `lattice-logo-240.png` (planned, 240x240, under 2 MB).

| Order | Planned file | Caption |
|---|---|---|
| 1 | `gallery-01-hero-shadow-run.png` | Shadow run your migration before production. Lattice 1.0. |
| 2 | `gallery-02-problem-lock-risk.png` | The problem: a migration that looks fine and locks a hot table. |
| 3 | `gallery-03-command-plan.png` | One command plans the migration and starts a shadow run. |
| 4 | `gallery-04-result-risk-report.png` | Result: lock risk and estimated duration, before apply. |
| 5 | `gallery-05-rollback.png` | If a check fails on apply, Lattice rolls back automatically. |
| 6 | `gallery-06-install-pricing.png` | Open source core (Apache-2.0). Install: one binary. |

Video and clickable demo: optional; planned `demo-shadow-run-90s.mp4` (see Video Script skill). Not made yet.

## Links and UTM

- Product link in the submission form: direct link to the homepage or repo, no shortener (per the build-page article). Proposed: `https://lattice-sample.example/?utm_source=producthunt&utm_medium=launch&utm_campaign=lattice-1-0` (fictional domain).
- Repo: `https://github.com/lattice-sample/lattice` (fictional).
- Offer: no offer. Pricing field: "Free options" (core is free; Lattice Cloud 40 USD per seat per month, 3 month pilot at flat 600 USD, per brief). No promo code.

## Makers

The brief says the team is 3 people but gives no names: [founder], [maker 2], [maker 3], each with their own personal Product Hunt account, set up before launch day. Roles disclosed in the first comment: "we are the makers". Company or brand accounts cannot post.

## Compliance checklist

- [x] No tagline, name or description asks for votes. Gallery captions contain no vote ask.
- [x] No contest, giveaway or reward tied to upvotes. No paid votes, no fake accounts.
- [x] No offer claimed, so no promo code to validate. If one is added: text up to 25 characters, code up to 15.
- [x] No "number one" or ranking claim. No testimonials used.
- [x] Makers named from personal accounts; the listing says the makers are the product team.
- [x] Outreach for the day asks people to try it, comment and give feedback (per the promotion article), never to upvote.
- [ ] Open items: assets must be made; run the outside-reader tagline check; confirm tags in the editor; use "Create draft" until the whole listing is final.
