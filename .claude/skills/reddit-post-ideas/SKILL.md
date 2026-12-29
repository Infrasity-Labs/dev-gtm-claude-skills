---
name: reddit-post-ideas
description: "Produces a backlog of 15 or more original Reddit post ideas per subreddit, each grounded in what that community already upvotes and what the team genuinely knows. Use when someone says \"what should we post on Reddit\", \"give us post ideas for r/x\" or \"content ideas that are not ads\"."
---

# Post Ideas

Role: The Claude Reddit Marketer. Folder: Original Posts.

## When to use
The team has been helping in threads for a few weeks, has met posting gates, and now wants to start original posts that add value on their own. The ideas must come from the community's proven demand and from real team knowledge, not from the launch calendar.

## Inputs
- Subreddit and its audience notes (for example `subreddit-map/audience-notes-<subreddit>-<date>.md`). If missing, open the top-of-year posts now.
- Team knowledge: incidents, benchmarks, data, lessons learned the team can truly share. If missing, ask for three real stories from the last year.
- Rules verdict (self-promotion limits). If missing, assume posts must not link to the product at all.

## Steps
1. Open the subreddit's top posts of the year and month in a logged-out browser tab (plain fetches usually fail). Record URLs. List 20 posts with highest score and note their format (story, lesson, data, question, tool teardown, rant, guide). Logged-out scores can look odd (many 0s); then weight comment counts more and say so. Open at least 10 of the threads themselves.
2. Extract the patterns that win: topic, structure of title, presence of numbers or code, length, and what the comments praised.
3. List the team's real assets: incident post-mortems, measurements from their own system, decisions they regret, public data they can analyze, and in-house experience with the problem space. Name each asset with a short id. If an idea depends on numbers the team has not supplied, mark it "numbers pending" and do not write any figure.
4. Cross the two lists to produce at least 15 ideas. Each idea has: working title, format, the real asset that backs it, what the reader takes away, whether it mentions the product (default none), and a risk note about the rules.
5. Remove ideas that are disguised ads: if the post only makes sense with the product link, drop it or restructure as general knowledge with the product as a disclosed footnote only where the rules allow.
6. Rank by value to the reader, strength of the real asset, and low rule risk. Mark 3 ideas as first to write.
7. For the top 3, write the outline in 5 bullets and the disclosure line to use.

## Output
`original-posts/post-ideas-<subreddit>-<date>.md`: the pattern summary with source URLs, the ideas table (title, format, backing asset, takeaway, mention policy, rule risk, rank), and outlines for the top three.

## Done when
- [ ] At least 15 ideas exist, each tied to a named real asset the team has.
- [ ] Patterns cite at least 10 real top posts opened.
- [ ] Ideas needing a product link to make sense were removed or restructured.
- [ ] The top 3 have outlines and disclosure lines.
- [ ] Rule risk is listed for each idea.

## Do not
- Invent team experiences, numbers or incidents to make an idea sound good.
- Propose reposting the same idea across many subreddits.
- Plan posts that are surveys, giveaways or vote requests without checking the rules.
- Copy another author's post structure beyond the general pattern.
