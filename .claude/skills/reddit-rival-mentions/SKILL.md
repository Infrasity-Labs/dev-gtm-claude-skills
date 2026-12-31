---
name: reddit-rival-mentions
description: "Produces a competitive intelligence brief from public Reddit discussion of rival tools, covering why people choose, leave or complain about them. Use when someone says \"what does Reddit say about Flyway or Atlas\", \"why do people switch tools\" or \"competitor mentions on Reddit\"."
---

# Rival Mentions

Role: The Claude Reddit Marketer. Folder: Mentions.

## When to use
The team wants to understand rival tools through the words of real users, to sharpen replies, docs and positioning. It is research, not a license to attack anyone in threads.

## Inputs
- Rival names. If missing, ask for 2 to 4. Two rivals per run is enough when time is short; say which were skipped.
- Window; default 12 months, weighted to the last 3.
- Optional: team's own positioning notes.

## Steps
1. For each rival search Reddit publicly (a real browser tool may be needed; plain fetches are often blocked) and with `site:reddit.com` queries: "<rival> vs", "<rival> alternative", "<rival> problem", "<rival> migrate away", "<rival> love". Searching inside a relevant subreddit works better than site-wide search. Record search URLs; if a search is blocked, write "not verified".
2. Open at least 10 threads per rival and read the comments. Prefer threads inside the window. If fewer than 10 exist, fill with older ones, mark each "outside window", and report the in-window count. Note subreddit, date, and whether each commenter quoted is a user, a maintainer or the vendor (disclosed or not). A thread started by the rival's own team is vendor content: count it separately and do not use it as user evidence.
3. Extract the reasons for choosing: what they praise in the rival and the context in which it fits. Extract the complaints: pain points, costs, features missing. Extract the switch stories: why someone left or stayed.
4. Group the findings by theme (setup, rollback, CI, pricing, licence, performance, support, ecosystem). Count the threads per theme and show the raw numbers and a representative short quote under 25 words with URL for each.
5. Verify each claim worth using against the rival's own docs, pricing page or repo, by opening them. Label the statement "confirmed", "outdated" or "unverified" and give the page URL. Do not repeat unverified claims in any outward-facing text.
6. Find the product's honest openings: complaints the product addresses, and the places where the rival is simply better. List both lists.
7. Write usage rules: mention a rival only fairly, never by attacking, and only share verified facts. Do not insert the product into threads that praise a rival unless asked.
8. Recommend three content or docs ideas (such as a fair comparison page) that come from the evidence.

## Output
`mentions/rival-mentions-<date>.md`: the search log, the thread list per rival, the evidence table per rival (theme, count, quote, URL, verification label), the honest openings, the rival-better list, usage rules and three content ideas.

## Done when
- [ ] At least 10 threads per rival were opened and cited.
- [ ] Each theme shows a count and a quote with a URL.
- [ ] Claims are labelled confirmed, outdated or unverified after checking official pages.
- [ ] The brief lists where rivals are better.
- [ ] Usage rules prohibit attacks and unverified claims.

## Do not
- Describe rival products from memory.
- Use competitor mentions to start fights or to hijack threads.
- Quote private messages or deep personal profiles.
- Spread unverified complaints as facts.
