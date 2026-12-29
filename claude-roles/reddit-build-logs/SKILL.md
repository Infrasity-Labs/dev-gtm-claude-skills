---
name: reddit-build-logs
description: "Produces a build-in-public Reddit post or series plan from real engineering work, with honest setbacks and disclosure. Use when someone says \"write a build log for Reddit\", \"share what we shipped this month\" or \"build in public post\"."
---

# Build Logs

Role: The Claude Reddit Marketer. Folder: Original Posts.

## When to use
The team shipped something, fixed a hard problem or changed a decision, and wants to share the story in a subreddit that likes engineering detail. It works when the post teaches something even to people who never use the product.

## Inputs
- Source material: commit history, a pull request, changelog entries, an incident write-up or the engineer's notes. If missing, ask the engineer for the three most interesting problems of the month.
- Target subreddit and rules.
- Product brief.

## Steps
1. Read the source material and list the decisions, dead ends and surprises. Keep only what you can back with the notes. Where facts are missing (dates, numbers, versions), list them as "to confirm with the engineer" and write only what the notes state; never guess.
2. Pick the angle: a problem, the options considered, what was chosen and the result. A log with no failure or trade-off is a press release; look for the part that was hard.
3. Write the outline: hook (the problem and who has it), context (stack and constraints), attempts with what failed and why, the solution with a small code or config snippet, measured results with units and method, what is still unsolved, and what the author would do differently.
4. Draft the post in the first person singular for one named engineer, in plain text, 400 to 900 words, with code blocks where helpful. Mark each snippet as "simplified" inside the post, and outside the post record whether you actually ran it (and where) and that the engineer must run it on their own setup before posting. Never write "I ran it" in the engineer's voice for a check you ran yourself. Mark the draft as not yet approved by the engineer.
5. Add a disclosure near the top: who the author is, the product, and that it is open source or not. Product links go in at most one place at the end, only if the rules allow; if the rules are not verified, include none. Cite the official docs you rely on for any database behaviour you state.
6. Plan a series if there is enough material: 3 posts at least two weeks apart, each standalone, and respect the cadence limits of the subreddit.
7. Prepare a short list of follow-up questions the engineer should be ready to answer for 48 hours after posting.

## Output
`original-posts/build-log-<topic>-<date>.md`: source summary with gaps that were confirmed, the angle, the full draft, the disclosure line, series plan, and the follow-up question list.

## Done when
- [ ] Every fact and number in the draft traces to the supplied source material.
- [ ] The draft includes at least one failure or trade-off and one measured result.
- [ ] A disclosure line is present near the top.
- [ ] The post stands alone with no product link needed to understand it.
- [ ] Code snippets are marked as tested or simplified.

## Do not
- Invent obstacles, metrics or timelines for drama.
- Write in the voice of an engineer who has not read or approved the text.
- Turn the log into a feature list.
- Post a series faster than the subreddit's cadence permits.
