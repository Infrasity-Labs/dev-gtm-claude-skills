---
name: reddit-rules-check
description: "Produces a pass or fail pre-post compliance check of a draft reply or post against Reddit's sitewide rules and the target subreddit's current rules. Use when someone says \"is this allowed on r/x\", \"check this post against the rules\" or \"pre-flight check before we post\"."
---

# Rules Check

Role: The Claude Reddit Marketer. Folder: Safety.

## When to use
Immediately before any reply, post or AMA goes live. Unlike the Rules Digest (a research brief on a subreddit), this check examines one specific draft against live rules today and decides whether it can go.

## Inputs
- The draft text, links included, and the destination subreddit and flair. If missing, ask for them.
- Poster details: role, affiliation, account age and karma (as visible on their profile). If missing, ask.
- Previous digest if it exists (for example `subreddit-map/rules-digest-<date>.md`); it is only a lead, the rules are re-read now.
- How to read Reddit: public subreddit pages show the rules in the sidebar when opened in a browser tool; plain fetches, the rules.json form and Reddit help pages are often blocked by bot protection. Try the browser tool first. If a page cannot be opened, mark that item "not verified" and never fill it from memory or third-party summaries.

## Steps
1. Open the subreddit's rules, sidebar, wiki and any pinned posts now. Record URLs and time. Compare to the digest and note changes.
2. Open Reddit's sitewide content policy and the spam and self-promotion help pages, and record the URLs. Check the draft against the principles on spam, impersonation, vote manipulation and disclosure; summarise in your own words.
3. Run the checklist item by item with Pass, Fail or Unknown and the evidence for each: rule on self-promotion and ratio, link policy (domains, shorteners, UTM links), required flair, title format, account gates, topic fit, duplicate or recent similar posts (search the sub for the same link or title), AI-generated content policy, disclosure present and visible, no vote or comment solicitation, no personal data, no competitor defamation.
4. Check the draft's claims: does each number or statement have a source? If not, mark Unknown and name what is needed.
5. Check the account's recent activity: promotional share in this subreddit (see Activity Mix), any warnings in modmail, any recent removals (see Removal Log).
6. Decide: Go (all Pass), Go after edits (list the exact edits), Ask mods first (Unknown rules or borderline), No go (a Fail that cannot be fixed). When rules are ambiguous, choose the stricter reading or ask mods.
7. Output the corrected draft if edits are needed, and set a time to check the post after publishing for removal.

## Output
`safety/rules-check-<subreddit>-<date>.md`: sources with times, the checklist table (item, result, evidence), the decision with reason, the edited draft if any, and the post-publish check time.

## Done when
- [ ] The subreddit rules and Reddit's sitewide policy pages were opened on the day of the check.
- [ ] Every checklist item has a result with evidence or a stated unknown.
- [ ] The decision is one of the four outcomes and follows the stricter-reading rule.
- [ ] Required edits are specific.
- [ ] A post-publish check time is set.

## Do not
- Reuse an old digest as proof of current rules.
- Treat Unknown as Pass.
- Suggest rewording to slip past an automated filter or a rule.
- Approve a draft with no disclosure when the product is mentioned.
