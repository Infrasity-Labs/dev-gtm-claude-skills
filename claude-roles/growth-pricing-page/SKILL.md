---
name: growth-pricing-page
description: "Produces a pricing page teardown and a rewritten page structure with plan names, tier copy, FAQ and a comparison against researched competitor pricing pages. Use when asked to \"fix our pricing page\", \"review pricing\" or \"write pricing page copy\"."
---

# Pricing Page

Role: The Claude Head of Growth. Folder: Pricing.

## When to use
A developer tool has pricing that buyers misread, or a pricing page with only a table. A growth lead wants a page that lets the right buyer self-qualify and the platform lead justify it internally.

## Inputs
- Current pricing and plans and the pricing page URL if public. Missing: ask for current plans.
- Buyer profile and the common objections (from sales calls, support, lost deals). Missing: use the brief and flag objections as inferred.
- Conversion data from the pricing page. Missing: state none was provided.

## Steps
1. Open the current pricing page if it exists and 3 to 4 competitor pricing pages (for example Flyway, Liquibase, Atlas for the sample brief). Record every URL and date. Note only facts stated: plan names, price metric, free tier, what gates features, whether pricing is public or contact-sales. If a pricing URL redirects or shows no price, write "not stated" and say where it redirected. A search summary is not a source; open the page.
2. Audit the current page against: price metric clarity (per seat, per usage, flat), who each plan is for, a recommended plan, free tier explanation, annual versus monthly, a path for pilots, what happens at limits, security and procurement info, FAQ for the top objections. If there is no current page, score the pricing as stated in the brief, mark page-only items "not assessable", and put undefined terms (for example what a seat is) on an open-questions list instead of inventing them.
3. Define each plan as a sentence: "For [who] who need [job]". Name plans by the buyer or stage, not by jargon. Make the open-source versus paid boundary explicit: what stays free and why that is trustworthy.
4. Write the page: hero line, the plan cards (price, metric, the features the inputs support up to 7, paid-only lever first; never pad), the comparison table, a section for pilot or procurement, FAQ of 8 questions answered from facts given (list unanswerable ones as open questions), and a closing CTA.
5. Add a value justification block for the platform lead: a worked example with their inputs, with arithmetic using only the user's price and clearly labelled assumptions (for example cost of an engineer-hour is the reader's number).
6. Check consistency: every number on the page matches the brief, no feature is promised that is not shipped, and the enterprise path says what it includes truthfully.
7. List the tests to run on the page (annual toggle, recommended badge, price anchor) with the primary metric, and risks (anchoring on seats may discourage invites).
8. Return the page copy and the teardown.

## Output
Write `pricing/pricing-page-<date>.md` with: Sources opened; Competitor pricing facts table; Audit scorecard; Plan definitions; Full page copy (sections in order); FAQ; Consistency check; Test list.

## Done when
- [ ] Competitor facts come from pages with URLs and dates, and unstated items say not stated.
- [ ] The audit scorecard covers every named criterion with a finding.
- [ ] The page copy contains hero, plan cards, comparison, pilot or procurement section and FAQ.
- [ ] All numbers match the user prices and no unshipped feature is promised.
- [ ] At least 2 tests with a primary metric are listed.

## Do not
- Do not state competitor prices from memory.
- Do not invent discounts, customer logos or savings.
- Do not hide the free option to push paid.
- Do not use "contact us" as the only path for small teams.
