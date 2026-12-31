---
name: reddit-subreddit-finder
description: "Produces a ranked, evidence-backed list of subreddits where a developer product's buyers actually ask questions. Use when someone says \"which subreddits should we be in\", \"find communities for our tool\" or \"where do our users hang out on Reddit\"."
---

# Subreddit Finder

Role: The Claude Reddit Marketer. Folder: Subreddit Map.

## When to use
A founder or marketer is starting Reddit work for a developer product and has no list of communities, or has a gut-feel list nobody has checked. Use it before any posting, warmup or alert setup, and again each quarter.

## Inputs
- Product brief: category, buyer, competitors. If missing, ask one question: "Who is the buyer and what problem do they type into a search box?"
- Seed terms: 5 to 10 problem phrases, competitor names, and tool category words. If missing, derive them from the brief and state that you did.
- Optional: subreddits the team already reads.

## Steps
1. Write 10 to 15 seed queries in the buyer's own words (problems, not features), plus competitor names and category words.
2. For each query, open `https://www.reddit.com/search/?q=<query>&t=year` (public, logged out) and read which subreddits the relevant threads sit in. Also try web search with `site:reddit.com`; some search tools block that domain, so say so if it fails. A plain HTTP fetch of Reddit often returns 403 or 429; a real browser tab on the public page usually works, so use one and pause several seconds between pages. Public pages only, no logins. Record the URL of every page opened.
3. Collect candidate subreddits from the results: where threads about the problem appear, not just where the tool category is named. Aim for 15 to 25 candidates.
4. Open each candidate's public page and record: subscriber count (new Reddit pages often show only "weekly visitors" and "weekly contributions"; record whichever is shown and name it), the one-line description, whether the last 10 threads are on-topic, how many posts per week, and whether mods answer or remove. If a figure cannot be read, write "not verified".
5. Score each candidate 1 to 5 on: buyer fit, question frequency (threads with an unanswered question per week), promotion tolerance (from a quick read of the sidebar and rules, the full read is done by the Rules Digest skill), and moderation health.
6. Tier the list: Tier 1 (up to 8 to participate in, usually 4 to 8; never pad the tier to hit a number), Tier 2 (watch only), Tier 3 (rejected, with the reason, for example "no self-promo of any kind", "wrong audience", "dead").
7. For every Tier 1 community name the first safe action: usually "read and answer questions for two weeks, no links".
8. Write the file and list the top 3 follow-up skills to run next (Rules Digest, Audience Notes, Keyword Alerts).

## Output
`subreddit-map/subreddit-finder-<date>.md` with: assumptions, seed queries, a table (subreddit, URL, subscribers, activity, fit score, promo tolerance, tier, why), the Tier 3 rejects with reasons, first safe action per Tier 1 community, and a sources list of every URL opened.

## Done when
- [ ] At least 15 candidates were evaluated and each has a URL that was opened.
- [ ] Every Tier 1 entry has a scored reason tied to the buyer, not just subscriber count.
- [ ] Unreadable figures are marked "not verified" rather than guessed.
- [ ] Rejected subreddits are listed with a reason.
- [ ] Each Tier 1 entry has a first action that involves no product link.

## Do not
- Rank by subscriber count alone; big general subs are often the worst fit.
- Invent subscriber counts, activity or rules from memory.
- Join or interact with any community in this skill; this is read-only research.
- Recommend multiple accounts or any tactic to dodge a community's promotion rules.
