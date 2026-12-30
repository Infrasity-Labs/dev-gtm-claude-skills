# Example run: Product Hunt Kit

A recorded run of `/gtm-product-hunt-kit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Should we launch Lattice 1.0 on Product Hunt? If yes, prepare the listing and the launch day plan.

## The result

# Product Hunt kit: Lattice 1.0 (FICTIONAL product, draft date 2026-12-29)

## 1. Rules and limits (pages opened)

The live site https://www.producthunt.com/launch returned HTTP 403 (Cloudflare bot check) to my fetch, so I read Wayback Machine copies of Product Hunt's own launch guide. These are older snapshots (captured 2026-03-10, 2026-10-09 and 2026-10-20), so check the live site before posting.
- Listing fields and first comment: https://web.archive.org/web/20261020131559/https://www.producthunt.com/launch/preparing-for-launch
- Who may launch, what is allowed, no paid traffic: https://web.archive.org/web/20261009193634/https://www.producthunt.com/launch/how-product-hunt-works
- Launch day dashboard and product page: https://web.archive.org/web/20260310110951/https://www.producthunt.com/launch/launch-day-duties

Limits and rules taken from those pages:
- Tagline: max 60 characters. Name: product name only. Description: max 500 characters. Launch tags: up to 3.
- Thumbnail: square, 240x240 recommended, under 3MB. Gallery: two images required, 1270x760 recommended. Video optional, YouTube links only.
- Pricing field: free, paid, or paid with free trial or plan. Promo requires an offer, a promo code and an expiry date.
- Schedule up to 1 month ahead; the guide suggests 12:01am Pacific for a full 24 hour cycle and says there is no golden-ticket day.
- First comment: include features, who it is for, story, what feedback you want, offers; "Ask for feedback (NOT upvotes)". 70 percent of Product of the Day, Week or Month products had a maker first comment (their statistic, not verified by me).
- "Please do not pay anyone to hunt or send traffic to your product"; violators can be removed or banned. No company accounts: a personal account posts and comments.
- New products or substantive updates qualify; the product must be usable.
Not found on the pages I read: an explicit sentence defining "asking for votes"; I therefore treat any request for upvotes as forbidden.

## 2. Fit decision

Five recent developer-tool launches, from the Product Hunt developer-tools feed (https://www.producthunt.com/feed?category=developer-tools, opened 2026-12-29). Product pages themselves were blocked, so comment counts and rank are not visible; I record only what the feed shows.

| Launch | URL | Tagline | Feed date |
|---|---|---|---|
| Lanes by Polylane | https://www.producthunt.com/products/polylane | Autonomous agents that continually improve your software | 2026-12-28 |
| visiongrep | https://www.producthunt.com/products/visiongrep | grep for images, built for AI agents | 2026-12-28 |
| Reverse API Engineer | https://www.producthunt.com/products/reverse-api-engineer | Turn websites into typed API clients | 2026-12-28 |
| T3 Code v0.1.18 | https://www.producthunt.com/products/t3-code | Run all your coding agents from one open source app | 2026-12-28 |
| Blood Browser | https://www.producthunt.com/products/blood-browser | A 26 MB headless browser written from scratch in Blood | 2026-12-28 |

Observations: four of five are about AI coding agents or agent tooling; none is database or migration infrastructure. What made them visible: not visible to me (blocked), not verified. Two are open source and one is a version-number update (T3 Code v0.1.18), which shows point releases do get listed.

**Decision: NO-GO for launch week; revisit at day 14.**
Reasons: (a) our ICP is platform leads at 20 to 300 engineer companies, and the dev-tool feed I saw skews to AI agent tools, so reach to that buyer is unproven; (b) 15 team hours a week cannot cover Show HN, email and a Product Hunt day with live replies; (c) Product Hunt value for a CLI is mostly brand and backlink, which can wait. Rerun this kit if day 14 shows demand from non-HN channels. The rest of this kit is ready to use if the founder overrides the no-go.

## 3. Listing fields (all within limits)

Name: Lattice

Taglines (60 max; length in brackets):
1. Run database migrations safely, in a shadow copy first (54)
2. Plan, shadow run and roll back database migrations (50)
3. Open source CLI to test schema migrations before applying (57)
4. See lock risk before you run a database migration (49)
5. Safer PostgreSQL and MySQL migrations with a shadow run (55)

Description (275 of 500): Lattice is an open source Go command line tool for PostgreSQL and MySQL migrations. It plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail. Built for backend engineers and platform teams.

Topics (up to 3): Developer Tools, Open Source, Database (choose from the live topic picker; names not verified).
Pricing field: Paid (with free trial or plan): the core is free, Lattice Cloud 40 USD per seat per month (sample).
Links: https://github.com/lattice-sample/lattice and docs (FICTIONAL; no tracking links, which the guide says are not accepted).
Promo: none. We do not create a code we have not set up.

## 4. Maker comment (219 words)

Hi Product Hunt, I'm [founder name], one of the three people building Lattice, an open source (Apache-2.0) command line tool that runs database migrations more safely. [FOUNDER: add your own two sentences on why you built it.]

What is new in 1.0 is shadow run. Lattice runs your migration in a shadow copy first, shows the lock risk and an estimated duration, and only then applies it, with automatic rollback if checks fail. It supports PostgreSQL and MySQL, and SQLite is in beta. It is a single Go binary and the core needs no account.

Who it is for: backend engineers and platform leads on teams of roughly 20 to 300 engineers who dread running migrations on production.

What is rough: SQLite is beta, Oracle is not supported, and the duration is an estimate, not a promise. The quickstart is still slower than we want.

Offer: the core is free. If your team wants the hosted version, Lattice Cloud has a 3-month pilot at a flat 600 USD (the regular price is 40 USD per seat per month). No code is needed; this is our normal pilot.

One question for you: which migration have you postponed longest because you could not tell how long it would lock a table?

I will be here all day and read every reply.

(Draft scaffold; the founder personalises it. The offer is our standing pilot price from the brief, which we honour.)

## 5. Gallery plan (6 images at 1270x760, plus video)

1. The problem: "You can't see the lock risk before you run it." Terminal screenshot of a risky ALTER TABLE.
2. First command: install and `lattice init` (exact commands to be taken from the docs; not in the brief).
3. Shadow run output: the lock risk and estimated duration lines.
4. Automatic rollback when a check fails.
5. Pricing: Open source core, Cloud 40 USD per seat per month, 3-month pilot 600 USD flat.
6. Proof: a design partner quote, only with written approval. Until approved, show GitHub stars (1,900, sample) instead.
Thumbnail 240x240: logo. Video: YouTube link, 60 to 90 seconds.

Demo script (75 seconds): 0-10 s the fear of a production migration; 10-25 s write a migration; 25-50 s run shadow run, point at lock risk and duration; 50-65 s trigger a failing check and show rollback; 65-75 s where to get it and what is free.

## 6. Supporter outreach (no votes)

Template for people who really use Lattice (design partners, customers):
"Hi [name], Lattice 1.0 is live on Product Hunt today: [direct link]. I am the founder, and you are one of our design partners, so I want you to know I am asking because you know the tool. If you have a minute, try shadow run and leave an honest comment, good or bad. No need to upvote or comment at all if it is not useful to you. Thank you either way."
Rules: send only to people with a real relationship, one by one, never in mass, never to strangers; disclose the relationship in the message; no reward, discount or favour in exchange for a comment or vote; share the direct launch link only, not a vote link.

## 7. Launch day runbook (only if the no-go is overridden)

- 00:01 Pacific: listing goes live (scheduled); post the first comment immediately.
- Every hour 06:00 to 20:00 Pacific: read all new comments; reply within 30 minutes.
- Templates:
  - Thanks: "Thank you for trying it. What did you run it on?"
  - Bug: "Thanks for the report, I can reproduce / cannot yet reproduce. Issue link: [url]. We will update this thread."
  - Feature request: "Good idea. Logged here: [issue]. Not promising a date."
  - Comparison: "Fair question. [Competitor] does X (source link). We differ in Y. Different tools fit different teams."
- Own channels: one post on our social accounts and one email to the list with the direct link, saying we are the makers.
- Do not ask anyone for upvotes anywhere.

## 8. After launch

- Within 24 hours: thank every commenter by name.
- Within 3 days: invite commenters who match the ICP to a design partner call, one by one.
- Claim the product page (the guide advises requesting access right after launch).
- Review metrics at day 14: visits, signups and activated users from the PH link, comments by quality, installs, stars. Compare cost in hours against Show HN.
