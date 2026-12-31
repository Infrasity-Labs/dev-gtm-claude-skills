# Example run: Pricing Update

A recorded run of `/launch-pricing-update` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Update pricing for the launch of Lattice 1.0 on 2027-03-10. Is our pricing page ready? Do we announce a price change?

## The result

# Pricing update: Lattice 1.0 (website/pricing-update-2026-12-29.md)

Lattice facts are sample data (fictional product). Competitor facts come from pages opened on 2026-12-29 and are limited to what each page showed. Plan for launch (2027-03-10, from the CSV): keep prices, update the copy only. No price change is announced.

## Price mentions found (URLs, mismatches)

| Place | URL | What it says | Status |
|---|---|---|---|
| Pricing page | lattice-sample.example (path not supplied) | unknown | not reachable: fictional host, no response |
| Home page | lattice-sample.example | unknown | not reachable |
| Docs | not supplied | unknown | not reachable |
| README, listing drafts, billing page, emails | not supplied | unknown | not reachable (none supplied) |
| Product brief (the only source) | product-brief.md | Core free under Apache-2.0; Lattice Cloud 40 USD per seat per month; pilot 3 months flat 600 USD | used as the single source of truth |

Mismatches found: none can be confirmed, because no live page was available to compare. One internal inconsistency to resolve: the brief gives a flat 600 USD for the 3 month pilot but does not say how many seats it covers, and 600 USD equals 5 seats for 3 months at list price (5 x 40 x 3 = 600). Unlimited seats at 600 USD would be a very different offer. This is a question for the owner (see Decisions).

## Competitor pricing facts with URLs

Only what each page showed.

| Tool | URL | Model and visible price | What is gated or not shown |
|---|---|---|---|
| Atlas | https://atlasgo.io/pricing | Three plans. Starter: free to use. Pro (Team): "$9 per developer, per month plus usage based pricing for CI/CD pipelines and databases", with a cost estimator link. Enterprise: custom, "per database". | Pro adds CI/CD integration, migration linting and safety checks, drift detection, audit trails. Enterprise adds SSO, audit logs, SLA, air-gapped deploys. Starter lists "Limited database support"; the table shows Starter seat limit none (as read), Pro 250, Enterprise unlimited. |
| Liquibase | https://www.liquibase.com/pricing | Liquibase Secure plans: Starter, Team, Business, Enterprise. Each shows only a "Get a Quote" button; no prices visible. Capacity is described as database types (1, 1, 2, 4) and database targets (250, 500, 750, 2,000). | Pricing is contact-for-quote. The page says each Secure plan requires a Professional Services package. Community edition is described as self-managed with no enterprise features. |
| Flyway (Redgate) | https://www.red-gate.com/products/flyway/community/ and https://www.red-gate.com/products/flyway/ | Flyway Community: "Redgate Flyway Community is free". Enterprise: the overview page shows "Get in touch"; no price visible. | Enterprise pitches governance features (policy-as-code, drift detection, audit trail). Price: contact sales. The /editions and /pricing paths I tried redirected to the overview page, so no price table was found. |
| Alembic | https://alembic.sqlalchemy.org/en/latest/front.html | Open source library docs. I opened the front matter page; it showed no pricing page or paid plan. | Not a priced product as far as that page shows; not verified beyond that page. Excluded from the three-page count. |

Reading for Lattice: published per-seat prices exist (Atlas Pro at $9 per developer per month plus usage). Liquibase and Flyway Enterprise hide prices. A visible 40 USD per seat per month is a clarity advantage and a point a buyer will compare with Atlas Pro, so the page should explain what the seat price includes (dashboards, approvals, audit log). Do not claim Lattice is cheaper or better; the Atlas price excludes usage charges and the plans are not like for like.

## Questions the page must answer

1. Is the core free? (Yes, Apache-2.0 per the brief.)
2. What do I get if I pay? (Lattice Cloud: hosted dashboards, approvals, audit log.)
3. What is the pilot? (3 months, flat 600 USD.)
4. What happens after the pilot? (Not defined in the brief: decision below.)
5. Can I cancel and how do I pay? (Not defined: decision below.)

