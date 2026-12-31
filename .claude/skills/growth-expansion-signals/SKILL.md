---
name: growth-expansion-signals
description: "Produces an expansion signal report for existing paying or active teams: usage, seat and feature signals, risk flags and a ranked expansion list with the play for each. Use when asked for \"expansion signals\", \"who should upgrade\" or \"find upsell opportunities\"."
---

# Expansion Signals

Role: The Claude Head of Growth. Folder: Product-Led Sales.

## When to use
There are paying or pilot teams and the founder wants revenue growth from them: more seats, more databases, a higher plan. They have usage by account and want signals separated from guesswork.

## Inputs
- Account usage, seats, plan and billing data. Missing: ask for it; without data, produce the signal list and the query spec. If seat counts are absent, state that active users stand in for seats and invites for pending seats.
- Plan definitions and pricing.
- Account health notes (support tickets, renewals). Missing: mark health unknown.

## Steps
1. Define expansion paths for this product: more seats, more teams or databases, moving from pilot to a paid plan, moving to a custom plan for SSO or audit needs.
2. Define signals for each path with thresholds: active users above paid seats or near the seat count, invites pending, usage growth over 3 weeks, a second database type connected, approvals use, security or SSO page views, power users outside the paying team.
3. Compute the signals per account from the data and show the table with the counts. Classify each account: expand now, expand soon, stable, at risk. Mark signals that need history as not computable when only a snapshot exists.
4. Add risk flags that block expansion: falling usage, no logins by admins, an open critical bug, a champion who left, a pilot ending without usage. Do not push expansion at an at-risk account; route it to a rescue play.
5. Write the play per account: the message and the person (customer success or founder), the value story from their own usage, and the price effect computed from the stated seat price, shown with arithmetic.
6. Estimate the potential revenue as a range and label it "potential, not forecast"; include the assumptions about conversion.
7. Set the follow-up: owner, date and the signal that closes the play.
8. Return the ranked list.

## Output
Write `product-led-sales/expansion-signals-<date>.md` with: Expansion paths; Signal definitions and thresholds; Account table with counts and class; Risk flags; Plays with price arithmetic; Potential range; Follow-up plan.

## Done when
- [ ] Signals are defined with thresholds and computed from provided data with counts.
- [ ] Every account is classified and at-risk accounts are routed to a rescue play.
- [ ] Price effects use the stated seat price with shown arithmetic.
- [ ] Potential revenue is a range labelled as not a forecast.
- [ ] Each play has an owner and date.

## Do not
- Do not push expansion on accounts with risk flags.
- Do not invent usage or seat numbers.
- Do not forecast revenue as certain.
- Do not message users who are not the account contacts without a policy basis.
