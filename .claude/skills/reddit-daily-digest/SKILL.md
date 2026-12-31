---
name: reddit-daily-digest
description: "Produces a daily digest of fresh relevant Reddit threads across the target subreddits, grouped by action. Use when someone says \"what's new on Reddit for us today\", \"morning Reddit digest\" or \"check the subs for questions we can answer\"."
---

# Daily Digest

Role: The Claude Reddit Marketer. Folder: Thread Watch.

## When to use
Each working morning, or on demand, when a person who will reply honestly needs a short list of threads worth their time. The user has target subreddits and keyword queries and wants a ten-minute read.

## Inputs
- Target subreddits and queries (from the Subreddit Finder and Keyword Alerts output). If missing, ask for 3 subreddits and 3 keywords.
- Time window; default last 24 hours (last 72 on Mondays).
- Optional threads pasted in, used when the live site cannot be opened.

## Steps
1. For each subreddit open the search results for each query sorted by new (`https://www.reddit.com/search/?q=subreddit%3A<sub>%20<query>&t=week&sort=new`, use `t=month` for longer windows) in a logged-out browser tab, and also the subreddit's "new" page. Reddit's time filter is approximate and a "new" page can be stale, so read each thread's own creation time on its page and apply the window yourself. Record every URL and the time opened. If a page blocks you, write "not verified" and use the pasted threads if provided.
2. Collect candidates: title, URL, age, comment count, flair, and a one-line summary of what the poster needs. Skip anything in a banned format, such as hiring or job ads.
3. Drop threads that are locked, removed, older than the window, or where the question is already answered well. Open the thread to check; never judge from the title alone.
4. Group the remaining threads: Reply now (open question, relevant to expertise), Reply with care (rule-restricted sub or sensitive), Read only (useful for learning vocabulary), Report (bug or complaint about the product, hand to support). If no thread qualifies for a group, write "None" for it. Never promote a thread to Reply now to fill the list.
5. For each Reply-now thread write a two-line angle: the facts a helpful answer would contain, and whether the product is relevant at all. If the product is not relevant, say so; do not force it. Reply-with-care rows also get the angle and the rule that restricts them.
6. Flag threads where a competitor is discussed so that the Rival Mentions skill can use them.
7. Count totals and note anything unusual, for example a surge of one topic, with the URLs that show it.

## Output
`thread-watch/daily-digest-<date>.md` with: window and sources opened, sections Reply now, Reply with care, Read only and Report, each as rows (subreddit, title, URL, age, comments, angle), plus a short "pattern of the day" note and the number of threads discarded and why.

## Done when
- [ ] Every thread listed was opened and has a working URL and age.
- [ ] Threads are grouped into the four action groups.
- [ ] Each Reply-now item has an angle and an honest product-relevance note.
- [ ] Discarded threads are counted with reasons.
- [ ] Unreadable sources are marked "not verified".

## Do not
- List threads you did not open or whose age you guessed.
- Recommend replying to a thread just because it contains a keyword.
- Include personal details of posters beyond the public username and question.
- Suggest replying on behalf of someone who has not agreed to the disclosure rules.