Check against the first screen: cannot be checked on the live page (not reachable). The proposed copy below is written so questions 1 to 3 are answered above the fold.

## Proposed page copy

**Headline:** Free to run. Pay when your team needs approvals and audit.

**First screen (three cards):**
- **Open source: free.** The Lattice CLI core is Apache-2.0. Plan, shadow run and apply migrations at no cost. [Get the CLI]
- **Lattice Cloud: 40 USD per seat per month.** Hosted dashboards, approvals and an audit log for teams. [Start a pilot]
- **3 month pilot: 600 USD flat.** Try Lattice Cloud with your team for 3 months. Terms below. [Start a pilot]

**Feature table (what is included, from the brief only):**

| | Open source | Lattice Cloud |
|---|---|---|
| Plan, shadow run, automatic rollback | Yes | Yes |
| PostgreSQL and MySQL | Yes | Yes |
| SQLite | Beta | Beta |
| Hosted dashboards | No | Yes |
| Approvals | No | Yes |
| Audit log | No | Yes |

(Open question: confirm that the shadow run is in the open source core, since the brief names it as the 1.0 feature without saying which tier.)

**Pilot terms:** 3 months, flat 600 USD. Seats covered, start date and what happens after month 3: to be confirmed by the owner before publishing (see Decisions). Do not publish until those are filled in.

**Billing and cancellation lines (placeholders to confirm):** "Billed monthly per seat. Cancel any time." Not in the brief, so shown only as a proposal.

**Pricing FAQ (five entries):**
1. Is Lattice free? The CLI core is open source under Apache-2.0.
2. What does Lattice Cloud add? Hosted dashboards, approvals and an audit log.
3. What does the pilot cost? 600 USD flat for 3 months.
4. What happens when the pilot ends? [owner to confirm: convert to per-seat billing at 40 USD, or end]
5. Which databases are covered? PostgreSQL and MySQL; SQLite is in beta.

## Offer terms

No launch offer. The plan is to keep prices and update copy only, so no end date, no discount and no countdown is written. If the owner later adds one, it needs: who qualifies, start and end date and time zone, what the price becomes afterwards, and no scarcity wording the facts do not support.

The standing pilot (600 USD for 3 months) is a plan, not a time-limited promotion, so it has no end date.

## Consistency change list

Nothing to compare against, since every other place was not reachable or not supplied. Checklist to run once the owner opens access: home page hero and any "free" claims, docs install page, README pricing line, Product Hunt and other listing drafts, billing page plan names, welcome and trial emails. Each must say exactly: "Open source core (Apache-2.0). Lattice Cloud 40 USD per seat per month. 3 month pilot, 600 USD flat." and use the same plan names.

## Decisions for the user (not decided here)

| Decision | Options and tradeoff |
|---|---|
| How many seats does the 600 USD pilot cover? | Cap at 5 seats: matches list price, no discount. Larger cap: easier to win platform teams, lower revenue per pilot. |
| What happens after month 3? | Auto convert: higher conversion, more complaints. Ask to opt in: friendlier, risk of churn. |
| Is the shadow run in the free core or paid? | Free core: stronger launch story and adoption. Paid: protects Cloud revenue but weakens the headline feature. |
| Keep 40 USD per seat? | Visible price is a differentiator versus quote-only vendors; changing it right before launch confuses early adopters. |
| Monthly or annual billing, cancellation terms | Monthly is lower friction; annual gives cash up front. |

## Checkout test checklist

- [ ] Run a purchase in test mode for the pilot and for one seat; confirm the amount, currency (USD) and tax lines.
- [ ] Generate a test invoice; check seat count, plan name and company name fields.
- [ ] Confirm the receipt email text matches the pricing page wording.
- [ ] Test a failed card and a cancelled checkout.
- [ ] Confirm the live-mode switch is documented and who flips it before 2027-03-10.
- Not run in this sample run: the product is fictional, so no checkout exists.

## Sources opened
- https://atlasgo.io/pricing
- https://www.liquibase.com/pricing
- https://www.red-gate.com/products/flyway/community/
- https://www.red-gate.com/products/flyway/
- https://alembic.sqlalchemy.org/en/latest/front.html
- lattice-sample.example (fictional, no response)
