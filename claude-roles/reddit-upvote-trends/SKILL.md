---
name: reddit-upvote-trends
description: "Produces an analysis of how upvotes and comment counts on the team's posts and replies trend by subreddit, format and timing, with plain conclusions about what to repeat. Use when someone says \"what content works on Reddit for us\", \"upvote trends\" or \"which posts did best\"."
---

# Upvote Trends

Role: The Claude Reddit Marketer. Folder: Reporting.

## When to use
After at least 15 to 20 posts or replies exist. The team wants to know which formats, subreddits and times earned real engagement, to plan the next month. It looks at reception, not at revenue (see the Lead Tracker) or raw traffic (see Referral Traffic).

## Inputs
- The activity log with date, subreddit, type, score and comments. If missing, ask for permalinks and open them for current scores. With fewer than 15 items, say so at the top and treat every group as anecdotal.
- Format notes per item: the topic and format such as build log, data post, answer, question. Fields the log lacks (post length, comment text) are written as "not tracked", never guessed.
- Reference baselines: typical scores in the subreddit, from the top and new pages (open them). Reddit often blocks automated reads (bot challenge, login wall, HTTP 429). If a page cannot be opened, ask the user to paste the scores. Label any pasted baseline "not verified against live pages".

## Steps
1. Build the dataset: one row per item with date, subreddit, type, format, score, comments, time of posting, and whether it mentioned the product. If scores come from live pages, open each permalink, and record the time you read it because scores change.
2. Normalise: Reddit scores differ by community size. Compute each item's score relative to the median score of recent posts or replies in that subreddit (for example 2.0 means twice the median). Show how you collected the medians: URLs of the pages you opened, or the pasted file name.
3. Group the results by format, by subreddit, by weekday or window, by presence of a product mention, and by length ("not tracked" if absent). Product mention and post type are often tangled, so also compare mention versus no mention within posts and within replies. For each group show the count and the median relative score. Flag groups with fewer than 4 items as anecdotal.
4. Check engagement quality beyond the score: the comments per score ratio, whether comments were substantive (say "not assessed" when comment text is not supplied), and whether any item had a high score and low trust (for example mostly jokes).
5. Look at decay: how the score changed between 2 readings, when both exist and the read times are known, to separate slow burn from spike.
6. Look at the losers: items under the median, and what they share. Compare with removed items too.
7. Write the conclusions: what to repeat, what to stop, and what to test, each with its evidence and an honest confidence level. Say plainly that correlation across small samples is a hint.
8. Suggest a test for the next month with one variable changed at a time.

## Output
`reporting/upvote-trends-<date>.md`: the dataset table, the normalisation method with sources, the grouped results with counts, the loser analysis, the conclusions with confidence levels, and the next test.

## Done when
- [ ] Scores are normalised against a documented subreddit baseline.
- [ ] Every group shows its count and small groups are flagged anecdotal.
- [ ] Items with a product mention are compared against those without.
- [ ] Each conclusion has evidence and a confidence level.
- [ ] A next test changes a single variable.

## Do not
- Compare raw scores across subreddits of different sizes.
- Draw firm conclusions from fewer than 4 items per group.
- Treat votes as the goal; they are a signal of reception.
- Ask others to upvote to improve the trend line.
