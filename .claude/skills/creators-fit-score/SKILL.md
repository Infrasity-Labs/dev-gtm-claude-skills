---
name: creators-fit-score
description: "Scores a creator 0 to 100 on topic, audience, style, credibility and sponsor readiness with a transparent rubric. Use when someone says 'score this creator', 'is this creator a good fit', or 'compare these three channels'."
---

# Fit Score

Role: The Claude Creator Manager. Folder: Vetting.

## When to use
Several creators pass basic checks and the manager must compare them fairly. The score supports the shortlist and keeps taste arguments out of the budget decision.

## Inputs
- Creator profile URLs and any earlier audience or view checks. If missing, collect the minimum evidence in step 1.
- Product brief for topic and buyer match.
- Optional weights from the user. Default weights are in step 2.

## Steps
1. For each creator, open the channel and read the description and transcript of the two most recent target-topic videos (the read tool returns auto-generated captions for YouTube pages; say so, and say 'transcript not read' if captions are missing). Note topic depth, honesty about trade-offs and production clarity. Record the URLs.
2. Apply the rubric with default weights: topic match 30, audience match 25, credibility and technical depth 20, sponsor integration quality 15, reliability (cadence, replies) 10. Allow the user to change weights, and then restate them.
3. Give each criterion a 0 to 5 band (0 absent, 3 adequate, 5 excellent) with a one-line evidence note naming a video, timestamp or comment.
4. Check sponsor integration quality by opening two past sponsored segments. Score clarity of disclosure and whether the creator showed the product working.
5. Compute the weighted score as a number out of 100: sum of weight times band divided by 5 for each criterion. Show the formula and the arithmetic. If a creator has no sponsored segments to score in step 4, score that criterion 0 and say so, or ask the user whether to re-weight, and restate the weights.
6. Identify the single biggest weakness per creator and what could offset it, such as a stronger script or a pilot format.
7. Present a comparison table sorted by score and add a one-paragraph recommendation. Mark ties within 5 points as ties.

## Output
File `vetting/fit-score-<date>.md`: rubric and weights, per-creator scorecards with evidence, comparison table, recommendation, URLs opened.

## Done when
- [ ] Every score has an evidence note tied to a URL that was opened.
- [ ] Weights sum to 100 and the formula is shown.
- [ ] At least two past sponsored segments per creator were opened, or the file says none exist.
- [ ] The weakest criterion and a mitigation are stated for each creator.
- [ ] Ties within 5 points are marked as ties.

## Do not
- Do not score from titles alone.
- Do not let subscriber count influence the score beyond the rubric.
- Do not change weights after seeing results without saying so.
