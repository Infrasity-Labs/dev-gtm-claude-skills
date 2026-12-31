---
name: content-refresh-queue
description: "Builds a prioritised refresh queue of old posts scored by decay, business value, effort and staleness, with an owner-ready schedule. Use when asked \"which posts should we update first\", \"make a refresh backlog\" or \"content maintenance schedule\"."
---

# Refresh Queue

Role: The Claude Content Engineer. Folder: Measurement.

## When to use
There are more old posts than refresh capacity. The team needs a ranked queue that balances traffic loss, signup contribution, factual risk and effort, and is rerun each month.

## Inputs
- Decay data (for example the decay finder output).
- Conversion data per page. If missing, score business value as unknown and weight it zero.
- Publish and last-updated dates; version-sensitive posts flagged.
- Capacity: refreshes per month. Assume 3 and say so.

## Steps
1. Build the post list with URL, publish date, last update, topic, clicks change, and signups credited.
2. Score four factors 0 to 3 each with written rules: decay (size of click or position loss), business value (signups or paid influence), staleness risk (version-dependent content, age over 12 months, dead links), and inverse effort (light edit scores high). Write numeric thresholds, for example decay 3 = clicks down 40 percent or more or position worse by 3 or more. If a factor cannot be known (no date, post not opened), score it 0, mark it "?" in the table and list it as unknown; never guess a score.
3. Compute a priority score: for example 2 times decay plus 2 times value plus staleness plus effort score. Show the formula and keep it adjustable. Show the ranking again with the "?" factors at 3 if that would change the top 3, so the team sees the risk of the unknowns.
4. Sanity check the top 10 (or all posts if fewer): open each and confirm the stated issue. Record URLs and drop or adjust false positives.
5. Assign the refresh type (light, medium or heavy) and a one-line first action for each.
6. Schedule the queue against capacity by month, placing quick wins early. Reserve one slot for urgent factual errors.
7. Define the rerun rule: rebuild the queue monthly after the content report, and remove posts after two refreshes with no gain for a rewrite or merge decision.

## Output
Write `measurement/refresh-queue-<date>.md` with the scoring rules, the scored table, the verified top 10 with URLs, a monthly schedule, and the rerun and exit rules.

## Done when
- [ ] The scoring rules and formula are written and each post shows factor scores.
- [ ] The top 10 (or all posts if fewer) were checked: opened URLs are listed URLs are marked "not opened" with the local file or comparator page used instead.
- [ ] Each queued post has a refresh type and a first action.
- [ ] The schedule respects the stated capacity and keeps an urgent slot.
- [ ] A rerun rule exists and says when to stop refreshing a post.

## Do not
- Do not score value from guesses; mark unknown.
- Do not queue posts only because they are old.
- Do not exceed capacity in the schedule.
- Do not hide the formula so the team cannot adjust it.
