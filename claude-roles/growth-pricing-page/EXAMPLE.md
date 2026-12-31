# Example run: Pricing Page

A recorded run of `/growth-pricing-page` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our pricing is one line in the docs. Platform leads can't tell what they'd pay or what is free. Teardown plus a rewritten pricing page please.

## The result

# Pricing page teardown and rewrite: Lattice (output of growth-pricing-page)

**NOTE: Lattice is FICTIONAL, its prices and features are from sample files. Competitor facts are from real pages opened on 2026-12-29. No Lattice pricing page URL exists, so the audit scores the pricing as stated in the product brief and marks page-specific items not assessable.**

## Sources opened (2026-12-29)
- https://atlasgo.io/pricing
- https://www.liquibase.com/pricing
- https://www.red-gate.com/products/flyway/pricing/ (redirected to https://www.red-gate.com/products/flyway/, the Flyway Enterprise overview) and https://www.red-gate.com/products/flyway/features/
- Alembic: not opened (open source library, no pricing page; no claim made)

## Competitor pricing facts (only as stated on the page)
| Tool | Plans named | Price metric | Free tier | What gates features | Public price? | URL |
|------|-------------|--------------|-----------|---------------------|---------------|-----|
| Atlas | Starter, Pro (Team), Enterprise | per developer per month plus usage; Atlas Pipelines "$59/month per project" (includes 2 target databases) and "$39/month per additional target" | Starter: "Free to use" | Pro adds CI/CD integration, linting and safety checks, audit trails; Enterprise adds SSO, audit logs and log forwarding, custom SLA | Pro: "$9 per developer, per month"; Enterprise: custom per database | https://atlasgo.io/pricing |
| Liquibase Secure | Starter, Team, Business, Enterprise | database targets and database types per plan | not stated on the page (a Community edition is named as self-managed with none of the Secure capabilities) | Role-Based Access Control on Business and Enterprise; 24/7 SLA support on Business and Enterprise | No: each plan says "Get a Quote"; page says each plan "requires a Professional Services package" | https://www.liquibase.com/pricing |
| Redgate Flyway | Flyway Community, Flyway Enterprise | not stated | Community "free for individual developers, with no governance controls"; Enterprise free trial 28 days | Enterprise adds policy checks, drift detection, audit trail, SSO and enterprise authentication | not stated ("Get in touch") | https://www.red-gate.com/products/flyway/features/ |

## Audit scorecard (Lattice, from the brief; current page not provided)
| Criterion | Finding |
|-----------|---------|
| Price metric clarity | Seat price is clear (40 USD per seat per month); what counts as a seat is not defined in the brief: gap |
| Who each plan is for | Not stated in the brief: gap, fixed below |
| Recommended plan | None stated; proposed below |
| Free tier explanation | Open source core Apache-2.0 exists; what stays free forever is not stated: fixed below |
| Annual versus monthly | Not stated in the brief; an annual-toggle test exists in the sample but no annual price is given, so none is written here |
| Path for pilots | Exists (3 months, flat 600 USD); what happens after the pilot is not stated: gap |
| What happens at limits | No limits are defined: gap (see growth-usage-limits) |
| Security and procurement info | SAML SSO on the custom plan (signup-flow.md); security page views suggest buyers look for it (Harbor Health 9, Northwind 4 views, sample) |
| FAQ for top objections | No FAQ provided; objections inferred (cost per seat, free vs paid, SSO) |

## Plan definitions
- **Open source**: for engineers who want to run safe migrations themselves. Free, Apache-2.0.
- **Cloud**: for teams that need shared dashboards, approvals and an audit log. 40 USD per seat per month.
- **Cloud pilot**: for a team that wants to try Cloud with its own database before committing. 3 months, flat 600 USD.
- **Custom**: for companies that need SAML SSO. Contact us. Small teams do not need this plan: they can start on Open source or Cloud without talking to anyone.
Recommended plan: Cloud pilot (lowest commitment path to Cloud features), shown as the highlighted card.

## Full page copy
**Hero:** "Run migrations safely. Pay only when your team needs to review them together." Sub: "The open source core is free. Lattice Cloud adds hosted dashboards, approvals and an audit log."

**Plan cards**
| | Open source | Cloud pilot (recommended) | Cloud | Custom |
|-|-------------|-------------|-------|--------|
| Price | Free (Apache-2.0) | 600 USD flat for 3 months | 40 USD per seat per month | Contact us |
| Features (paid-only first) | Plan, shadow run and apply with automatic rollback if checks fail | Hosted dashboards; approvals; audit log; same engine as the open source core | Hosted dashboards; approvals; audit log | SAML SSO; everything in Cloud |
| Databases | PostgreSQL, MySQL, SQLite (beta) | same | same | same |
| Button | Install the CLI | Start a pilot | Buy seats | Talk to us |

**Comparison table:** rows: shadow run, lock risk and duration estimate, automatic rollback (all plans); hosted dashboards, approvals, audit log (Cloud, pilot, custom); SAML SSO (custom only).

**Pilot and procurement section:** "Start with a 3 month pilot at a flat 600 USD. [To confirm with the founder: what happens at the end of the pilot, invoicing and security review documents.]" SSO: "SAML SSO is available on the custom plan."

**FAQ**
1. Is Lattice free? The open source core is free under Apache-2.0.
2. What does Cloud add? Hosted dashboards, approvals and an audit log.
3. How much is Cloud? 40 USD per seat per month.
4. What is the pilot? 3 months at a flat 600 USD.
5. Which databases work? PostgreSQL and MySQL; SQLite is in beta.
6. Do you support SSO? SAML SSO is available on the custom plan.
7. Can we start without talking to sales? Yes: the open source CLI needs no account call, and Cloud has a checkout (events show `checkout_started`).
8. What happens if a migration fails a check? Lattice rolls it back automatically.
Not answerable from the brief, listed as open questions: what a seat is, annual pricing, what happens after the pilot.

**Closing CTA:** "Install the CLI and run your first shadow run" (button: Install the CLI).

## Value block for the platform lead
Cloud cost for a team = seats x 40. Example with 10 seats: 10 x 40 = 400 USD per month. If your engineer-hour costs E USD (your number), Cloud pays back when it saves 400 / E hours a month; with E = 100 as an assumption you replace with your own, that is 4 hours a month. The pilot equals 600 / 3 = 200 USD per month, spread evenly across 3 months. No savings or customer claims are made.

## Consistency check
Prices on the page: 40 USD per seat per month and 600 USD for the 3 month pilot match product-brief.md; no discount, logo or annual price appears; no 1.0 feature is promised; SSO appears only as available on the custom plan.

## Test list
1. Annual toggle: the sample ran it (control 17 of 880, variant_b 21 of 901; Fisher exact p about 0.62, not significant); the metric the sample counts is not defined, so rerun with paid teams per pricing page visitor as primary metric. Needs an annual price first.
2. Recommended badge on the Cloud pilot card. Primary: pilot starts per pricing page visitor. Risk: anchoring on the pilot may reduce direct seat purchases.
3. Show the 10 seat worked example (400 USD) beside the card. Primary: checkout starts per visitor.
Risk to watch: seat prices may discourage invites (guard: invite_sent).
