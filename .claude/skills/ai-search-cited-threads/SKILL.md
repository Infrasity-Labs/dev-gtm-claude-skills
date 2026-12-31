---
name: ai-search-cited-threads
description: "Finds Reddit, Hacker News and forum threads that AI engines cite or surface for category prompts, and judges which are open and relevant. Use when asked \"which Reddit threads does AI pull from\", \"find threads we should be in\" or \"cited community threads\"."
---

# Cited Threads

Role: The Claude AI Search Lead. Folder: Reddit & Forums.

## When to use
Engines such as Perplexity often cite community threads for evaluation and troubleshooting prompts. The team wants to know which specific threads those are, what they say about the category, and whether a transparent, helpful answer from the company would be welcome. No account is touched in this skill; it is research only.

## Inputs
- Priority prompts (10 to 25). If missing, ask or take them from the brief.
- Citation data from answers (Source Finder output). If no real citation data exists, search the web for each prompt plus "reddit", "hacker news" or the forum name and label every result "proxy".
- Brand and competitor names, and the product brief for fact checks.

## Steps
1. Collect community URLs from the citation data. Add proxy results only if labelled. Aim for 6 to 12 threads across at least 3 communities.
2. Open each thread via its public page. No logins, no scraping tools that bypass bot protection. Record URL, community, post date, comments visible, and an Access value: `full` (page read), `excerpt` (only a search-result snippet was seen) or `not opened`. Reddit often serves a bot challenge or login wall; try the plain page once, then fall back to `excerpt` and say so. Hacker News, Discourse forums and GitHub Discussions usually open fully.
3. Record status as open, locked, archived or unknown, with the evidence (banner, "closed automatically" notice, age). Never assume. If the page shows no status, write "unknown".
4. Summarise each thread in two sentences: the question asked and the most upvoted guidance. Note which tools are recommended and any complaints. Quote under 20 words. Excerpt-only threads get one sentence and no claims beyond the snippet.
5. Record whether the brand is mentioned, by whom (employee, user, unknown), and whether the claim is accurate against the brief. Note competitor staff who disclose affiliation, as a norm to copy.
6. Rate engagement value: reply (a factual vendor answer would add something), monitor, or leave alone, each with a reason. "Reply" needs `full` access, an open thread and a still-unresolved question. Threads older than about 12 months, closed, or only excerpted are "monitor" or "leave alone".
7. Count threads per community to feed the Subreddit Map, and list any wrong or outdated brand fact with the correct fact from the brief. If none was found, say "none found" and list the threads checked. Correct only through a disclosed, rule-compliant reply.

## Output
Write `reddit-and-forums/cited-threads-<date>.md` with a table `Thread URL`, `Community`, `Date`, `Access`, `Status`, `Prompt(s)`, `Cited by (engine)`, `Brands recommended`, `Brand mentioned`, `Accuracy`, `Action and reason`, then a community tally, an inaccuracy list, and a method note (real citations versus proxy, which pages were blocked).

## Done when
- [ ] Every thread has an Access value and a status (open, locked, archived or unknown) with its evidence, and at least 3 threads were opened in full.
- [ ] The table states which engine cited it, or marks "proxy".
- [ ] Each thread has an action rating with a reason.
- [ ] Inaccurate brand statements are listed with the correct fact, or the output states none were found and which threads were checked.
- [ ] No logged-in or restricted content is used.

## Do not
- Reply, vote or message anyone during this task.
- Quote usernames beyond what is needed for attribution.
- Treat a thread as cited without evidence, or count a snippet as an opened page.
