---
name: gtm-tier-builder
description: "Designs good, better, best pricing tiers with feature gates, limits, price points and an upgrade path, written as a draft pricing page and an internal rationale. Use when a founder asks \"what goes in each plan\", \"build our pricing tiers\" or \"what should be free versus paid\"."
---

# Tier Builder

Role: The Claude GTM Co-founder. Folder: Pricing.

## When to use
A pricing model is chosen, and the founder must split features between free or open source and paid plans. They need gates that are fair to developers, defensible to finance buyers and easy to sell.

## Inputs
- Product brief and feature list. If missing, ask for a list of features and mark which are open source.
- Chosen pricing model and any current price (gtm-pricing-models output). If missing, assume the current price in the brief.
- Cost to serve or hosting costs, if known. If unknown, state that margins are unverified.

## Steps
1. List every feature and capability and tag each with who values it most: individual engineer, team lead, platform head, security or compliance.
2. Apply the gate rule: keep what individuals need to succeed free; charge for what teams need to coordinate (approvals, shared dashboards, roles, audit logs, SSO, support, SLAs). Never gate a thing that blocks the quickstart.
3. Draft 3 tiers (for example Open Source, Team, Business) plus an Enterprise contact tier. For each write target buyer, included features, limits, price and the single trigger that moves a customer up.
4. Choose price points with a method: anchor to the cost of the problem the product avoids (an hour of downtime, engineer hours per month), compare with competitor prices, and show the calculation. Use pricing pages from earlier research if present; otherwise open at least 2 competitor pricing pages now and record URL and date. Write "not published" when a page hides prices.
5. Write annual versus monthly terms, discounts policy (max discount and what is traded for it) and how seats or units are counted.
6. Write the draft pricing page copy: tier names, one-line promise, feature list, FAQ with 5 answers (what happens at the limit, refunds, security, open source license, procurement).
7. List the risks: community backlash from gates, tier confusion, a plan nobody picks, and how each shows up in data.

## Output
Write `pricing/tier-builder-<date>.md` with the feature gate table, the tier definitions, price calculation, discount rules, the pricing page draft, FAQ, risks and the 3 data points that would trigger a change.

## Done when
- [ ] Every feature is assigned to a tier or marked free with a reason.
- [ ] Each tier has a target buyer, price, limits and an upgrade trigger.
- [ ] Price points come with a shown calculation and labelled assumptions.
- [ ] The discount policy states a ceiling and what the buyer gives in return.
- [ ] The pricing page draft includes an FAQ of 5 answers.

## Do not
- Gate features that stop a developer reaching first value.
- Invent hosting costs or margins.
- Create more than 4 tiers for a seed stage product.
- Copy competitor tiers without a reason tied to this product.
