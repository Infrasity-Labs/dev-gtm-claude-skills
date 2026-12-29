---
name: reddit-audience-notes
description: "Produces an audience notes brief for one subreddit covering who posts, what they ask, their vocabulary, pet peeves and what gets upvoted. Use when someone says \"what does r/x care about\", \"learn this community before we post\" or \"audience research for a subreddit\"."
---

# Audience Notes

Role: The Claude Reddit Marketer. Folder: Subreddit Map.

## When to use
A subreddit has been chosen (for example from the Subreddit Finder output) and the team needs to understand its culture before writing a single reply or post. The person asking usually has the sub name and no idea how its members talk.

## Inputs
- One subreddit name or URL. If missing, ask which one.
- Product brief, so notes can be tied to relevance.
- Optional: a time window; default is the last 3 months plus the top posts of the past year.

## Steps
1. Open the subreddit's public pages (new, hot, top of month, top of year) in a logged-out browser tab, pausing several seconds between pages (plain HTTP fetches and old.reddit.com usually return 403, 429 or a login wall). No login, no scraping beyond reading pages you open. Record every URL. Reddit's logged-out listings can show odd ordering or scores of 0; if so, say that scores are weak evidence and lean on comment counts.
2. Open and read at least 25 thread pages (not just listing rows): 10 from top-of-year, 10 from the last 30 days, 5 with zero or few replies (a thread can fill two groups; top up from search results if a group is short). Note title, flair, comment count and whether the question was answered in the comments you read.
3. Classify each thread into a type: help question, tool recommendation request, rant, show-off, news, meme, career. Count the types.
4. Extract vocabulary: the exact phrases members use for the problem (copy short phrases, mark them as quotes with the thread URL). Note the words they dislike, for example "enterprise", "solution", "revolutionary".
5. Note what earns upvotes (specific, honest, with numbers, with code) and what earns downvotes or removal (link-only posts, vague asks, thinly veiled ads). Cite two example threads for each.
6. Identify who answers well: roles of top commenters (maintainers, consultants), and how they treat vendors. Do not list private details of individuals; refer to them by username only if the comment is public and relevant, otherwise by role.
7. List unanswered questions you saw that the product could help with, as candidates for the reply workflow.
8. Write 5 do and 5 do-not guidelines specific to this community.

## Output
`subreddit-map/audience-notes-<subreddit>-<date>.md` with sections: Snapshot (threads read, window), Thread-type mix, Vocabulary table (their phrase, our phrase, source URL), What wins, What loses, Who answers, Open questions, Do and Do-not list, Sources.

## Done when
- [ ] At least 25 threads were read and their URLs are listed.
- [ ] Vocabulary table has 10 or more phrases, each with a source URL.
- [ ] Both "what wins" and "what loses" each cite at least two real threads.
- [ ] The do and do-not list has 5 items each and is specific to this subreddit.
- [ ] No claim about the community lacks a source or "not verified" label.

## Do not
- Describe a community from general knowledge of Reddit.
- Quote usernames in a way that exposes or targets individuals.
- Post, comment or vote while doing research.
- Copy long passages from threads; short phrases only.
