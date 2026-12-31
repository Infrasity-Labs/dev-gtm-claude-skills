---
name: reddit-title-tester
description: "Produces ranked Reddit post title options scored against real winning titles in the target subreddit and the rules for titles. Use when someone says \"pick a title for our Reddit post\", \"test these titles\" or \"why do our posts get no clicks\"."
---

# Title Tester

Role: The Claude Reddit Marketer. Folder: Original Posts.

## When to use
A post draft is ready and the title is the last decision. Reddit titles decide whether anyone opens the thread, and a title that overpromises or looks like an ad gets removed or downvoted.

## Inputs
- The post draft or a summary, and the target subreddit. If missing, ask for both.
- Title rules from the Rules Digest (length limits, required tags or flair, banned words). If missing, open the rules.
- Optional: titles used by the team before and their outcomes.

## Steps
1. Open the subreddit's top posts of the last year and the month in a logged-out browser tab; copy 30 titles with their scores and comment counts and record URLs. Use public pages only. Logged-out "top" lists may not follow the displayed scores (high-score posts can appear only on the new page) and may show many 0 scores: add high-score posts you see elsewhere, say what you saw, and treat scores as weak evidence next to comment counts.
2. Analyse the winners: median length in characters, share containing a number, share phrased as a question, first-person stories versus statements, any recurring words and formats like "I did X, here is what happened".
3. Analyse the losers: open the new page and the month list and find 10 titles with scores under 3 and note the shared traits, such as vague nouns, brand names, first-person "I built" openings or exclamation marks. Note counter-examples (a low score with many comments).
4. Write 10 title candidates for the post, spanning at least four forms: specific outcome with number, honest question, lesson learned, tooling comparison. Every title must be truthful to the content of the post (no bait).
5. Score each candidate 0 to 2 on: specificity, fit with the community's vocabulary, curiosity without bait, brevity (up to 80 characters 2, 81 to 110 characters 1, longer 0), rule compliance (no brand name unless allowed, no caps or emojis). Total out of 10. Drop or score 0 on specificity any candidate that does not match the post content.
6. Check each against the rules (length, flair, forbidden formats) and remove noncompliant ones. If the sub shows no title rules, say "not verified" and apply only the style rules above.
7. Pick a first choice, a backup, and say which one you would not use and why. Explain the choice with reference to the real winning titles.
8. State that title testing is only a prediction: log the real result after posting; do not post the same content again with another title.

## Output
`original-posts/title-tester-<date>.md`: the pattern analysis with the 30 sample titles and URLs, the candidates and scoring table, a choice with reasoning, and the logging instructions.

## Done when
- [ ] At least 30 real titles with URLs and scores are listed.
- [ ] There are 10 candidates in at least four forms with scores and rule checks.
- [ ] The chosen title accurately describes the post content.
- [ ] A backup title and a rejected one with a reason are listed.
- [ ] The note says repostings under new titles are not allowed.

## Do not
- Choose clickbait that misstates what the post contains.
- Put the product name in the title if the rules or culture dislike it.
- Suggest A/B testing by posting duplicates.
- Quote success rates not backed by the opened pages.
