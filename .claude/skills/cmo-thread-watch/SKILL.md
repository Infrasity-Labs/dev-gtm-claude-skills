---
name: cmo-thread-watch
description: "Finds relevant Reddit threads and other community discussions where the product could genuinely help, scores them for fit and risk, and returns a daily watchlist with a recommended action per thread. Use when someone says 'find Reddit threads about us', 'where should we show up' or 'monitor communities for questions'."
---

# Thread Watch

Role: The Claude Devtool CMO. Folder: Reddit & Community.

## When to use
The team has no Reddit presence and wants to respond helpfully where developers ask about the problem the product solves. They need a list of threads worth answering, plus those to skip. Every engagement follows the community's rules and discloses affiliation.

## Inputs
- Product brief and problem keywords. If missing, ask for 5 phrases a user would write.
- Target subreddits or communities. If missing, research them: search '<problem> reddit' and open the top communities.
- Rules summary from `cmo-subreddit-rules`, if available. If not, read each community's rules before marking any thread actionable.

## Steps
1. Build a search set: 10 to 15 queries mixing the problem phrase, competitor names, 'alternative to', 'how do I', and error messages. Record each query.
2. Search with the site's own search or web search with `site:reddit.com`. Open each candidate thread; record URL, community, title, age, comment count, and whether the question is resolved. Reddit often blocks automated reads (403, login wall, or a block page). Retry once through `old.reddit.com`. If it is still blocked, label every Reddit item "not verified", list the subreddits worth checking by hand, and fill the watchlist from public forums that do load: Hacker News (`hn.algolia.com/api/v1/search_by_date?query=<q>&tags=(story,ask_hn)`), Stack Overflow and DBA Stack Exchange (`api.stackexchange.com/2.3/search/advanced?q=<q>&site=<site>&sort=creation`). Never invent Reddit threads.
3. Discard threads older than 30 days unless they still rank in search for a target query (note that), locked threads, and threads where the poster asks for something the product does not do.
4. Read the rules for each remaining community (subreddit rules page, HN guidelines, the Stack Exchange promotion help page), and record whether self-promotion is allowed, the required ratio or flair, and whether links are banned.
5. Score each thread 1 to 3 for relevance, 1 to 3 for helpfulness we can offer without mentioning the product, and risk (low, medium, high) based on rules and the thread tone.
6. Assign an action: answer without mention, answer with disclosed mention, upvote and learn only, or skip. A product mention is allowed only if it truly answers the question and the rules allow it.
7. Summarise recurring themes in a short list to feed content and docs.

## Output
Write `reddit-and-community/thread-watch-<date>.md` with a short header stating which sources were reachable and which were not verified, a table (thread URL, community, age, scores, risk, action, reason), a skipped list with reasons, rules notes per community with URLs, and recurring themes.

## Done when
- [ ] At least 15 threads were opened, each with URL, age and community (subreddit or other forum); anything unreachable is labelled not verified, never invented.
- [ ] Rules were read and noted for every community with an actionable thread.
- [ ] Every thread has relevance, helpfulness and risk plus an action.
- [ ] Skipped threads have reasons.
- [ ] Actions never include undisclosed promotion.

## Do not
- Do not post, vote or message from this skill; it only watches.
- Do not use scraping behind logins or ban evasion.
- Do not recommend mentioning the product in threads that have not asked for tools.
- Do not mark a thread actionable without reading the community rules.
