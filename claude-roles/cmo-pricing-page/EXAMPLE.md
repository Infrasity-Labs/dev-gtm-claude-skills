# Example run: Pricing Page

A recorded run of `/cmo-pricing-page` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Visitors read our pricing page and leave. Rewrite our pricing page for developers. Don't change prices, just make the packaging and copy clearer.

## The result

# Pricing page draft: Lattice (FICTIONAL product, date 2026-12-29)
Prices and features come from the FICTIONAL brief. Competitor data comes from pages opened 2026-12-29. No price was changed.

## Value metric
Customers pay per seat for Cloud because the paid features (approvals, audit log, dashboards) are used by every engineer who ships a migration and by the reviewers. Risk: the free core already does the migrations, so the seat count does not track migration volume. A team of 12 pays 480 USD per month whether it runs 2 migrations or 200. Flagged, kept in the draft. Sample funnel note: 42 activated vs 6 paying teams in 2026-11 suggests the step from activation to paying is where packaging matters (sample data, not a diagnosis).

## Competitor pricing table (opened 2026-12-29)
| Tool | Tiers | Metric | Free tier | First paid price | Source |
|---|---|---|---|---|---|
| Atlas | Starter, Pro (Team), Enterprise | Per developer per month plus usage for CI/CD pipelines and databases; Enterprise per database | Starter: "Free to use", limited inspection and diffing, limited database support | Pro: "$9 per developer, per month" plus usage; Enterprise: custom | https://atlasgo.io/pricing |
| Liquibase | Starter, Team, Business, Enterprise | Database types and database targets (for example Team: 1 type, 500 targets) | Community edition exists (self-managed); price not shown | All four plans are "Get a Quote"; each Secure plan "requires a Professional Services package" | https://www.liquibase.com/pricing |
| Flyway | Community, Enterprise | not verified | Community: no price on page, "Get up and running in 5 minutes" | not verified; Enterprise page shows "Get in touch" (the /editions URL redirected to the Enterprise overview) | https://www.red-gate.com/products/flyway/community/ and https://www.red-gate.com/products/flyway/editions |

Takeaway: Lattice's 40 USD per seat per month is visible and above Atlas's $9 per developer base (which adds usage fees); Liquibase and Flyway show no number. Being the one with a public flat pilot price is an angle.

## Tier logic
| Tier | Buyer | Price (from brief) | Upgrade trigger |
|---|---|---|---|
| Open source core | Individual engineer or any team | Free, Apache-2.0 | Team needs approvals before apply, an audit log, or hosted dashboards |
| Cloud pilot | Platform lead evaluating | 600 USD flat for 3 months | The 3 months end and the team keeps using Cloud |
| Lattice Cloud | Team or platform lead | 40 USD per seat per month | Highest tier, no trigger |

## Page draft (ready to paste)
**Headline: Free to run migrations. Pay when your team needs sign-off.**
Sub: The Lattice CLI is open source. Lattice Cloud adds approvals, audit log and hosted dashboards.

### Open source core - Free
For engineers and teams who want safer migrations from the command line.
- Plan a migration and run it in a shadow copy
- Lock risk and estimated duration before apply
- Automatic rollback if checks fail
- PostgreSQL and MySQL; SQLite in beta
- Single Go binary, Apache-2.0
CTA: Install the CLI

### Cloud pilot - 600 USD for 3 months, flat
For a platform lead who wants to test approvals and audit with the team before committing per seat.
- Everything in the open source core
- Hosted dashboards
- Approvals
- Audit log
- Flat price for the whole 3 months
CTA: Start a 3-month pilot

### Lattice Cloud - 40 USD per seat per month
For teams that need review and a record of every schema change.
- Everything in the open source core
- Hosted dashboards
- Approvals before a migration is applied
- Audit log of who changed what
CTA: Talk to us about Cloud

Which plan? Running migrations alone or in a small team without review: open source. Want to try approvals and audit log with your team for a fixed cost: pilot. Already know you need sign-off on every change: Cloud.

## FAQ
1. What stays free? The open source core under Apache-2.0. The brief names only hosted dashboards, approvals and audit log as Cloud features, so the free list on this page assumes the CLI features are in the core. Open policy question 8.
2. What does Cloud add? Hosted dashboards, approvals and an audit log (brief).
3. What does Cloud cost? 40 USD per seat per month (brief).
4. Is there a trial? There is a 3-month pilot at a flat 600 USD (brief).
5. What happens at a limit? The brief lists no limits on the open source core. Open policy question 1.
6. How is billing done? Per seat per month per the brief. Invoicing, cards and annual terms are open policy question 2.
7. How do I evaluate Lattice? Install the CLI, run a migration in a shadow copy, then use the pilot for approvals.
8. Do you offer discounts for open source or startups? Not defined. Open policy question 3.
9. Can I cancel? Not defined. Open policy question 4.
10. Do you have a security review package or SOC 2? The brief mentions none; no claim is made. Open policy question 5.
11. Who do I contact? Contact route is not in the brief. Open policy question 6.

## Open policy questions for the user
1. Any limits on the free core, or on Cloud (databases, environments, retention of the audit log)?
2. Billing terms: annual option, invoice vs card, minimum seats?
3. Discounts for open source maintainers or startups?
4. Cancellation and refund terms, and what happens when the pilot ends?
5. Security review materials and any certifications in progress?
6. Contact address or booking link for the CTAs?
7. Whether the 600 USD pilot covers a fixed seat count.
8. Confirm that shadow run, lock risk and rollback are all in the free core (the draft assumes yes).

## Experiments
1. Anchor the pilot: show the 600 USD pilot next to the per-seat price for a 12-seat team (480 USD per month). Metric: pilot starts per 100 pricing visits.
2. Add annual pricing only after open question 2 is answered. Metric: paid conversion and average contract value.
3. Move "Install the CLI" above the fold with a copy-able command. Metric: signup to activation rate (sample baseline 42 of 310 in 2026-11).
No price change is recommended; the sample data does not show price is the barrier.
