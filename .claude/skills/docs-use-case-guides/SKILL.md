---
name: docs-use-case-guides
description: "Writes use-case guides that teach the jobs customers hire the product for, end to end, from goal to verified result. Use when asked 'write a guide for X', 'what guides should we have' or 'docs only describe features, not jobs'."
---

# Use-Case Guides

Role: The Claude Docs Lead. Folder: Guides.

## When to use
Docs are organised by feature, so readers cannot find how to accomplish a goal. The owner can name customer jobs or wants help finding them from sales, tickets and the brief.

## Inputs
- Jobs to be done: calls, tickets, search logs. If missing, ask for the three most common reasons customers adopt the product; else infer from the brief and label them assumed.
- Product facts and working commands. If the product cannot be run, mark outputs not verified.
- Existing guides, to avoid duplicates.

## Steps
1. Name 5 candidate jobs in the form 'verb + object + condition' and give evidence for each. Pick the top one or two by evidence.
2. Define the reader, their starting state, the final state and the proof that it worked.
3. Outline the guide: situation, decision points with a recommended default, steps, verification, rollback or undo, and what to do next.
4. Write the steps with commands, config and expected output. Each step ends with a visible checkpoint.
5. Add a 'when this is not the right approach' section naming alternatives, including competitor tools only if verified from their docs.
6. Add a troubleshooting block covering the three most likely failures, using ticket evidence when available.
7. Run a self review: could the reader finish without leaving the page except for linked prerequisites? List every missing dependency page.

## Output
Write `guides/use-case-guides-<date>.md` containing the evidence table of candidate jobs, then the full guide or guides ready to publish, then a list of linked pages to create.

## Done when
- [ ] Guide goal, starting state and proof of success are stated.
- [ ] Each step has a command or action and a checkpoint.
- [ ] A rollback or undo path and a troubleshooting block are included.
- [ ] Job selection cites evidence or labels it assumed.
- [ ] Outputs not run are marked not verified.

## Do not
- Do not write feature tours disguised as guides.
- Do not invent customer stories or numbers.
- Do not make the reader jump between five pages to finish.
