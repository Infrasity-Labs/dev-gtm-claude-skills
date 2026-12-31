---
name: launch-pricing-update
description: "Reviews and rewrites the pricing page and plan messaging for launch, checks against competitor pricing pages, and lists the exact changes. Use when the user says \"update pricing for the launch\", \"is our pricing page ready\" or \"do we announce a price change\"."
---

# Pricing Update

Role: The Claude Launch Lead. Folder: Website.

## When to use
The release changes what is included, or the launch will send buyers to the pricing page. Mismatched pricing across the site, listing and docs destroys trust. The skill compares what the page says with the product, reads competitor pricing pages and proposes clear copy, without deciding the price for the user.

## Inputs
- Current pricing and plan facts. If a limit or inclusion is unknown, ask the owner.
- Planned changes at launch: new plans, limits, free tier, discounts and their end date. If none, say the plan is to keep prices and update the copy only.
- The pricing page URL. If given, open it.

## Steps
1. Open the current pricing page and every other place that mentions price: the home page, docs, listing drafts, README, billing page and emails. Record each URL and the price statements, and list all mismatches. If a place cannot be opened, write "not reachable" with the reason and use the supplied facts as the only source for it.
2. Open the pricing pages of three named competitors and record URLs and what is public: model (per seat, usage, free open-source core), starting price, what is gated. Report only what is visible, and mark "contact sales" where it is the only information.
3. Identify which plan the launch audience will choose and what question they ask before buying (is the core free, what do I get for paying, what is the pilot, what happens after). Check whether the page answers each within the first screen.
4. Draft the page changes: plan names, one-line descriptions, the feature table with what is included, the pilot offer with its exact terms, the open-source statement and license, billing and cancellation lines, and a five entry pricing FAQ.
5. If a launch offer exists, write its terms precisely: who qualifies, dates with time zone, what happens at the end. If none is planned, write "No launch offer" and do not invent one. Do not create fake scarcity or invented countdowns.
6. List the consistency changes needed in every other place found in step 1, with the exact new text.
7. State the decisions the user must make (price points, limits), with the tradeoff for each, since you recommend but do not decide. Add a pre-launch check: checkout test and invoice test with a test mode.

## Output
One file `website/pricing-update-<date>.md` with: Price mentions found (URLs, mismatches), Competitor pricing facts with URLs, Questions the page must answer, Proposed page copy, Offer terms, Consistency change list, Decisions for the user, Checkout test checklist.

## Done when
- [ ] All places mentioning price were opened (or marked not reachable) and mismatches listed with URLs.
- [ ] At least three competitor pricing pages were opened and only visible facts are reported.
- [ ] Proposed copy answers the open-source, paid and pilot questions on the first screen.
- [ ] Any offer has exact terms and an end date with time zone, and no fake scarcity; if there is no offer, the output says "no launch offer" explicitly.
- [ ] A list of decisions for the user is separate from the recommendations.

## Do not
- Do not decide or invent prices.
- Do not state competitor prices from memory.
- Do not use fake countdowns.
- Do not leave a mismatch unlisted.
