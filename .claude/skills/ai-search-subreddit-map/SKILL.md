---
name: ai-search-subreddit-map
description: "Maps the subreddits and forums where the product's category is discussed and AI engines draw from, with size, activity, rules and fit. Use when asked for a \"subreddit map\", \"where do developers discuss this\" or \"which communities matter\"."
---

# Subreddit Map

Role: The Claude AI Search Lead. Folder: Reddit & Forums.

## When to use
The team has no community presence and needs to know where to start, which places to read first, and which to avoid. This is the territory map; Rules Check does the deep read of each community's rules.

## Inputs
- Category, stack and buyer roles from the brief. If missing, ask for the category in one phrase.
- Cited thread data from Cited Threads, if available, to prioritise communities. If absent, write "Cited by AI: not checked".
- Competitor names.

## Steps
1. List 14 to 20 candidates by theme: the language (for example Go), the datastore (PostgreSQL, MySQL), the practice (devops, platform engineering, backend), and general developer communities. Include places outside Reddit: Hacker News, Lobsters, Stack Overflow tags, Discourse forums, GitHub Discussions of related projects, mailing lists, dev.to.
2. Open each candidate's public page and record URL, size and activity as visible (members, posts or replies in the last week, latest topic date). Mark numbers "as seen on <date>". Reddit usually blocks automated readers (bot challenge or login wall): never log in or bypass. Take Reddit sizes only from a third-party page that states its date, label them "secondary, not opened", and treat them as unverified. Reddit pages do not count toward the 12 opened.
3. Find the rules, sidebar or guidelines page and note vendor and self-promotion rules in one line with the URL. If it cannot be opened, write "rules not found" and do not guess.
4. Estimate fit: audience (buyer or practitioner), vendor tolerance (allowed, restricted, banned, unknown) and whether AI engines cite it (from your data, or "not checked").
5. Search each community for the category, the brand and competitors. Record two example thread URLs per community and the sentiment in a phrase. URLs found through web search are fine; mark "excerpt only" if the page itself was not opened.
6. Assign each community one role: Read and learn, Answer questions when relevant, Share major releases only where permitted, Do not engage.
7. Pick a top 5 and write a 4-week plan: week by week actions, only allowed behaviours, a named human owner (role title if no name), disclosure of affiliation in the first line of anything posted, and what to measure.

## Output
Write `reddit-and-forums/subreddit-map-<date>.md` with a table `Community`, `URL`, `Members or activity (as seen on date)`, `Opened (yes, secondary, no)`, `Vendor rules`, `Rules URL`, `Fit`, `Cited by AI`, `Role`, then the top 5 with reasons and the 4-week plan.

## Done when
- [ ] At least 12 communities were opened (read directly, not through a snippet) and listed with their URLs.
- [ ] Each has a recorded vendor or promotion rule or "rules not found".
- [ ] A role is assigned to each community.
- [ ] The top 5 have a 4-week plan with disclosure built in.
- [ ] Numbers are labelled with the date seen.

## Do not
- Rely on remembered member counts.
- Recommend communities that ban vendor participation as places to promote.
- Suggest creating fake accounts or astroturfing.
- Count a search snippet or a blocked page as an opened community.
