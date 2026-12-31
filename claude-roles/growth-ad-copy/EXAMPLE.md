# Example run: Ad Copy

A recorded run of `/growth-ad-copy` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write Google search ads and LinkedIn variants for Lattice. Budget is small; we want Google search plus one social placement. Keywords we care about: database migration tool and flyway alternative.

## The result

# Ad copy set for Lattice (FICTIONAL product, real platform pages), date 2026-12-29

Product facts come from `product-brief.md` (fictional). Ad copy below is a draft for a fictional product; the destination site lattice-sample.example does not exist.

## Sources opened
Platform specs and policies (opened 2026-12-29):
- Google Ads, About responsive search ads: https://support.google.com/google-ads/answer/7684791 . Stated limits: up to 15 headlines and 4 descriptions; headlines up to 30 characters, descriptions up to 90 characters, path fields up to 15; minimum 3 headlines and 2 descriptions.
- Google Ads Trademarks policy: https://support.google.com/adspolicy/answer/6118?hl=en . Trademarks as keywords are not restricted; Google restricts "using trademarks in an ad from a direct competitor" and confusing or misleading use.
- LinkedIn single image ad specs: https://business.linkedin.com/advertise/ads/ads-guide/single-image-ads . Headline 70 characters, introductory text 150 characters, CTA from a preset list (Learn More, Sign Up, Request Demo and others).
- Reddit image ad specs: https://business.reddithelp.com/s/article/image-ad-specifications was requested but the page returns only a loader without text (it needs JavaScript). Reddit limits are therefore NOT VERIFIED from an official page. A search summary mentioned a 300 character headline, but that was not an opened page and is not used. Reddit copy below is kept to 80 characters or fewer as a conservative length, to be checked in the Reddit Ads manager before launch.
- Google and LinkedIn policy pages for sensitive targeting and job-title call-outs were not opened; LinkedIn copy avoids addressing job titles, and no targeting by sensitive attributes is proposed. Not verified beyond that.

Competitor messaging (landing pages opened, since live ad text could not be observed; see next section):
- Atlas, https://atlasgo.io/ : hero "The safest way to change a database." and "Atlas is Terraform for databases."
- Redgate Flyway, https://www.red-gate.com/products/flyway/ : hero "Move fast. Govern at scale." and "The control layer for every database change".
- Liquibase, https://www.liquibase.com/ : hero "Govern Every Database Change. Human or AI."
- Alembic tutorial, https://alembic.sqlalchemy.org/en/latest/tutorial.html : a how-to page, no ad-style promise.

