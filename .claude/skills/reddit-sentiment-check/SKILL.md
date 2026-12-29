---
name: reddit-sentiment-check
description: "Produces a manual, evidence-based sentiment read of Reddit mentions with themes, representative quotes and what to fix. Use when someone says \"how do people feel about us on Reddit\", \"sentiment check\" or \"what are the top complaints\"."
---

# Sentiment Check

Role: The Claude Reddit Marketer. Folder: Mentions.

## When to use
After a brand mention sweep, before a launch or after a bad week. The team wants themes and causes, not a single score, so product, docs and community work can respond.

## Inputs
- The mention table (from the Brand Mentions skill) or a pasted set. If missing, run the Brand Mentions steps first.
- Product context to separate product issues from docs issues (plus real docs or release notes when the product is real).

## Steps
1. Take the mentions. For live ones, open each source and read the full comment in context including the replies below it; a sarcastic line cannot be read from a snippet. For pasted ones, read the whole pasted text and state "pasted text only, thread context not available" in the method section.
2. Label each mention Positive, Mixed, Neutral, or Negative using these rules: Positive if the author recommends or reports success; Negative if they report failure, distrust or discourage use; Mixed if both appear; Neutral if only a factual reference. Write the one-line reason for each label.
3. Tag the theme: setup time, reliability, rollback behaviour, documentation, pricing, licensing, performance, trust or marketing perception, support responsiveness, a competitor comparison. Create new tags only when three mentions share one.
4. Count by sentiment and theme, showing the raw counts and the number of mentions in total. State plainly when the sample is small (under 20) and that the results do not generalise.
5. Pull the best short quote (under 25 words) for each theme, up to two, with its URL.
6. Separate what is true from what is perception: for each Negative theme check the docs, release notes or product brief and write "accurate complaint", "outdated, already fixed in version X" or "misunderstanding, docs gap". If the sources cannot settle it, write "cannot tell, needs an engineering check"; if it is only an opinion, write "opinion, not checkable". Cite the source you opened. If the product has no real docs, cite the brief and write "based on supplied data".
7. Recommend fixes with owners: product change, docs change, community reply, or no action. Prioritise by the number of mentions and by severity.
8. Note changes from the previous check if one exists; otherwise write "no baseline".

## Output
`mentions/sentiment-check-<date>.md`: method and sample size, the labelled mention table, theme counts, quotes with URLs, the accurate-or-not assessment per negative theme, and a prioritised fix list.

## Done when
- [ ] Every label has a one-line reason and was assigned after reading the full comment (opened source, or the full pasted text, labelled as such).
- [ ] Counts are shown as raw numbers with the sample size caveat.
- [ ] Each negative theme is assessed (accurate, outdated, misunderstanding, cannot tell, or opinion) with a cited source.
- [ ] Each theme has a quote and a URL id.
- [ ] Fixes have an owner.

## Do not
- Output a single sentiment score as if it were measured.
- Argue with accurate complaints; label them accurate.
- Use unlabelled or invented quotes.
- Treat one loud thread as the whole community view.
