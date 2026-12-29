---
name: gtm-proposal-drafts
description: "Drafts a short proposal or order form for a developer product deal, including the problem in the buyer's words, scope, price, terms, success criteria and next steps. Use when a founder says \"write the proposal\", \"send them a quote\" or \"they asked for pricing\"."
---

# Proposal Drafts

Role: The Claude GTM Co-founder. Folder: Founder Sales.

## When to use
A buyer has confirmed the problem and asked for a price, or a pilot is agreed. The founder needs a clear 1 to 2 page document an engineer, a manager and a procurement person can all approve.

## Inputs
- Call notes with the buyer's pains, stakeholders and constraints (gtm-call-notes output). If missing, ask for the pain, the buyers' names and roles and what was said about price.
- Pricing and tiers or the pilot offer (gtm-tier-builder, gtm-pilot-offers). If missing, use the brief.
- Terms the founder can accept: payment, discounts, term length, security paperwork. If missing, use standard terms and mark them for legal review.

## Steps
1. Write the first paragraph in the buyer's words: the problem, the cost of it as they said it, and the outcome they asked for. If the cost was not stated, write that it was not quantified and do not invent one.
2. State the proposal in one sentence: what you will deliver, to whom, by when, for how much.
3. Write scope: included, excluded, what the buyer must provide (access, a named contact, a window for testing). Write quantities such as seats, environments and databases. If a quantity was not discussed, write "to confirm" and list it as an open item; do not pick a number.
4. Write success criteria (3 to 5 measurable items) and the review date, then what happens if they are met: conversion price and term. If the start date is not fixed, state the review date as a rule (start plus 90 days) and add one worked example date labelled illustrative.
5. Write the price table: item, unit, quantity, price, total, billing terms, and any pilot credit. Show the total, taxes treatment (excluding tax unless stated) and validity period.
6. Write the security and legal section as links and short statements only about things that exist (license, data handling, a security doc); mark missing items as available on request only if true, otherwise state not yet available. Add a line for legal review.
7. Prepare for the economic buyer: put a 5 line summary at the very top that an exec can read alone (line 1 the problem in the buyer's words, line 2 the one-sentence offer from step 2, then price, goal and decision path; the sections from steps 1 and 2 follow in detail), and an appendix FAQ for the evaluator.
8. Add the timeline with dated steps and the acceptance method (reply with "approved" or a signed order form).
9. Write the cover email under 100 words.

## Output
Write `founder-sales/proposal-<company>-<date>.md` with the executive summary, scope, success criteria, price table, terms, timeline, FAQ appendix and cover email. List assumptions and open items at the end.

## Done when
- [ ] The proposal begins with the buyer's problem in their words and a one-sentence offer.
- [ ] Scope has included, excluded and buyer responsibilities.
- [ ] Price table totals correctly and states validity and billing terms.
- [ ] Success criteria are measurable with a review date.
- [ ] Assumptions and open items, including legal review, are listed.

## Do not
- Invent terms, certifications or SLAs that do not exist.
- Bury the price after pages of features.
- Offer a discount without a trade.
- Send a proposal before the buyer has confirmed the problem.
