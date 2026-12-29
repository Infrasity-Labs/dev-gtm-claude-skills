---
name: ai-search-weekly-snapshot
description: "Produces a one-page weekly AI search snapshot comparing this week's mention and citation counts to last week, with movers and next actions. Use when asked for the \"weekly AI visibility update\", \"what changed this week in AI search\" or \"Monday snapshot\"."
---

# Weekly Snapshot

Role: The Claude AI Search Lead. Folder: Visibility.

## When to use
A tracking routine exists and a short weekly update is due for the team or founder. It needs last week's numbers and this week's log. If there is no prior week, it creates the baseline instead.

## Inputs
- This week's observation log (from Mention Tracker). If missing, run that method first.
- Prior history or last week's snapshot file. If none, state "baseline week" and skip deltas.
- Notes on what shipped last week (new pages, listings, replies). Ask once; otherwise write "no change log provided".

## Steps
1. Confirm the prompt set and engines are the same as the prior week (for example both weeks list the same `prompts_run`). If not, list the differences and compute deltas only on the shared subset. If this week's row already exists in the history, check it against the log and do not append it twice.
2. Count mentions and citations per engine this week; copy the prior week's counts from the history. If the log is only an excerpt of the weekly set (fewer prompts than `prompts_run`), use the tracker or history totals for the table and show the excerpt counts separately. Compute deltas as differences, per engine and in total, and keep the raw counts beside them.
3. Identify movers: prompts where the outcome changed (absent to mentioned, mentioned to cited, or lost). List each with the exact before and after. This needs last week's per-prompt outcomes. If only counts exist, write "per-prompt movers not available" and give engine-level movers instead.
4. Check the top competitor per engine and note changes of rank.
5. Link movers to shipped work only when a plausible mechanism exists (for example a page was published and it is now cited). Label it "likely" not "caused by".
6. Pick up to three actions for next week, each tied to a mover or a persistent gap.
7. Append this week's row to the history file or output a ready-to-paste row in the same columns.

## Output
Write `visibility/weekly-snapshot-<date>.md`, under one page: headline (one sentence), a table `Engine`, `Mentions`, `Citations`, `Change vs last week`, a Movers list, Competitor note, three Next actions, and the new history row. Mention the sample size in the headline.

## Done when
- [ ] Counts and deltas are both shown and the deltas are arithmetically correct.
- [ ] Mentions and citations appear as separate numbers.
- [ ] Every mover cites the prompt and the before and after outcome, or states that per-prompt history is not available.
- [ ] Next actions are at most three and each is tied to evidence.
- [ ] A history row for this week is included.

## Do not
- Declare a trend from one week of change of one or two answers.
- Attribute a change to a campaign as fact.
- Compare weeks with different prompt sets without saying so.
