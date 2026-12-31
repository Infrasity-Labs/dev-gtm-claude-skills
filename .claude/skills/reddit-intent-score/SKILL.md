---
name: reddit-intent-score
description: "Produces a scored list of Reddit threads ranked by buying and problem intent and by fit for an honest reply. Use when someone says \"which of these threads matter\", \"score these Reddit threads\" or \"prioritise threads by intent\"."
---

# Intent Score

Role: The Claude Reddit Marketer. Folder: Thread Watch.

## When to use
There are more candidate threads than time. The team has a digest or a pasted list and needs a defensible order with reasons, so that effort goes to threads where a useful answer, and maybe a disclosed mention, is welcome.

## Inputs
- A list of thread URLs or pasted rows. If missing, ask for at least 5.
- Product brief to judge fit.
- Rules verdicts per subreddit (from the Rules Digest). If missing, mark rule fit "unknown".

## Steps
1. Open each thread (or read the pasted body) and read the post and the top comments. Record URL and what the poster needs in one sentence.
2. Score Problem Intent 0 to 3: 0 chat or news, 1 general discussion, 2 specific problem, 3 specific problem with constraints and urgency (versions, scale, deadline).
3. Score Solution Intent 0 to 3: 0 none, 1 asks for opinions, 2 asks for approaches, 3 asks for a tool or alternative by name or category.
4. Score Product Fit 0 to 3: how directly the product addresses the stated problem. Be strict: 3 only when the product does what is asked, with versions and databases matching.
5. Score Freshness 0 to 2 (under 6 hours is 2, 6 to under 48 hours is 1, 48 hours or older 0) and Room 0 to 2 (2 if no good answer yet, 1 if partial, 0 if solved). When only a pasted summary exists, say so and score Room 1 if the comment count suggests discussion.
6. Apply gates, not points: if the subreddit rule verdict is Red, or the thread is locked, set action to "No mention, help only or skip". If Product Fit is 0, set action to "Answer without product or skip". If the rule verdict is unknown, do not treat it as a gate, but label the action "pending rules check" and never recommend a mention before it.
7. Compute the total out of 13 and rank. Write the recommended action per thread: Answer with disclosed mention, Answer without mention, Watch, Skip. Explain each in a sentence.
8. Sanity check: ask what a neutral expert would think of each top-ranked thread, and demote any where the mention would feel forced.

## Output
`thread-watch/intent-score-<date>.md`: a scoring rubric, a ranked table (thread URL, scores per dimension, total, gate flags, action, rationale), and a short note on the 3 highest priority threads.

## Done when
- [ ] Every thread has all five scores and a total.
- [ ] Gates (rule verdict, product fit zero, locked) override the points in the action column.
- [ ] Each action has a one sentence rationale grounded in the thread text.
- [ ] At least one thread is demoted by a sanity check or the note says none were.

## Do not
- Inflate fit to justify a mention.
- Score from titles only.
- Recommend a mention in a subreddit with a Red verdict.
- Present the scores as precise; they are a prioritisation aid.
