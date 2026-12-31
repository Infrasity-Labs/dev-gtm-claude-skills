---
name: reddit-ban-recovery
description: "Produces a recovery plan and appeal draft after a subreddit ban, sitewide suspension or sharp rate limiting, using only official and moderator-approved routes. Use when someone says \"we got banned from r/x\", \"how do we appeal a Reddit ban\" or \"recover after a suspension\"."
---

# Ban Recovery

Role: The Claude Reddit Marketer. Folder: Safety.

## When to use
A real team account has been banned from a subreddit, suspended sitewide, or is limited. The account holder wants a calm, honest recovery path. This plan never evades a ban; evasion deepens the problem and can lead to permanent suspension.

## Inputs
- Type of action: subreddit ban (with the ban message), sitewide suspension notice, or rate limit message. Paste the text. If missing, ask for it.
- The items that led to it (permalinks) and the account's recent activity.
- The rules of the subreddit and Reddit's relevant policies.
- How to read Reddit: open subreddit rules and Reddit Help Center pages in a browser tool, because plain fetches are often blocked. Reddit's appeal form needs a login and is not opened; cite the help article that describes it instead.

## Steps
1. Identify the action type from the message. For subreddit bans, find the rule cited, the duration (temporary or permanent) and the modmail route. For sitewide suspensions, find the official appeal route in Reddit's help center. Open the pages and record URLs.
2. Stop all activity for the affected scope: no posting from other accounts, no VPN tricks, no new accounts, no asking friends to post for you. State this as the first line of the plan.
3. Reconstruct what happened: open the items listed and compare with the rules and with Reddit's sitewide policy, in the Removal Log format. Be honest about the team's mistake if there was one.
4. Draft the appeal: for a subreddit ban, a short modmail with the account name, what you understand went wrong, what has changed (for example "we now disclose and ask first"), and a polite request to review, without arguing or pleading. For a sitewide suspension, use Reddit's own appeal form with the facts. Keep it under 150 words, factual and contrite where warranted.
5. Define the wait: do not send more than one appeal, wait the stated response time or at least 7 days, then one polite follow-up if the route allows it. Accept a permanent ban if the answer is no.
6. Plan the account's future in other communities: pause promotional activity for at least 30 days, return only to helpful participation, rerun Rules Check, Activity Mix and Ban Watch before any mention.
7. Add the prevention items found in the review to the team's checklist and share them with other posters.

## Output
`safety/ban-recovery-<account>-<date>.md`: the classification, sources, the reconstruction, the appeal draft, the waiting and follow-up rules, the 30 day pause plan and the prevention list.

## Done when
- [ ] The action type and the official appeal route are identified with opened URLs.
- [ ] The plan states no evasion or new accounts as its first rule.
- [ ] An appeal draft exists, under 150 words, with ownership of the mistake where one occurred.
- [ ] The follow-up limit and the acceptance of a final no are stated.
- [ ] A 30 day pause and re-entry checks are scheduled.

## Do not
- Create alternate accounts, use proxies or ask others to post on your behalf.
- Argue with moderators publicly or on other platforms.
- Send repeated appeals or flood the moderators.
- Invent excuses; if the team broke a rule, say so.
