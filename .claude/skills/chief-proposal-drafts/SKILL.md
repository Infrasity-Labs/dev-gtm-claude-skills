---
name: chief-proposal-drafts
description: "Drafts a client proposal the day of the call: problem, scope, deliverables, timeline, price options and terms, from call notes. Use when someone says \"send the proposal today\", \"write the proposal for Brightline\" or \"turn my call notes into a proposal\"."
---

# Proposal Drafts

Role: The Claude Chief of Staff. Folder: Deals.

## When to use
A buyer has asked for a proposal and speed wins deals. The user provides the call notes and pricing facts. You draft a proposal in the buyer's words that the founder can send after a ten-minute review.

## Inputs
- Call notes or transcript plus notes. If missing, ask for the buyer's problem, goals and deadline.
- Pricing and packaging facts. If missing, ask for the price basis and mark it not provided.
- Buyer details: company, decision maker, procurement or security steps. If missing, list them as questions.
- Terms: payment, term, cancellation. If missing, mark "terms to be set by the founder".

## Steps
1. Extract the buyer's problem, goals, constraints, deadline and decision process from the notes, with quotes.
2. Write a one-paragraph summary of their situation in their words, then the outcome they want and how success is measured.
3. Define scope: deliverables, what is included, what is not, assumptions and what is needed from the buyer. List a timeline with dates starting from the proposed start.
4. Write price options by calling the pricing skill outputs or the provided prices: compute the total from seats, months and per-seat price, and show the arithmetic.
5. Add risk and security sections only with facts that the user provided; otherwise list open questions for the buyer.
6. Write next steps with dates and the acceptance method, and an expiry date for the price.
7. Draft the cover email (under 120 words) and an internal checklist of items the founder must confirm before sending.

## Output
Write `deals/proposal-<buyer-slug>-<date>.md` with: summary of their situation, outcomes, scope and exclusions, timeline, pricing with arithmetic, assumptions, next steps and expiry, cover email, pre-send checklist.

## Done when
- [ ] The proposal restates the buyer's problem using quotes from the notes.
- [ ] Scope includes explicit exclusions and assumptions.
- [ ] Totals are computed from provided prices and the arithmetic is shown.
- [ ] Next steps have dates and an expiry.
- [ ] A pre-send checklist lists facts not confirmed.

## Do not
- Invent features, security certifications, customers or prices.
- Send anything; the user reviews first.
- Offer discounts that the user did not authorise.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
