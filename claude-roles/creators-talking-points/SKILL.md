---
name: creators-talking-points
description: "Produces a short list of accurate, demonstrable talking points and proof for a creator, with the one-liner, the pain, the demo moments and honest limits. Use when someone asks 'what should they say about the product', 'give the creator talking points', or 'build a fact sheet for the video'."
---

# Talking Points

Role: The Claude Creator Manager. Folder: Briefs.

## When to use
The brief exists but the creator also needs a quick product fact sheet. They want a few points they can say in their own words and show on screen, with limits stated so they do not overclaim.

## Inputs
- Product brief and docs. Required.
- Verified proof: benchmarks, customer quotes with permission, public docs URLs. If missing, use only facts from the brief and label any figure as internal.
- Creator's video angle, if known.
- Competitor names. Research fresh public docs for any comparison and record the URL.

## Steps
1. Read the product brief and the public docs. Write a plain one-line description a viewer could repeat in 10 seconds.
2. List the viewer's pain in two or three sentences using the brief's problem, for example a migration locking a table in production.
3. Write three to five talking points. For each, give the claim, the proof a creator can show on screen (command, screenshot, doc page) and the exact docs URL.
4. Add two demo moments: the steps to show and the expected result, kept to under 60 seconds each.
5. For any comparison to competitors, open their current docs pages, record the URLs and the date you opened each (and the page's own updated date if shown). Write only neutral, verifiable statements, such as 'supports X' or 'the page lists commands A, B, C and none named Y as of date'. Scope every 'does not list' statement to the exact page you opened.
6. Write an honest-limits section: what the product does not do, beta features and supported databases. State the limits that creators should not overclaim, for example SQLite is beta.
7. Add a do-not-say list for claims that are not verified and a one-line fallback answer to the three questions viewers will ask in comments.

## Output
File `briefs/talking-points-<date>.md`: one-liner, pain, 3 to 5 points with proof and URL, two demo moments, honest limits, do-not-say list, likely comment questions with answers.

## Done when
- [ ] Each point has proof the creator can show and a source URL or an internal label.
- [ ] Competitor statements cite opened pages with their URL and the date opened.
- [ ] The honest limits section is present and names at least two real limits.
- [ ] Two demo moments with expected results are included.
- [ ] A do-not-say list exists.

## Do not
- Do not state performance numbers without a source.
- Do not disparage competitors.
- Do not write marketing slogans the creator would never say.
