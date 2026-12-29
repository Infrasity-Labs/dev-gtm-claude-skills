---
name: growth-weekly-digest
description: "Writes a weekly growth digest for the team or investors: headline metrics versus last week, what moved and why, experiments, and decisions needed, from real data. Use when asked for a \"weekly growth update\", \"growth digest\" or \"Monday metrics summary\"."
---

# Weekly Digest

Role: The Claude Head of Growth. Folder: Lifecycle.

## When to use
A head of growth wants a consistent 1 page weekly report that shows the funnel, experiments and blockers and ends with clear asks, drawn from a spreadsheet or dashboard export.

## Inputs
- This week and last week metrics: visits, signups, activated, paying teams, MRR, channel splits (as a stand-in for the numbers). Missing: ask for the two periods; do not extrapolate. If only monthly data exists, compare the two latest full months, say at the top that the digest is month over month, and do not invent weekly numbers.
- Active experiments and launches this week. Missing: say none was reported.
- The goals and targets (for example from `growth-model/channel-targets-*.md`). Missing: report without target comparison.

## Steps
1. Check the data first: same definitions and windows period over period, partial periods flagged, anomalies noted (a launch, an outage, bot traffic).
2. Compute week over week change for each metric in absolute and percent terms, and the run rate against the target pace. Show the arithmetic where a number is derived.
3. Write the headline: the one thing that matters this week, in one sentence, with the number.
4. Explain movement with evidence: link a change to a channel, page, launch or experiment only when data supports it; otherwise write "cause not established" and list what to check.
5. Summarise experiments: running, finished (with the decision), and next, with the expected readout date.
6. List 3 risks or blockers with the owner and the date they become a problem.
7. End with Decisions needed (max 3, each with a recommended answer) and Next week focus (3 bullets, each tied to a goal tree leaf or a target).
8. Keep the prose (everything except tables and headings) under 400 words, and count it with a tool, so a busy reader finishes it; keep the table complete and include metrics that went down.

## Output
Write `lifecycle/weekly-digest-<date>.md` with: Headline; Metrics table (this week, last week, change, vs target pace); What moved and why (evidence or not established); Experiments; Risks; Decisions needed with recommendation; Next week focus.

## Done when
- [ ] The metrics table shows this week, last week, absolute and percent change, and any derived number has its arithmetic.
- [ ] The headline is one sentence with a number.
- [ ] Causes are either evidence-backed or marked not established.
- [ ] Decisions needed are limited to 3 and each includes a recommendation.
- [ ] The prose part is under 400 words.

## Do not
- Do not explain every wiggle as a trend.
- Do not compare partial and full weeks.
- Do not omit metrics that went down.
- Do not invent causes or targets.
