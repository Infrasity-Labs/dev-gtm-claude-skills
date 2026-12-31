---
name: github-feature-votes
description: "Ranks feature requests using issue reactions, discussions and other evidence, and produces a transparent demand summary for the roadmap. Use for \"which features do users want\", \"feature request ranking\" or \"what should we build next\"."
---

# Feature Votes

Role: The Claude GitHub Marketer. Folder: Issues & Asks.

## When to use
Feature asks arrive scattered across issues, discussions and sales calls. A raw thumbs count biases toward old and loud issues. This skill makes the evidence visible and links asks to users and segments.

## Inputs
- Issues and discussions export.
- Optional: customer requests from calls or design partners. If none, say so; use only public data.
- ICP from the product brief to weigh asks.

## Steps
1. Pull all feature asks and group duplicates by intent (for example database support, notifications, integrations, examples). Record URLs.
2. For each group record: number of issues, total thumbs and comments, age, distinct requesters, workarounds mentioned, and whether requesters match the ICP.
3. Normalise: demand per month since the first ask, so new requests are not hidden by old ones. Use signals = thumbs + distinct requesters, months = max(1, days since the earliest ask in the group / 30.4), demand per month = signals / months. Show the formula and the run date, and compute with real arithmetic (a script), never by eye. Comments are reported but kept out of the formula.
4. Score each group on demand (1 to 5: ceil(5 x group demand per month / highest demand per month), evidence), ICP fit (1 to 5, evidence only if the issue text states the requester's setup, else judgement) and strategic fit (1 to 5, with the reason, always judgement). Keep evidence and judgement in separate columns and never blend them into one hidden total.
5. Check the competitor angle: open competitor docs or issue trackers to see whether the feature exists there. Record URLs; mark "not verified" otherwise.
6. Rank the groups, write a one-paragraph product rationale for the top 5 (or for all groups if fewer than 5), and propose a reply to give requesters (no promises).
7. Suggest a voting process: use reactions on a pinned issue or a Discussions category, with a note on how often it is reviewed.

## Output
Write `issues-and-asks/feature-votes-<date>.md`: Group table with counts and normalised demand, Scores, Top 5 rationale, Competitor check, Requester reply, Voting process.

## Done when
- [ ] Requests are grouped by intent with counts from the data.
- [ ] Demand is normalised by time with the formula shown.
- [ ] Scores are separated into evidence and judgement.
- [ ] A requester reply and a voting process are provided.

## Do not
- Do not treat thumbs as a decision.
- Do not promise a feature or date in the reply.
- Do not mix in private customer data without permission.
