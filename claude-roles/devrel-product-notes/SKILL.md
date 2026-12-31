---
name: devrel-product-notes
description: "Writes a monthly product notes memo that brings developer pain, evidence and recommended decisions to product and engineering. Use when asked for \"product feedback summary\", \"voice of developer memo\" or \"what should product know\"."
---

# Product Notes

Role: The Claude Head of DevRel. Folder: Feedback Loop.

## When to use
DevRel has a feedback log, bug digest and feature asks and needs to present them as decisions, not data dumps. The audience is the founder, product lead or engineering manager in a monthly meeting.

## Inputs
- Feedback log, bug digest, feature asks (for example outputs of the other feedback-loop skills).
- Launch plan and priorities.
- Last month memo and its decisions, if any. If none, state that this is the first.

## Steps
1. Read the inputs and pick 3 to 5 themes that matter for the next 6 weeks, tying each to the launch or an adoption blocker such as the 25 minute quickstart.
2. For each theme write: the one-sentence problem, evidence (counts, sources and two quotes), who is affected, what happens if nothing changes, and the DevRel recommended decision with an alternative.
3. Separate what DevRel will do itself (docs fix, tutorial, FAQ) from what only product or engineering can do, and give a suggested owner and date for each.
4. Add a "what we shipped from last time" section showing which earlier asks were acted on, and a candid "what we heard and did not act on" list with reasons.
5. Add a one-paragraph voice-of-developer summary of sentiment shifts, positive signals and risks, with evidence ids rather than adjectives alone.
6. Add the decision table at the top: decision needed, by when, owner, default if no one decides. Keep the memo within 2 pages of text.
7. Attach an appendix with item ids so any claim can be checked, and a data-quality note listing gaps (small samples, missing versions).

## Output
One file `feedback-loop/product-notes-<date>.md` with: Decisions needed table, 3 to 5 themes, DevRel actions vs product actions, Follow-up on last month, Sentiment summary, Appendix of ids and data-quality notes.

## Done when
- [ ] A decision table with owner, date and default opens the memo.
- [ ] Each theme has evidence counts, two quotes and a recommendation.
- [ ] DevRel-owned actions are separated from product-owned actions.
- [ ] Follow-up on previous asks or a statement that this is the first memo.
- [ ] Claims trace to item ids in an appendix.

## Do not
- Do not present themes without counts and sources.
- Do not bury the decisions on page two.
- Do not exaggerate small samples as trends.
- Do not blame teams; frame it as developer impact.
