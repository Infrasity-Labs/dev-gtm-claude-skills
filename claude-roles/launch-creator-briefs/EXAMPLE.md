# Example run: Creator Briefs

A recorded run of `/launch-creator-briefs` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want independent developer creators to try Lattice 1.0 and talk about it. We have no budget for paid placements yet. No creator list yet, so find five who covered database migrations recently. Write the brief and the outreach.

## The result

# Creator briefs: Lattice 1.0 "shadow run" (2026-12-29)

Status: **draft pending assets** (no demo video, test project or quickstart improvements exist yet). Lattice facts come from the fictional sample brief. Creator facts come from public pages opened in this run. Nothing was sent.

## Creator shortlist (found by search, no list was supplied)

Search used: YouTube search for "postgres alter table lock migration", "database migrations postgres production lock", "schema migration tool shadow database", then watch pages and channel About pages opened for upload dates, links and public contact. A creator with no public route is listed as "route not shown" and is not emailed. Audience size appears only where the opened channel page showed it.

| # | Creator | Recent relevant video (URL, upload date) | Public contact route | Audience shown on page | Fit note |
|---|---|---|---|---|---|
| 1 | Visualcoders | "How do software projects achieve zero downtime database migrations?" https://www.youtube.com/watch?v=2XhMr0UvU0c , 11 Nov 2026 (description: zero downtime migrations, renaming a column in production with expand and contract) | Contact form and email on https://visualcoders.in/contact (the address is hidden by an email-protection script, so use the form) | 15.2K subscribers (https://www.youtube.com/@visualcodersdotin/about) | Closest topic match, animated explainers |
| 2 | Prateek Goel (GrowAsEngineers) | "SQL Schema Migrations: Transactional DDL, lock_timeout, Expand and Contract (PostgreSQL vs MySQL)" https://www.youtube.com/watch?v=bPuny7bhd6w , 16 Oct 2026; "PostgreSQL Migration Locks, Timeouts, Connection Storms ..." https://www.youtube.com/watch?v=enwPL9JZnSA , 22 Oct 2026 | Public links on https://www.youtube.com/@growasengineers/about : X (twitter.com/PrateekGoel2002), LinkedIn company page, website growasengineers.com. No email shown | not read | Covers both Postgres and MySQL, the two engines Lattice supports |
| 3 | Anas Anjaria | "PostgreSQL Migration Mistakes That Lock Your Tables in Production (And How to Fix Them)" https://www.youtube.com/watch?v=OW3s-BGWbrc , 12 Apr 2026 | Public links on https://www.youtube.com/@anasanjaria/about : LinkedIn (linkedin.com/in/anasanjaria) and Medium blog. No email shown. Medium blocked my fetch (403), so not read | not read | Lock-focused, matches the shadow run's lock risk report |
| 4 | Hussein Nasser | "you won't forget how postgres works after this" https://www.youtube.com/watch?v=q9jixKv4h2I , 13 Aug 2026 | h@husseinnasser.com, listed in the channel description on https://www.youtube.com/@hnasr/about | 529K subscribers (same page) | Adjacent (Postgres internals, not migrations); larger reach; weaker topical fit, so a lighter ask |
| 5 | Born To Code | "Zero Downtime Postgres Migration to AWS RDS" https://www.youtube.com/watch?v=zG1wLenvc2M , 29 Apr 2026 | Public links page https://linktr.ee/jolame (listed on https://www.youtube.com/@BornToCode_YT/about); no email on it | 19.5K subscribers (channel page) | Migration of a database, not schema changes; adjacent |
| 6 | ByteDistrict | "Running Non Blocking Postgres Schema Migrations" https://www.youtube.com/watch?v=EtZ4nIPQPTo , 31 May 2026; "Zero-Downtime Database Migrations in CI CD" https://www.youtube.com/watch?v=LWEZQpDVTPQ , 13 Nov 2026 | **route not shown** (no links on https://www.youtube.com/@ByteDistrict/about) | 150 subscribers | Very relevant topic, tiny channel, not emailable |
| 7 | programmerCave | "The safe way to run zero-downtime database migrations" https://www.youtube.com/watch?v=l_jjjgwNRI0 , 29 Jun 2026 | **route not shown** (website programmercave.com linked, but its /about and /contact paths returned 404) | 1K subscribers | Relevant, not emailable |

