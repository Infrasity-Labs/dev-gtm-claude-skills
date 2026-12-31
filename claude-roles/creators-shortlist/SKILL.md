---
name: creators-shortlist
description: "Turns a long list of creators into a ranked shortlist of 5 to 8 with a reason, a risk and a next action for each. Use when someone says 'who do we approach first', 'cut this list down', or 'pick the final creators for the pilot'."
---

# Shortlist

Role: The Claude Creator Manager. Folder: Creator Search.

## When to use
Vetting data exists (views, fit, sponsor history, red flags) and the manager must choose who gets outreach this month within a budget. This is the decision document the founder signs off.

## Inputs
- Long list and vetting notes (or outputs from the Vetting skills). If vetting is missing, run a minimum check on each name: last 10 views and last 3 sponsors. If fewer than 5 names survive steps 2 and 3, say so and ask for more vetting; never add unvetted names.
- Pilot budget cap in USD and number of paid slots. If missing, assume 3 slots and ask one question for the cap. The shortlist ranks 5 to 8 names; the top slots that fit the cap are the planned buys, the rest are fallbacks.
- Goal and launch date from the brief, for example <product> 1.0 in six weeks.

## Steps
1. Normalise the table: one row per creator with median views of the last 10 videos, topic share, fit score, sponsor load, red flags and estimated cost range. Mark every missing cell as not verified.
2. Drop anyone with an unresolved serious red flag or no contact route. List dropped names with the reason.
3. Build a mix rule: at most one creator above 150k reach, at least one small specialist (under 50k reach), and at most two per platform. Explain the rule so the user can change it. When it removes a creator who ranks well, move that creator to the reserve list and say why.
4. Rank the remaining creators by expected cost per 1,000 qualified views: cost midpoint divided by (median views of the last 10 posts, or subscribers times self-reported open rate for newsletters, times a stated topic-fit weight). Suggested weights: 1.0 migration or schema content, 0.7 same stack or role (Postgres, MySQL, Go CLI, platform engineering), 0.4 career or general backend, 0.2 other. Show each division. Use topic fit as the tie breaker.
5. Check timing: can each creator publish before the launch date given their usual cadence? Note the lead time they need.
6. Write for each of the top 5 to 8: reason, main risk, proposed format, estimated cost (rate range from the vetting notes, else not verified), and the next action with an owner and date. Mark which ones fit inside the cap, using midpoints, and flag the high-end total.
7. Add a reserve list of three names and the trigger that would activate them.

## Output
File `creator-search/shortlist-<date>.md`: decision summary, ranked table, dropped list with reasons, mix rule, reserve list, open questions for the founder.

## Done when
- [ ] Between 5 and 8 creators are ranked, each with reason, risk, format, cost range and next action.
- [ ] Ranking uses median views, and the arithmetic is visible.
- [ ] Dropped creators and reserve creators are listed with reasons.
- [ ] The mix rule is stated and the shortlist obeys it.
- [ ] Every unknown value is marked not verified.

## Do not
- Do not rank by a single viral video.
- Do not add creators who were never vetted.
- Do not hide a red flag to keep a favourite on the list.
