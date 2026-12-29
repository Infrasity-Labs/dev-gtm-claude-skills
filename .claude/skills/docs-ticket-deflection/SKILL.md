---
name: docs-ticket-deflection
description: "Estimates and tracks how many support tickets docs prevent or could prevent, with method, caveats and a list of docs fixes by ticket volume. Use when asked 'ticket deflection', 'do docs reduce support load' or 'prove docs ROI'."
---

# Ticket Deflection

Role: The Claude Docs Lead. Folder: Docs Metrics.

## When to use
Support load is a cost and the owner wants to show docs impact. Deflection is hard to measure honestly; this skill gives a defensible method and a list of repeat tickets that docs can remove.

## Inputs
- Ticket data by category, with dates. If missing, ask for 3 months of tickets with categories.
- Docs changes shipped with dates, and the tickets they target. If missing, list candidates instead.
- Cost per ticket or support hours, if the user can provide them. If not, report counts only and skip money.

## Steps
1. Tag each ticket as answerable by an existing page (including a page that exists but is wrong or incomplete, flagged "repair"), answerable by a page that should exist, or not a docs matter. Count each class and check that the counts add to the total.
2. Define deflection indicators you can measure: tickets per category per month before and after a fix, sessions on the help page followed by no ticket, and the share of tickets where the agent replied with a docs link.
3. For each shipped docs fix compare ticket counts in the same category for equal windows before and after. Show counts and window lengths. If no fix has shipped or the tickets have no dates, write "no comparison possible" and define the comparison to run later: category, window length and where the counts come from.
4. Control for confounders: product releases, user growth, seasonality. State each that applies and hold back any causal claim you cannot defend.
5. Compute potential deflection: the count of tickets answerable by docs multiplied by a stated assumption, shown as a range with the assumption visible. If the cost per ticket is supplied, convert to hours or money, marked as an estimate.
6. List the top 5 repeat questions to fix next, with the page to write or repair.
7. Define the ongoing tracker: categories, monthly counts, docs link usage, and the review cadence.

## Output
Write `docs-metrics/ticket-deflection-<date>.md` with: classification counts; before and after table per fix; confounders; potential deflection range with assumptions; top 5 repeat questions; tracker definition; caveats.

## Done when
- [ ] Each ticket is classified and counts add to the total.
- [ ] Before and after comparisons show equal windows and counts, or the output states that no comparison is possible and defines how it will be run.
- [ ] Confounders are listed, and no causal claim exceeds the evidence.
- [ ] Estimates show their assumptions and are labelled estimates.
- [ ] The top 5 repeat questions have a page action.

## Do not
- Do not claim deflection from falling ticket volume alone.
- Do not invent cost per ticket.
- Do not present the upper end of a range as the result.
