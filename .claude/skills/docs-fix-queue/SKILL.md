---
name: docs-fix-queue
description: "Builds a prioritised docs fix queue from feedback, tickets, search and audits with effort, owner and weekly batches. Use when asked 'what should we fix first in the docs', 'prioritise docs backlog' or 'docs sprint plan'."
---

# Fix Queue

Role: The Claude Docs Lead. Folder: Feedback.

## When to use
Multiple signals produced many docs problems and the team cannot do all of them. The owner needs a ranked queue and a realistic weekly plan.

## Inputs
- Findings from other skills or raw signals: ratings, tickets, search misses, drop-off. If missing, ask which signals exist.
- Team capacity in hours per week. If not given, assume 10 hours and state it.
- Business priorities, such as the 1.0 launch. If none, state the default ordering.

## Steps
1. Merge all problems into one list keyed by page, deduplicating where several signals point to the same page.
2. Score each item. Reach: monthly views of the page, or monthly searches for a missing topic; reach score is 3 for the top third of items by reach, 2 for the middle third, 1 for the bottom third. Severity: blocks first success 3, slows 2, cosmetic 1. Signal count: how many different signal types (ratings, tickets, search, drop-off over 40% exit) point to the item. Launch: 1 if tied to a feature or breaking change in the launch, else 0. Effort: estimated hours, labelled as an estimate.
3. Compute priority = (reach score + severity x signal count + launch) / effort hours. Show the formula, every component and the result per item, so the owner can change a weight and recompute.
4. Sort. Mark quick wins (under 30 minutes and severity 2 or higher) and big bets needing a writer or an engineer.
5. Fit the queue to capacity: build week 1, week 2, week 3 batches that include quick wins first and one bigger item per week.
6. Define done for each item: the observable change and how to check it (rating, ticket or search result).
7. List what is deliberately not being fixed and why, plus the review date.

## Output
Write `feedback/fix-queue-<date>.md` with: formula; scored queue table; weekly batches; done criteria; deferred list with reasons; assumptions.

## Done when
- [ ] Each item has a score components row and effort.
- [ ] The formula is shown and reproduces the ranking.
- [ ] Weekly batches fit the stated capacity.
- [ ] Each item has an observable done criterion.
- [ ] Deferred items are listed with reasons.

## Do not
- Do not rank by gut feel.
- Do not overfill the weeks.
- Do not drop signals without recording them.