Five creators (1 to 5) have a public route. Competitor-run channels (for example Xata's Postgres Cafe, Atlas) were seen in results and excluded as not independent.

## Brief (one page, to send with the outreach)

**What Lattice is.** Lattice is an open source (Apache-2.0) command line tool, a single Go binary, that runs database migrations safely for PostgreSQL and MySQL. It plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it, with automatic rollback if checks fail.

**Who it is for.** Backend engineers and platform leads at companies of roughly 20 to 300 engineers.

**What is new in 1.0 (10 March 2027).** The shadow run: you see the lock risk and estimated duration on a copy before the migration touches production.

**What we believe is good.** Seeing lock risk and duration before applying a change; automatic rollback; one binary with no runtime to install.

**What is limited.** SQLite support is beta. Users report about 25 minutes from install to a first successful run today (sample figure), so expect rough edges in the quickstart. The hosted Lattice Cloud (dashboards, approvals, audit log) is not part of this brief.

**What we would like covered, not scripted.** Whatever you find most useful or most lacking when you run your own migration through it. We do not give you a script, talking points to repeat, or a required verdict.

**You may criticise it.** Say what is wrong. We will not ask you to remove honest criticism. We will only ask you to correct a factual error, such as a wrong version or feature name.

## Access and embargo

- Install: the install command from the Lattice docs `[to be supplied]`; repo github.com/lattice-sample/lattice (fictional).
- Test project: a sample schema with migrations to try the shadow run `[to be supplied]`.
- Cloud trial or key: none offered.
- Help: `[named person to be supplied]`, response time `[to be supplied]`.
- Embargo: please do not publish before 10 March 2027, `[time and time zone to be supplied]`. Anyone who prefers no embargo can say so and publish only about the open source release once it is public.

## Deliverable and links

- Format: whatever you normally make (video, post, stream). Dates: a draft by `[date to be supplied]`, publish on or after launch.
- Factual accuracy review: we will check facts only (versions, feature names, supported databases), never your opinions or tone.
- Tracking link format: `https://lattice-sample.example/?utm_source=<creator-name>&utm_medium=creator&utm_campaign=lattice-1-0` for example `utm_source=visualcoders`. The domain is a fictional sample address.

## Disclosure (mandatory)

If you receive money or a free product, disclose it in the way your platform and local advertising law require.
- US guidance, opened in this run: FTC "Disclosures 101 for Social Media Influencers", https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers . It says to disclose any "financial, employment, personal, or family relationship" including free or discounted products, to place the disclosure where it is hard to miss, and for video to put it in the video itself and not only the description.
- YouTube: "Add branded content restrictions and disclosure labels", https://support.google.com/youtube/answer/154235?hl=en . It says that if you feature branded content, sponsorships, endorsements or other commercial relationships, you must select the paid promotion button, which adds a disclosure label.
- Other countries and platforms may have their own rules (not verified here). Follow the ones that apply to you. Disclosure is your responsibility and ours to remind you of.

## Offer

- Free early access to the Lattice 1.0 build before launch `[build to be supplied]`. The open source core is free anyway.
- No payment is offered. Paid terms: **not set** (budget unknown). If a fee is later agreed, it will be stated in writing and will never depend on a positive opinion.
- You keep full editorial control. No pay for a positive opinion, ever.

## Outreach email (75 words from greeting to sign-off)

Subject: Early look at Lattice 1.0 (open source migration tool)?

Hi [name],

I watched your video "[recent video title]" ([date]). I am [Founder name], founder of Lattice, an open source Go tool that runs a database migration in a shadow copy and shows lock risk before it applies.

1.0 ships 10 March 2027. Would you try an early build? There is no payment and no script. You may criticise it freely, and I only check facts. The one-page brief is attached.

[Founder name], founder, Lattice

## Facts sheet (for the creator to check against)

- Product: Lattice, open source core under Apache-2.0, written in Go, distributed as a single binary (sample brief).
- Supported: PostgreSQL and MySQL; SQLite in beta (sample brief).
- What it does: plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies with automatic rollback if checks fail (sample brief).
- Release: 1.0 on 10 March 2027 (signups CSV sample).
- Hosted option: Lattice Cloud, 40 USD per seat per month, not part of this offer (sample brief).
- Known limit: first successful run takes about 25 minutes according to user reports (sample brief).
- No benchmarks are provided, so do not repeat any speed claim as ours.

## Tracker

| Creator | Route | Evidence URL | Status | Sent | Reply | Disclosure confirmed | Publish date | Tracking link | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Visualcoders | form at visualcoders.in/contact | watch?v=2XhMr0UvU0c | not started | | | | | utm_source=visualcoders | |
| Prateek Goel | X or LinkedIn | watch?v=bPuny7bhd6w | not started | | | | | utm_source=prateek-goel | no email shown |
| Anas Anjaria | LinkedIn | watch?v=OW3s-BGWbrc | not started | | | | | utm_source=anas-anjaria | no email shown |
| Hussein Nasser | h@husseinnasser.com | watch?v=q9jixKv4h2I | not started | | | | | utm_source=hussein-nasser | lighter ask |
| Born To Code | linktr.ee/jolame | watch?v=zG1wLenvc2M | not started | | | | | utm_source=born-to-code | |
| ByteDistrict, programmerCave | route not shown | see shortlist | do not email | | | | | | |

## Open items

1. Support contact name and response time, install command, test project, embargo time and time zone, draft date: not supplied.
2. Social profile outreach for Prateek Goel and Anas Anjaria must be a short public message with the same content as the email, never private data.
3. Budget: not set. If sponsorship is considered later, the brief must be updated with fee terms and the disclosure rules above, and the creator must use the paid promotion label on YouTube.
