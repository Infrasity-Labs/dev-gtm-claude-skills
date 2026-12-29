---
name: growth-usage-limits
description: "Produces a free-tier and usage limit design: which limits to set, where they sit versus value, the numbers to test and how they connect to upgrades. Use when asked to \"set our free limits\", \"what should the free plan include\" or \"design usage caps\"."
---

# Usage Limits

Role: The Claude Head of Growth. Folder: Pricing.

## When to use
An open-source or freemium tool needs a boundary between free and paid that does not punish learning but does capture teams who get serious value. They have usage data or can describe the product units.

## Inputs
- Product units that scale with value (databases, projects, runs, seats, environments, history retention).. Missing: ask which units exist.
- Usage distribution per account. Missing: use ranges as assumptions and say limit numbers are hypotheses to test.
- Costs to serve per unit (hosting, storage). Missing: mark cost "not provided".

## Steps
1. List candidate limit metrics: seats, projects, environments, retention of audit history, shadow runs per month, approvals, support tier, SSO. Tag each as value metric (grows when the customer gets value), cost metric, or collaboration or security gate.
2. Choose the primary paid lever. Principle: gate what teams and companies need (collaboration, approvals, audit, SSO), not what individual developers need to learn and trust the tool. Keep the core open source behaviour intact.
3. Use the usage data: for each candidate limit, compute in code how many accounts would be at or above it at several threshold values, split by account type (company, team, individual) and by plan (free versus paid or pilot, since the free accounts are who a limit would hit). Show a table and state the comparison direction.
4. Propose the free limits so that an individual or small team is never blocked from first value, and fewer than a small share of active accounts hit it (state the share you target, as a judgement).
5. Write the behaviour at the limit: soft warning at 80 percent, grace, clear message, no data loss, never delete or lock out production workflows. State what happens to automations.
6. Design the visibility: usage meter location, email at thresholds, what the upgrade path shows.
7. List risks: a limit that blocks the first week hurts activation; a limit that is too generous leaves revenue. Define the metric for each and the review date.
8. Write the final spec table and the tests to run.

## Output
Write `pricing/usage-limits-<date>.md` with: Candidate metrics and tags; Primary lever and reasoning; Threshold table using the data; Proposed free and paid limits; At-limit behaviour; Visibility plan; Risks and metrics; Tests.

## Done when
- [ ] Every candidate metric is tagged as value, cost or gate.
- [ ] The threshold table shows how many accounts of each type fall above each value, from provided data or stated assumptions.
- [ ] At-limit behaviour covers warning, grace and no data loss.
- [ ] Limits are labelled as hypotheses to test with a review date.
- [ ] The primary paid lever is justified.

## Do not
- Do not block a user from first value with a limit.
- Do not invent usage distributions.
- Do not delete or disable customer data at a limit.
- Do not gate the open source core features.
