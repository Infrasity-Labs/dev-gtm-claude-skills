---
name: devrel-feature-asks
description: "Turns feature requests into a ranked asks brief with the underlying job, evidence, workarounds and options for product. Use when asked for \"feature requests summary\", \"what do developers want\" or \"feature ask brief\"."
---

# Feature Asks

Role: The Claude Head of DevRel. Folder: Feedback Loop.

## When to use
Requests such as "export as JSON" or "audit log" come in, and product needs the problem behind each, how many people want it and which are strategic. The brief is for a product manager or founder.

## Inputs
- Feature-like items. If missing, ask for the log or issue labels.
- Product roadmap or constraints. If missing, assume none and state it.
- Customer type for each request: paying team, design partner, prospect, external user.

## Steps
1. Extract every request and rewrite it as a job: "When I ..., I need ..., so that ...". Keep the original wording beside it.
2. Group requests by underlying job (for example "feed the plan into an approval workflow" covers JSON plan output and exit codes). Count distinct requesters and note customer types.
3. For each group list what people do today (workaround) and its cost, using the item text only.
4. Offer 2 or 3 solution options per top group, from smallest (a flag, a docs recipe) to largest, with the DevRel view of the effect on adoption. Mark effort as a guess for engineering to estimate.
5. Check for existing coverage: read the docs and changelog, record URLs, and note any requests that the product already solves (a docs problem). If the docs or changelog cannot be opened (private, not provided), write "coverage not checked" per group, use only the product brief as evidence for what exists, and list the pages to check.
6. Rank with transparent rules: requesters count, presence of paying or design partners, link to the launch theme, and size of workaround. Show the table and a short rationale.
7. Write the recommendation of the top 3 asks with the proposed next step (decide, spec, docs recipe, decline with reason), and a reply draft for requesters that does not promise delivery.

## Output
One file `feedback-loop/feature-asks-<date>.md` with: Ask groups (job, requesters, workaround), Options, Existing coverage check, Ranking table, Top 3 recommendations, Requester reply drafts.

## Done when
- [ ] Every request is mapped to a job-to-be-done group with distinct requester counts.
- [ ] Workarounds are described from the evidence.
- [ ] Top groups have at least 2 options with different effort.
- [ ] Ranking rules are shown and applied.
- [ ] Reply drafts avoid delivery promises.

## Do not
- Do not treat the loudest request as the most common.
- Do not guess engineering effort as a fact.
- Do not promise features or dates to requesters.
- Do not invent customer revenue.
