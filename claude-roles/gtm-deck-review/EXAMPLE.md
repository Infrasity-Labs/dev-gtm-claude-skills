# Example run: Deck Review

A recorded run of `/gtm-deck-review` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Review my seed deck before I send it to investors. Is it good? What will they poke at?

## The result

# Deck review: Lattice seed deck (FICTIONAL company; competitor facts from pages opened 2026-12-29)

Reviewed from the text outline only (10 slides). Design and screenshots were not available, so readability is not scored.

## 1. Story as an investor would remember it
"A Go CLI that makes database migrations safe, with a hosted Cloud, 6 paying teams, asking 2 million USD to hire." That is two sentences, so the story is short enough, but it has no why-now and no revenue, which is what an investor will ask first.

## 2. Slide table
| Slide | Claim | Evidence offered | Verdict | Fix |
|---|---|---|---|---|
| 1 Title | "safe database migrations" | none | ok | Add one line on who it is for (platform teams at 20 to 300 engineer companies, per brief). |
| 2 Problem | Schema changes cause outages; "every company has this problem"; "50 billion dollar market" | none, no method, no source | weak | Replace with one real outage example and a bottom-up size: buyers times price. Drop 50B unless a method is shown. |
| 3 Solution | Plan, shadow run, auto rollback in one Go binary | feature list only | ok | Show the before/after lock risk output for one real migration. |
| 4 Product | Screenshots of CLI and Cloud dashboard | screenshots (not visible in outline) | ok (screenshots not visible in the outline, so unverified) | Check that screenshots show the lock risk and estimated duration, the differentiator. |
| 5 Traction | 1,900 stars, 11 design partners, 6 paying, 310 signups/month, 40% MoM growth | numbers, no chart, no funnel | weak | Add the funnel (below) and a revenue line. Remove 40% MoM unless month series is shown. |
| 6 Business model | Open core, Cloud at 40 USD/seat/month | price only | ok | Add seats per team (customer list gives 3 to 10) and the 600 USD pilot conversion. |
| 7 Go to market | Bottom-up developer adoption and content | none | weak | Brief says 14 blog posts, no Reddit, no AI-search tracking, no launch yet: state the real plan (1.0 launch in six weeks, quickstart fix). |
| 8 Competition | Flyway and Liquibase "old and slow", Atlas "new", "only one with shadow run" | none | weak | Use a fair table (section 4). Claim only what is verified. |
| 9 Team | 3 founders, ex big tech | none | weak | Name them, previous roles, relevant database or infra work. |
| 10 Ask | 2M USD seed, use of funds: hiring | none | weak | Give months of runway, hires by role, milestones for the next round. |
| Missing | Why now, market sizing method, exit/risk | n/a | missing | Add a why-now slide and a market slide with a bottom-up method. |

## 3. Number cross-check (inputs: product brief and customer list, both sample data)
- Funnel from brief: visits 5,200 to signups 310 = 6.0%; signups 310 to activated 42 = 13.5%; activated 42 to paying 6 = 14.3%. The deck shows only signups and never activation, which is the weak step (quickstart takes 25 minutes per brief).
- "40 percent month over month growth": contradiction risk. The brief has one month only, so it is unverifiable. Compounding 40% for 12 months is 1.4^12 = about 56.7x, so investors will test it. Flag: not supported by inputs.
- "6 paying teams" vs "11 design partners": consistent only if 5 of the design partners are not paying. The deck does not say. Add the split.
- Revenue is absent (derived, to confirm). Derived from customer list (sample) and the brief: Team plan teams 8 + 5 + 10 = 23 seats at 40 USD = 920 USD per month; 3 teams on pilots at 600 USD flat for 3 months is about 200 USD per month each = 600 USD; total about 1,520 USD per month, about 18,240 USD annualised. This is my derivation, assumes "Team pilot" means the flat pilot, and is not stated in the deck. The founder must confirm actual revenue.
- Customer health from the customer list: Kite Mobility weekly users 2,2,1,0 ("at risk"), Birchfield Health 3,3,2,1 ("quiet"). Two of six paying teams are at risk; a diligence call will find it. The deck should not imply retention that the data does not show.
- "50 billion dollar market": no method, unverifiable.
- Quickstart 25 minutes (brief) contradicts "safe and simple" unless fixed before the 1.0 launch.

