# Example run: Investor List

A recorded run of `/gtm-investor-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We're about to raise a seed for Lattice. I have no investor CRM. Who should I raise from? Build me an investor list.

## The result

# Investor list: Lattice seed (FICTIONAL company; investor facts from public pages opened 2026-12-29)

Raise assumed: 2 million USD seed (deck-outline sample slide 10). Geography assumed: US-led, global investors allowed. Stage: seed, open source developer infrastructure.
All check sizes marked "list" come from a community list (https://github.com/octolens/awesome-oss-investors, raw README opened); the list is third-party and undated, so those sizes are NOT verified at the firm. Check sizes marked "site" were read on the firm's own page.

## 1. Criteria
- Stage and size: invests in pre-seed or seed, check that can anchor or join a 2M round (roughly 0.25M to 3M).
- Sector: developer tools, open source or commercial open source (COSS), infrastructure.
- Geography: US first; Europe is acceptable as a follower.
- Thesis match: backs technical founders and OSS-led go to market.
- Lead or follow: prefer firms that lead or co-lead seed rounds.
- Recent activity: a deal in the last 12 months, seen on an opened page.
- Conflict: portfolio company that competes with Lattice (Atlas, Flyway, Liquibase, Alembic, Bytebase).

## 2. Comparable deals and conflicts found
- Ariga (company behind competitor Atlas) raised 18M USD led by Tiger Global and TLV Partners, announced 2023-06-01: https://www.calcalistech.com/ctechnews/article/bjk6w0si2 and https://siliconangle.com/2023/06/01/database-schema-code-startup-ariga-raises-18m-funding/. CONFLICT FLAG: Tiger Global and TLV Partners are not on the target list.
- Bytebase (database DevOps competitor): the Matrix Partners backing came from a search summary only, the Crunchbase page returned 403. Not verified. Treat Matrix Partners as a possible conflict.
- Heavybit led seed or pre-seed rounds in 2026 for AlertD (2026-11-24, https://www.alertd.ai/blog/alertd-raises-seed-heavybit-true-ventures) and Antfly (2M pre-seed, 2026-09-17, https://www.thesaasnews.com/news/antfly-raises-2m-pre-seed/).
- boldstart co-led Baz's extended seed (9M USD new, announced 2026-06-29): https://baz.ai/resources/news/baz-announces-planner-and-extended-seed-round

## 3. Scored investor table
Scores 0 to 3 each: Fit (thesis), Stage/check, Activity (deal in last 12 months seen on a page), Warm path. Warm path is 0 for all because the founder's network was not supplied; it becomes 1 to 3 once they answer the questions in section 5. Max with warm path unknown: 9.

### Tier A (10)
| # | Firm | Evidence (URL) | Stage, check | Fit | Stage | Activity | Warm | Total | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Heavybit | "leading investor in enterprise infrastructure", invests from day 0 (https://www.heavybit.com/); typical initial check 500K to 10M at pre-seed, prefers to lead or co-lead (site, https://www.heavybit.com/faq) | site | 3 | 3 | 3 | 0 | 9 | none seen |
| 2 | OSS Capital | "first and only early-stage VC exclusively dedicated to COSS" since 2018 (https://www.oss.capital/); contact page https://www.oss.capital/contact-us; portfolio https://www.oss.capital/portfolio | 0.1M to 6M (list, not verified) | 3 | 3 | 1 | 0 | 7 | none seen; activity not verified on an opened page |
| 3 | boldstart ventures | "first checks for technical founders since 2010" (https://www.boldstart.vc/); companies https://www.boldstart.vc/companies | 0.5M to 5M (list) | 3 | 2 | 3 | 0 | 8 | none seen |
| 4 | Grand Ventures | seed, initial checks 250K to 2M, North America, focus DevOps and dev tools (site, https://grandvcp.com/); latest investment OllyGarden, observability | site | 3 | 3 | 3 | 0 | 9 | none seen |
| 5 | Abstraction Capital | "pre-seed / seed capital for the people behind the stack", developer tools focus (https://abstraction.vc/); lists Buf (schema design) as a selected company | 0.1M to 4M (list) | 3 | 2 | 1 | 0 | 6 | Buf is adjacent (API schema), not a migration competitor; check |
| 6 | Essence VC | firm page returned almost no text (https://www.essencevc.fund/), so the thesis is not verified; the list shows ReadySet (database caching) as an example | 0.5M to 5M (list) | 2 | 2 | 0 | 0 | 4 | database-adjacent; not verified |
| 7 | Crane Venture Partners | "inception through seed, foundational technology", global (https://crane.vc/) | 1M to 6M (list) | 3 | 2 | 1 | 0 | 6 | none seen |
| 8 | Amplify Partners | "first investor for technical founders", tools and infrastructure, backers of Temporal and Datadog (https://www.amplifypartners.com/) | not verified | 3 | 1 | 1 | 0 | 5 | none seen |
| 9 | Haystack | "We typically invest 1M to 3M in initial rounds and can lead or participate" (site, https://www.haystack.vc/) | site | 2 | 3 | 1 | 0 | 6 | none seen |
| 10 | Uncork Capital | "seed-stage venture firm"; portfolio includes Tailscale, a developer network product (https://www.uncorkcapital.com/) | not verified | 2 | 2 | 1 | 0 | 5 | none seen |

### Tier B (15)
| # | Firm | Evidence (URL) | Stage, check | Fit | Stage | Activity | Warm | Total | Note |
|---|---|---|---|---|---|---|---|---|---|
| 11 | Open Core Ventures | "we build commercial open source", works as a company builder (https://opencoreventures.com/) | 0.1M to 2M (list) | 2 | 1 | 1 | 0 | 4 | builder model, may not fit an existing team |
| 12 | Mango Capital | seed enterprise software, current focus agent infrastructure (https://www.mangocapitalinc.com/) | not verified | 1 | 2 | 1 | 0 | 4 | focus shifted to agents |
| 13 | Afore Capital | $500M fund investing 500K to 2M+ at pre-seed (site, https://www.afore.vc/) | site | 1 | 2 | 1 | 0 | 4 | pre-traction focus; Lattice has traction |
| 14 | Eniac Ventures | "from 0 to 1" (https://www.eniac.vc/) | not verified | 1 | 2 | 1 | 0 | 4 | generalist |
| 15 | Cowboy Ventures | "we seed trailblazers" (https://www.cowboy.vc/) | not verified | 1 | 2 | 1 | 0 | 4 | generalist |
| 16 | CRV | "leading seed and Series A rounds since 1970" (https://www.crv.com/) | not verified | 1 | 2 | 1 | 0 | 4 | larger firm |
| 17 | Redpoint | seed through growth; HashiCorp and Modal in portfolio (https://www.redpoint.com/) | not verified | 2 | 1 | 1 | 0 | 4 | later-stage lean |
| 18 | Felicis | seed-focused text on site, Supabase CEO quoted (https://www.felicis.com/) | not verified | 2 | 1 | 1 | 0 | 4 | Supabase is Postgres-adjacent |
| 19 | Speedinvest | "pre-seed to growth", Europe (https://speedinvest.com/) | 0.7M to 3M (list) | 1 | 2 | 1 | 0 | 4 | Europe lead |
| 20 | basecase | one-person firm, invests at inception (https://www.basecase.vc/) | not verified | 1 | 1 | 1 | 0 | 3 | too early for Lattice |
| 21 | GV | portfolio and team pages only (https://www.gv.com/) | not verified | 1 | 1 | 1 | 0 | 3 | large, AI-mode homepage |
| 22 | Index Ventures | team and companies (https://www.indexventures.com/) | not verified | 1 | 1 | 1 | 0 | 3 | later-stage lean |
| 23 | Lombardstreet Ventures | list only (https://github.com/octolens/awesome-oss-investors); firm site not opened | 0.3M to 1M (list) | 2 | 1 | 0 | 0 | 3 | portfolio on list: Kong, Sysdig |
| 24 | Fly Ventures | list only (same list URL); firm site not opened | 1M to 3M (list) | 1 | 2 | 0 | 0 | 3 | Germany |
| 25 | Seedcamp | list only (same list URL); site returned 406 | 0.2M to 0.5M (list) | 1 | 1 | 0 | 0 | 2 | UK, small checks |

### Tier C (angels and operators)
No individual angels are named: none were verified on an opened page and the founder's network is unknown. Targets to source by hand from public pages: founders of comparable open source infrastructure companies (for example the Atlas, Bytebase and Liquibase teams only if they invest and are not conflicted), heads of platform at design-partner companies, and Heavybit community advisors (https://www.heavybit.com/ lists an Advisors section). Names: not verified.

## 4. Pages opened
25 or more distinct pages were opened, including firm sites, the FAQ and portfolio pages, three 2026 round announcements and two coverage pages for the Ariga round.

## 5. Warm intro map (asks to the founder's network, no connections are claimed)
Ask the founder: which of these do you actually know?
- Heavybit: founders in its portfolio, or someone who attended its events (https://www.heavybit.com/ has an Events section). Ask: "Do you know a Heavybit founder who would intro us?"
- OSS Capital: founders in its COSS portfolio or the 50+ COSS founder network it cites. Ask: "Do you know any COSS founder on its portfolio page?"
- boldstart: founders backed since 2010 (companies page). Ask: "Do you know a boldstart founder, or a customer who does?"
- Grand Ventures: its DevOps general partner is named on https://grandvcp.com/ and the firm has a "pitch us" route. Ask for a portfolio founder intro first; a direct pitch through the site is the fallback.
- Abstraction, Essence VC, Crane, Amplify, Haystack, Uncork: ask design partners, advisors and other founders who they know in each portfolio. None are assumed. For Essence VC verify the firm first (its page did not render).

## 6. Outreach order
1. Week 1 to 2: Tier B practice meetings, 3 to 4 firms, to collect feedback on the deck.
2. Week 3 to 4: Tier A in a compressed window of two weeks, so term sheet timing aligns. Drop firms flagged with conflicts.

## 7. Forwardable blurb (under 120 words)
Lattice is an open source command line tool, written in Go, that makes database migrations safe. It plans a change, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback. Eleven design partners and six paying teams use it today, and the repo has 1,900 stars. The founders are raising a 2 million USD seed. Could you introduce them to [investor name] at [firm]? They are happy to send a short deck first. (Numbers are sample data for this sample run.)

## 8. CRM sheet template
| Firm | Partner | Tier | Score | Stage of conversation | Next step | Date | Intro source | Notes | Feedback themes |
|---|---|---|---|---|---|---|---|---|---|
| | | | | not contacted / intro asked / intro made / first meeting / partner meeting / diligence / term sheet / pass | | | | | |

Not verified overall: partner names, current fund sizes and any firm marked "not verified" above. Check each firm's own page before outreach.
