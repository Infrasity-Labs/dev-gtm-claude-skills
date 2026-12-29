---
name: gtm-pilot-offers
description: "Designs a time-boxed paid pilot offer for a developer product: scope, price, success criteria, conversion terms and a one-page offer ready to send. Use when a founder says \"design our pilot\", \"what should we offer design partners\" or \"buyers like it but will not commit\"."
---

# Pilot Offers

Role: The Claude GTM Co-founder. Folder: Pricing.

## When to use
Buyers are interested but cannot sign an annual contract for an unproven tool. The founder wants a paid, scoped pilot that proves value in weeks and converts to a standard plan without renegotiation.

## Inputs
- Product brief with price and any current pilot terms (which lists a 3 month pilot at a flat 600 USD). If missing, ask for list price and typical deployment effort.
- The target buyer and their likely objections (from gtm-persona-notes). If missing, assume a platform lead with a security reviewer.
- Founder capacity: total founder hours per week available for all pilots, and hours per pilot per week. If missing, assume 8 hours per week in total and 4 hours per pilot per week.

## Steps
1. Define the pilot goal as one measurable outcome in the buyer's world (for example every migration on one service runs through shadow run for 6 weeks with a lock risk report) and the evidence the buyer will accept.
2. Set scope boundaries: one team, one environment, named integrations, named support channel, who must be involved, what is out of scope. A pilot that tries to do everything has no end.
3. Set duration (usually 30 to 90 days) and checkpoints at week 1, the midpoint and the end, each with a deliverable and a decision.
4. Price it: paid pilots filter tourists. Use a flat fee that is small enough for a team budget and credited against the first annual contract. Show how the fee compares with list price and say what happens if the buyer stops.
5. Write success criteria (3 to 5, numeric where possible, each with how it is measured and by whom), then the conversion offer: price, term and what changes after success. Decide in advance what counts as a fail and what happens.
6. Check capacity: hours per pilot per week times concurrent pilots must not exceed the total hours available. Set the cap on concurrent pilots from that and write the maths.
7. Write the one-page offer: goal, scope, timeline, price and credit, success criteria, what we need from you, conversion terms and a signature line for agreement by email.
8. List the 5 objections and the answers, including security review and data access.

## Output
Write `pricing/pilot-offer-<date>.md` with the offer page (ready to send), an internal sheet with capacity maths, risks, the conversion decision tree and the objection answers.

## Done when
- [ ] Offer states one measurable goal, scope, duration, price and the conversion terms.
- [ ] There are 3 to 5 success criteria each with a measure and an owner.
- [ ] The pilot fee is shown as credited or not credited against the contract.
- [ ] Founder capacity is calculated with a cap on concurrent pilots.
- [ ] Fail and extension rules are written down.

## Do not
- Offer an open-ended free pilot.
- Promise custom features without a written scope.
- Invent customer data or results.
- Leave out what the buyer must provide, such as access and a named contact.