## 4. Competitor claim checks (pages opened)
- Atlas, https://atlasgo.io/ : navigation lists "Migration Safety Checks: Destructive changes and table locks" and "Testing and Profiling: Test logic, measure locks and space". The home page shows a "Simulate on dev database" step and an analysis flagging blocking table changes. So "only one with shadow run" is not supported; Atlas covers lock detection and a dev-database simulation. The exact meaning of Lattice's shadow run vs Atlas simulation needs a technical comparison. Verdict: claim overreaches.
- Atlas pricing, https://atlasgo.io/pricing : Starter free; Pro "$9 per developer, per month plus usage based pricing"; Enterprise custom. Lattice Cloud is 40 USD per seat per month, about 4.4 times Atlas Pro's per-developer base price (40 / 9). Atlas pricing adds project and database charges, so the comparison is not like for like; but investors will ask why 4x.
- Atlas funding: Ariga (Atlas) raised 18M USD led by Tiger Global and TLV Partners (https://www.calcalistech.com/ctechnews/article/bjk6w0si2, 2023-06-01). "Atlas is new" understates a funded competitor.
- Flyway, https://flywaydb.org/pricing : "Industry-proven since 2010", Community edition "For individuals and education", Flyway Enterprise with policy-as-code and drift detection. "Old" is true by age, "slow" is not supported by any opened page.
- Liquibase, https://www.liquibase.com/pricing : tiered Starter/Team/Business plans by database targets, quote-based; Starter for "companies under $1B in revenue". Supports "70+ databases" in its menu. "Slow" is not supported.
- Alembic, https://alembic.sqlalchemy.org/en/latest/ : Python migration tool (docs for version 1.20.1 at time of opening). Not named in the deck, but it is the default for Python teams; add to the comparison.

## 5. Ten hard investor questions
1. Why will a free Apache-2.0 core convert to 40 USD seats? Answer from inputs: 6 paying of 42 activated = 14.3%. Gap: no conversion cohort data.
2. What is the moat versus Atlas, which already checks table locks? Gap: no technical answer on shadow run vs Atlas simulation.
3. What stops Flyway/Redgate or Liquibase adding shadow runs? Gap.
4. Why now? Gap: nothing in the deck. Possible answer: Lattice 1.0 launch in six weeks, not a market reason.
5. What is revenue and growth? Answer: about 1,520 USD per month derived from sample files, not confirmed; growth unknown (no month series).
6. How do you get from 310 signups to more activated users? Answer: fix the 25 minute quickstart; no result yet.
7. Why do 2 of 6 paying teams look at risk? Gap: needs retention plan.
8. How large is the market bottom-up? Gap: the 50B claim has no method.
9. What does 2M buy? Gap: "hiring" with no roles or runway.
10. What if a cloud provider offers this free? Gap: no answer in deck.

## 6. Scores (0 to 3)
Story 1; traction 1; market 0; GTM credibility 1; team 1; ask clarity 1; design readability not scored (text outline only). Total 5 of 18. Reasons: short story but no why-now; traction is mixed with an unverifiable growth claim; market has no method; GTM is a single line; team and ask are placeholders.

## 7. Top 5 fixes (effort)
1. Remove or evidence "40% MoM growth" and "50 billion" (1 hour).
2. Add the funnel and a revenue line with customer retention (half a day).
3. Replace the competition slide with a verified table; drop "only one with shadow run" unless a technical comparison proves it (half a day).
4. Add why-now and a bottom-up market slide (one day).
5. Make the ask concrete: runway months, hires by role, milestones (2 hours).

## 8. Revised outline (11 slides)
1. Title: Lattice, safe database migrations for platform teams.
2. Problem: one real outage story and its cost.
3. Why now: the founder must supply a market-timing reason with evidence; the 1.0 launch is a product date, not a why-now.
4. Solution: plan, shadow run, lock risk, rollback in one binary.
5. Product: lock risk and duration output, Cloud approvals and audit log.
6. Traction: funnel, 6 paying teams, revenue, 11 design partners, retention.
7. Business model: open core, 40 USD per seat, 600 USD pilots, seats per team.
8. Market: bottom-up (teams of 20 to 300 engineers times price), method shown.
9. Competition and moat: fair table of Flyway, Liquibase, Atlas, Alembic.
10. Go to market: quickstart fix, 1.0 launch, content, design partners to references.
11. Team and ask: named founders, 2M USD, runway months, hires, next-round milestones.