## Competing angles (live ads not observed)
Live ad impressions for "database migration tool" and "flyway alternative" cannot be opened without a browser session on the ad platforms; the web search returned summaries, not ads, and the LinkedIn Ad Library URL tried (https://www.linkedin.com/ad-library/search) returned HTTP 404. No competitor ad is quoted or described. The proxy: the landing pages above show how competitors position, and two of them lead with governance and AI ("Govern every change", "Human or AI"), one with safety ("The safest way to change a database"). Crowded: governance and "safest". Less taken in the visible text: showing lock risk from a shadow copy before apply (nothing in these three hero sections says shadow copy; not verified on deeper pages, and the Atlas page does mention lint finding that a constraint would lock a table, so lock detection itself is not unique).

## Angles and the product fact behind each
| Angle | Product fact (from the brief) |
|---|---|
| Pain: locks and failed deploys | The tool "shows lock risk and estimated duration" and applies "with automatic rollback if checks fail" |
| Proof: shadow run | It "runs it in a shadow copy" before applying |
| Cost of switching | Single Go binary; PostgreSQL and MySQL supported; quickstart is install, init, write migration, run (users report it takes 25 minutes, so no speed claim is made) |
| Open source trust | Open source core, Apache-2.0; Cloud (approvals, audit log, hosted dashboards) is separate and optional |

## Google Search headlines (limit 30) and descriptions (limit 90)
| # | Headline | Chars | Angle |
|---|---|---|---|
| H1 | Database Migration Tool | 23 | kw |
| H2 | Safer Database Migrations | 25 | pain |
| H3 | See Lock Risk Before You Ship | 29 | proof |
| H4 | Run It On A Shadow Copy First | 29 | proof |
| H5 | Auto Rollback If Checks Fail | 28 | pain |
| H6 | Estimate Duration Before Apply | 30 | proof |
| H7 | One Go Binary, Open Source | 26 | trust |
| H8 | Apache-2.0 Open Source Core | 27 | trust |
| H9 | PostgreSQL And MySQL Support | 28 | switch |
| H10 | Plan, Shadow Run, Apply | 23 | switch |
| H11 | Lock Risk Shown Up Front | 24 | pain |
| H12 | Try The Open Source CLI | 23 | cta |
| H13 | Install And Plan A Migration | 28 | cta |
| H14 | Backend Database Migrations | 27 | kw |
| H15 | Start A Shadow Run | 18 | cta |

| # | Description | Chars | Angle |
|---|---|---|---|
| D1 | Plans each migration, runs it in a shadow copy, shows lock risk and duration first. | 83 | pain/proof |
| D2 | Applies the change with automatic rollback if checks fail. PostgreSQL and MySQL supported. | 90 | pain/switch |
| D3 | Open source core (Apache-2.0), one Go binary. Install it and plan your first migration. | 87 | trust |
| D4 | Platform teams: Lattice Cloud adds approvals and an audit log. 3 month pilot available. | 87 | cta |

Keyword inclusion: H1 and H14. Proof headlines: H3, H4, H6. CTA headlines: H12, H13, H15. Display path suggestion: /migration-tool (14 characters, limit 15).
All 15 headlines are 30 characters or fewer and all 4 descriptions 90 or fewer, verified by a script before writing this file.

## Social variants: LinkedIn single image (intro limit 150, headline limit 70)
| Angle | Variant | Intro text | Chars | Headline | Chars | CTA |
|---|---|---|---|---|---|---|
| Pain | 1 | Schema changes can lock a table in production. Lattice shows the lock risk before you apply. | 92 | Plan migrations with lock risk shown first | 42 | Learn More |
| Pain | 2 | A migration that fails halfway is a bad night. Lattice rolls back automatically if checks fail. | 95 | Automatic rollback if checks fail | 33 | Learn More |
| Pain | 3 | See which statement will take a lock and for how long, before it reaches production. | 84 | Lock risk and duration, before you apply | 40 | Sign Up |
| Proof | 1 | Lattice runs your migration in a shadow copy first, then reports lock risk and estimated duration. | 98 | Run it on a shadow copy first | 29 | Learn More |
| Proof | 2 | Plan, shadow run, apply. Every migration gets a dry run on a copy before it touches production. | 95 | Shadow run every migration | 26 | Sign Up |
| Proof | 3 | Estimated duration and lock risk, from a shadow run, in one report. | 67 | See the shadow run report | 25 | Learn More |
| Cost of switching | 1 | One Go binary. PostgreSQL and MySQL supported. Install it, init, write a migration, run. | 88 | One binary, PostgreSQL and MySQL | 32 | Learn More |
| Cost of switching | 2 | Keep your SQL migrations. Add a plan and shadow run step before you apply. | 74 | Add a shadow run step to your flow | 34 | Learn More |
| Cost of switching | 3 | Try the CLI on a test database today. No sales call needed for the open source core. | 84 | Try the open source CLI | 23 | Sign Up |
| Open source trust | 1 | The core is open source under Apache-2.0. Read the code, run it yourself, add Cloud later. | 90 | Open source migration safety (Apache-2.0) | 41 | Learn More |
| Open source trust | 2 | Source code, licence and docs are public. Cloud adds approvals and an audit log if you need them. | 97 | Inspect the code before you adopt it | 36 | Learn More |
| Open source trust | 3 | Open source core. Hosted dashboards and approvals are optional, 3 month pilot available. | 88 | Start with the open source core | 31 | Sign Up |

Audience note: written for engineers and platform teams as a topic; no job-title call-outs and no sensitive attributes.

## Reddit promoted headlines (limit NOT VERIFIED; kept at 80 or fewer)
| Angle | Headline | Chars |
|---|---|---|
| Pain | Migrations that show lock risk before they run | 46 |
| Proof | Run every migration in a shadow copy first | 42 |
| Cost of switching | One Go binary for PostgreSQL and MySQL migrations | 49 |
| Open source trust | Open source (Apache-2.0) migration safety CLI | 45 |

Reddit: one headline per angle only, because the format limits were not verified; extend to 3 variants per angle once the limits are confirmed. Check each community's ad and promotion rules before choosing subreddits, and make clear on the destination page that the ad is from the Lattice team.

## Negative keywords and exclusions
- Jobs and learning intent: jobs, job, salary, careers, course, certification, interview questions, tutorial for beginners.
- Wrong database (the brief supports PostgreSQL and MySQL, SQLite in beta): oracle, sql server, mssql, mongodb, dynamodb, cassandra.
- Wrong meaning of migration: cloud migration, data migration service, aws dms, wordpress migration, email migration, server migration.
- Free template intent: free template, excel, spreadsheet.
- Exclusions: add placement exclusions for job boards on any network campaigns.

## Policy checklist
- [x] No performance, speed or security claims beyond the brief (no "fastest", no "zero downtime", no quickstart minutes).
- [x] No competitor names in ad text. Competitor names appear only as keywords (the Google trademarks page states trademarks as keywords are not restricted and that use in an ad from a direct competitor is restricted).
- [x] Character limits met (Google, LinkedIn).
- [ ] Reddit limits and community rules: not verified, to check.
- [ ] LinkedIn and Google targeting policies not opened; confirm before launch.
- [x] No sensitive attribute targeting and no job-title call-outs in copy.
- [ ] Landing page must be live, load and match the claims before launch (the sample site is fictional).

## Landing page message match
There is no dedicated page yet (docs site only), so each ad set needs a page whose H1 echoes the angle:
| Ad set | Required page headline | Mismatch flag |
|---|---|---|
| Google keyword and proof headlines | "Database migration tool that shows lock risk before you apply" | Docs quickstart does not lead with lock risk: mismatch |
| Pain (LinkedIn) | "Plan migrations with lock risk shown first" | No such page: mismatch |
| Proof | "Run every migration on a shadow copy first" | Shadow run exists in the product, page not written: mismatch |
| Cost of switching | "One binary. PostgreSQL and MySQL. Add a shadow run to the flow you have." | Docs quickstart takes 25 minutes per users; do not echo any speed promise |
| Open source trust | "Open source (Apache-2.0). Inspect it, run it, add Cloud later." | Repo link must be a real, public repo (sample repo is fictional) |

Use the growth-page-drafts skill to write the page.

## Test plan (one variable at a time)
1. Test 1, Google: same final URL and keywords, two RSAs that differ only in the pinned angle headline (pain versus proof). Hold descriptions constant. Run 3 weeks, primary metric cost per activated user. Sample baseline from paid-campaigns.csv (28 days): database migration tool 1,800 USD for 9 activated is 200 USD per activated; flyway alternative 900 USD for 8 activated is 112.50 USD; counts are low.
2. Test 2, LinkedIn: same audience and image, vary only the angle (pain versus open source trust).
3. Test 3, after Test 1: vary only the CTA headline set.
Do not change the creative and the audience together. Read at 100 to 300 clicks per arm at least; use the sample sizer skill for a formal read.
