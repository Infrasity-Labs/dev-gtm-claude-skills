---
name: growth-test-backlog
description: "Produces a prioritised experiment backlog with hypotheses, ICE or PIE scoring, evidence and a 6 week run order, from funnel data and observed friction. Use when asked for a \"test backlog\", \"what experiments should we run\" or \"prioritise growth ideas\"."
---

# Test Backlog

Role: The Claude Head of Growth. Folder: Experiments.

## When to use
A small team has scattered ideas and no system. A growth lead wants a ranked backlog tied to the biggest funnel leaks, with ideas that fit the traffic they have.

## Inputs
- Funnel data and known leaks (`growth-model/funnel-map-*.md`). Missing: ask for the funnel; without it, mark scoring as judgement.
- Raw idea list from team, support, sales. Missing: generate ideas from the audits and flows.
- Traffic available to each surface and engineering capacity per week. Missing: assume 1 engineer-day per week and flag it.

## Steps
1. Collect ideas from every source into one list: funnel leaks, onboarding and form audit outputs, support patterns, competitor pages opened (record URLs), team suggestions. Give each an id.
2. Rewrite each idea as a hypothesis: "Because [evidence], changing [X] for [segment] will increase [metric] by [direction]." Remove ideas with no evidence and no hypothesis.
3. Check feasibility with traffic: for each surface estimate weekly visitors and conversions. If the test would need over 8 weeks of traffic to detect a meaningful effect, label it "not testable by A/B", and route it to ship-and-measure or qualitative research.
4. Score with ICE (impact, confidence, ease, 1 to 10) with a one-line reason for impact and confidence. Impact must reference the stage size from the funnel, not a feeling.
5. Sort. Apply tie-break rules: earlier in the funnel with bigger user counts first, cheaper first, bundle compatible ideas that touch separate surfaces so they can run at once.
6. Build a 6 week run order with owners, start dates, and readout dates; keep the work in progress to one test per surface at a time and at most one new build per week. Note any launch inside the window as a risk to the readouts.
7. Add the parking lot: ideas not run and why. Add the log template: id, hypothesis, result, decision, learning.
8. Return the backlog table and the run order.

## Output
Write `experiments/test-backlog-<date>.md` with: Sources; Backlog table (id, hypothesis, evidence, surface, metric, ICE with reasons, testable by A/B?); Run order (6 weeks); Parking lot; Log template.

## Done when
- [ ] Each idea is a hypothesis with evidence and a primary metric.
- [ ] Ideas are flagged testable by A/B or not, with the traffic reasoning.
- [ ] ICE scores include a reason for impact and confidence tied to the funnel.
- [ ] A 6 week run order has owners and readout dates and caps concurrent tests per surface.
- [ ] A parking lot lists dropped ideas and reasons.

## Do not
- Do not score by enthusiasm; cite evidence.
- Do not schedule A/B tests the traffic cannot power.
- Do not run two tests on the same surface at once.
- Do not keep ideas with no metric.
