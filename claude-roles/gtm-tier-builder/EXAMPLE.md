# Example run: Tier Builder

A recorded run of `/gtm-tier-builder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We settled on open core plus per-seat pricing. What goes in each plan, what should be free versus paid? Build our pricing tiers and a draft pricing page.

## The result

# Lattice tier builder (tier-builder-2026-12-29)

Lattice is FICTIONAL; product and customer facts are based on sample data. Hosting costs and margins were not provided, so margins are UNVERIFIED and no cost-to-serve number appears here.

## 1. Feature gate table
Features come from product-brief.md. Two more come from customer asks in customer-list.md and are marked "requested, not confirmed built".
| Feature | Who values it most | Tier | Reason |
|---|---|---|---|
| Plan a migration (CLI) | Individual engineer | Free (Open Source) | Core of the quickstart |
| Run migration, apply with automatic rollback if checks fail | Individual engineer | Free | Blocks first value if gated |
| Shadow run on a copy (1.0 feature) | Engineer, team lead | Free for the local CLI | It is the headline reason to try Lattice; gating it would stop first value and the launch story |
| Lock risk and duration estimate (CLI output) | Engineer | Free | Same as above |
| PostgreSQL, MySQL, SQLite beta support | Engineer | Free | Required to run the quickstart |
| Hosted dashboards (shared history of plans and shadow runs) | Team lead, platform head | Team | Coordination across people |
| Approvals before apply | Platform head | Team | Coordination |
| Audit log (in app, retention limited) | Platform head, security | Team | Coordination, finance and security want proof |
| Audit log export, longer retention (Harbor Digital asked, requested, not confirmed built) | Security, compliance | Business | Compliance use |
| SSO (Lumen Robotics asked, requested, not confirmed built) | Security | Business | Standard gate; Atlas also puts SSO in Enterprise (https://atlasgo.io/pricing) |
| Priority support and SLA | Platform head | Business | Support is paid time |
| Custom contract, air-gapped or procurement terms | Procurement | Enterprise (contact) | Negotiated |

Check against quickstart: install, init, write migration, run needs nothing from Cloud. Nothing on the quickstart path is gated. Note: today's 25 minute quickstart is a docs problem, not a gating problem.

## 2. Tiers (limits and the Business price are PROPOSALS, not data)
| Tier | Target buyer | Includes | Limits | Price | Upgrade trigger |
|---|---|---|---|---|---|
| Open Source | Individual engineer | Whole CLI, shadow run, rollback (Apache-2.0) | Single user, no hosted features | Free | Second teammate wants to see or approve the same plan |
| Team | Team lead or head of platform, 3 to 25 engineers using it | Everything free plus hosted dashboards, approvals, in-app audit log | Up to 25 seats, 90 days audit retention | 40 USD per seat per month | Security asks for SSO or audit export, or seats pass 25 |
| Business | Head of platform with a security reviewer, 25 to 300 engineers | Team plus SSO, audit log export, 1 year retention, support SLA | Unlimited seats | 70 USD per seat per month (hypothesis) | Needs air-gapped, custom contract or a volume deal |
| Enterprise | VP engineering, procurement | Business plus negotiated terms | Negotiated per contract | Contact us | Top tier. Entry trigger from Business: air-gapped, custom contract or volume deal. Nothing above it. |

That is 3 paid or free tiers plus a contact tier, 4 in total, which is the seed stage ceiling.

## 3. Price calculation and assumptions
- Team 40 USD stays as is (brief). Sanity: Bytebase Cloud lists 50 USD per additional seat per month, first 10 free, and includes approval workflows and 7 days of audit history (https://www.bytebase.com/pricing/, opened 2026-12-29). Atlas Pro lists 9 USD per developer per month plus usage (https://atlasgo.io/pricing, opened 2026-12-29). So 40 sits between them on listed seat prices; these tools are not the same product, so this is context, not proof.
- Cost of the problem (assumption): one lock incident like Northwind's, 5 people x 8 hours x 100 USD loaded hour (assumed) = 4,000 USD labour, excluding lost revenue. A 10 seat Team plan is 4,800 USD per year, about 1.2 incidents of labour.
- Business at 70 USD per seat is a hypothesis: 1.75 times Team, justified only by SSO, export, retention and SLA. At 30 seats: 30 x 70 x 12 = 25,200 USD per year, which needs a VP signature (the Northwind head of platform said over 10k per year needs the VP, sample transcript). To be tested with gtm-price-tests.

## 4. Terms and discount rules
- Monthly billing at list price; annual prepay 15 percent off (proposal).
- Seat counting: a seat is a named Cloud user who approved or ran a migration in the billing month. Read-only viewers and CI tokens do not count. Billed on the monthly peak.
- Discount ceiling: 20 percent in total, only in trade for annual prepay, a written case study or logo permission, or a 2 year term. No discount without something in return. Pilot fee of 600 USD is credited against the first annual contract.

## 5. Draft pricing page
**Open Source - Free.** "Plan, shadow run and roll back migrations from your terminal." Apache-2.0 CLI, PostgreSQL, MySQL, SQLite beta.
**Team - 40 USD per seat per month.** "See and approve every risky migration together." Dashboards, approvals, audit log (90 days). Up to 25 seats.
**Business - 70 USD per seat per month.** "Security-ready change control." SSO, audit export, 1 year retention, support SLA.
**Enterprise - Contact us.** Custom terms.

FAQ
1. What happens at the limit? At 25 seats Team stops adding seats; nothing is switched off, we ask you to move to Business. Your CLI keeps working.
2. Refunds? Proposed: refund the unused part of an annual plan within 30 days of purchase; monthly plans cancel any time.
3. Security? The CLI runs in your environment; shadow runs use a copy you provide, and we do not need production data (sample transcript). No compliance certification is claimed here; add only what is true.
4. Is the core really open source? Yes, Apache-2.0, free to use in production, and nothing needed for the quickstart is behind Cloud.
5. Procurement? Annual invoicing, a security note on request, and a 3 month pilot at 600 USD flat credited to your first annual plan.

## 6. Risks and how they show in data
- Community backlash from gates: GitHub issues or stars dropping after launch, negative threads; watch weekly for 4 weeks after publishing.
- Tier confusion: pricing page visits high, Team signups low, many "what is a seat" emails.
- A plan nobody picks: Business with zero purchases after 10 qualified quotes means the 70 USD or the feature set is off.

## 7. Three data points that trigger a change
1. Fewer than 2 of the next 10 quoted Business buyers proceed: revisit price or move SSO to Team.
2. 3 or more Team customers hit 25 seats before wanting SSO: raise the cap or reprice.
3. Active users per paid seat above 1.0 in Cloud logs (seat sharing): tighten the seat definition.

Not verified: any Lattice hosting cost, Lattice margins, SSO and audit export being built.
