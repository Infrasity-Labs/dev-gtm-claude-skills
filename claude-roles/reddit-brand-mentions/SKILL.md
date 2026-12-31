---
name: reddit-brand-mentions
description: "Produces a log of public Reddit mentions of the brand and product over a period, with context, type and a recommended action for each. Use when someone says \"what is Reddit saying about us\", \"find mentions of our product\" or \"brand mention report\"."
---

# Brand Mentions

Role: The Claude Reddit Marketer. Folder: Mentions.

## When to use
Weekly, or after a launch, to find every public place where the product or company is named, including misspellings and nicknames, so questions get answered, bugs get routed and praise gets thanked.

## Inputs
- Brand terms: product name, company name, repo name, domain, common misspellings, CLI command names. If missing, ask for them.
- Time window; default the last 30 days.
- Optional: pasted mentions. Pasted items have no URL and were not opened. Keep them in a separate table labelled "pasted, not opened" with their id, and never present them as live finds.

## Steps
1. Search Reddit's public search for each term, sorted by new and limited to the window, and run `site:reddit.com` web searches for the brand and the domain. Include the domain as a link search. Reddit pages may need a real browser tool; if a search page is blocked, write "not verified" for that query. Record every search URL and the date.
2. Open every hit and confirm the page text really contains the term (Reddit search is fuzzy and returns unrelated posts). If no hit contains a term, record "zero real hits" for that query. For each real hit record: URL of the comment or post, subreddit, date, author role (original poster, commenter, or vendor-affiliated if self-disclosed), and a short quote (under 25 words) showing how the brand is mentioned. Do not open profiles. Skip private spaces and anything behind a login.
3. Classify each mention: Question, Praise, Complaint or bug, Comparison, Recommendation request, Neutral reference, Misinformation, Ad-like or spam using the name.
4. Recommend the action with an owner: Reply (and by whom, with disclosure), Route to support, Thank without replying, Correct a fact with a source, Leave alone, Report to mods (only for rule-breaking content like impersonation).
5. Flag high-priority items: unanswered questions under 48 hours old, public bug reports, claims about security, pricing or licensing that are wrong. State the reason for each.
6. Count the mentions by type and subreddit and compare with the previous period if a past report exists; otherwise write "no baseline".
7. Spot-check recall: pick 3 mentions found in step 2 and confirm the search terms would have found them; add terms that were missed (alternate spellings, repo path, domain).

## Output
`mentions/brand-mentions-<date>.md`: the search log with URLs, the mention table (URL, subreddit, date, type, short quote, action, owner), the pasted-mentions table if any, the priority list, counts and the list of added search terms.

## Done when
- [ ] Every live mention has a URL that was opened and a date; pasted mentions are in a separate table labelled as not opened.
- [ ] Each mention has a type and an action with an owner.
- [ ] High-priority items are listed separately with the reason.
- [ ] The search terms include misspellings and the domain.
- [ ] No quote exceeds 25 words and no private data is included.

## Do not
- Reply to mentions in bulk or respond without disclosure.
- Count threads you did not open.
- Dig into the personal profile or identity of commenters.
- Report critical comments to mods just because they are negative.
