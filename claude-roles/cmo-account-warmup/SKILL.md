---
name: cmo-account-warmup
description: "Creates a 30 day plan for an honest team member to build a real Reddit and community presence through helpful participation before ever mentioning the product, with weekly tasks and limits. Use when someone says 'our Reddit account is new', 'how do we start posting without being banned' or 'build credibility in communities'."
---

# Account Warmup

Role: The Claude Devtool CMO. Folder: Reddit & Community.

## When to use
A real engineer or founder on the team wants to become a known, helpful member of relevant communities. This is not about faking history or multiple accounts: it is a schedule for real participation under the person's own name or disclosed role.

## Inputs
- Person and account: who will post, their expertise and their time budget per week. If missing, assume 3 hours a week.
- Target communities and their rules (from `cmo-subreddit-rules`). If missing, research 5 communities and read their rules first. If the rules could not be opened (Reddit often blocks automated fetches), mark them 'unverified' in the plan and make reading the live rules by the person, in their own browser, the first task of week 1.
- Topics the person can answer well. If missing, ask for 5 topics they know deeply.

## Steps
1. Set the principles in writing: one real account, affiliation in the profile or disclosed when relevant, no vote or comment manipulation, no shared logins, follow each community's rules.
2. Write the profile checklist: username honest enough to be recognised, a bio that states the role at the company if the person chooses, and a link to a personal or project page only where allowed.
3. Week 1: read only. Spend the time reading the top posts, new posts and rules in each community, and log 10 observed norms and 10 questions that went unanswered.
4. Week 2 to 3: contribute value. Set a target of 4 helpful answers a week in the person's field, not about our product, with sources and code, scaled to the time budget (about 20 minutes each). Log each with URL, community and response.
5. Week 4: contribute a first original post only where rules allow, for example a lesson learned or a free resource, with disclosure. Keep promotion to zero until at least 20 helpful contributions exist. At 4 a week that is reached after week 5, so the plan continues as a rolling phase until the count is met; say this in the plan instead of implying the product can be mentioned in week 4.
6. Define limits: no more than 1 in 10 contributions may mention the company, only when it answers the question, and stop immediately after a moderator warning.
7. Create the tracking log and a weekly review: contributions, responses, removals, reports, and what the community liked.
8. Write the exit conditions: if the account gets removed or banned, stop, do not create a replacement, and contact the moderators politely.

## Output
Write `reddit-and-community/account-warmup-<date>.md` with sections: Principles, Profile checklist, 4 week plan (tasks, targets, time), Limits, Tracking log template, Weekly review questions, Exit conditions, and community rule sources.

## Done when
- [ ] The plan states one real account, disclosure and no manipulation.
- [ ] Each of the 4 weeks has tasks and measurable targets.
- [ ] Limits for product mentions and a stop rule after warnings are written.
- [ ] A tracking log template with columns is provided.
- [ ] The plan says what to do if the account is banned and rules out creating replacements.

## Do not
- Do not suggest buying or renting accounts, aged accounts, vote rings or alt accounts.
- Do not promise karma or results.
- Do not recommend automating posts or comments.
- Do not tell the user to hide their employer.
