---
name: reddit-cadence-guard
description: "Produces a weekly cadence budget and guardrail sheet that caps posts, replies, product mentions and links per account and per subreddit. Use when someone says \"how often can we post\", \"set Reddit limits for the team\" or \"avoid looking like spam\"."
---

# Cadence Guard

Role: The Claude Reddit Marketer. Folder: Safety.

## When to use
Before scaling activity, when more people join the program, or after a warning. The team wants clear numbers per person and community so that activity looks, and is, human and compliant.

## Inputs
- The list of posters (real people with their own accounts), their account ages and roles. If missing, ask.
- Target subreddits and their rules (from the Rules Digest), including any posting frequency or ratio limits. If missing, open them.
- How to read Reddit: public subreddit pages show the rules in the sidebar when opened in a browser tool; plain fetches and rules.json are often blocked. If a rule body is collapsed or unreadable, record the rule title and mark the limit "not verified".
- The current reply queue and planned posts, if any (for example `thread-watch/reply-queue-<date>.md`).

## Steps
1. Open each target subreddit's rules and record any explicit limit: posts per week or per day, self-promotion ratio, days when promotion is allowed, minimum gaps between posts, and anything about links or domains. Record URLs. Where there is no explicit limit, say so.
2. Set the baseline per person: written as guidance, for example at most 5 to 10 substantive comments a day spread over the day, and at most 1 original post per subreddit per week. State these as conservative starting points, not Reddit-published limits, unless the rule says so.
3. Set the promotion budget: at most 1 in 10 contributions in a subreddit may mention or link the product, and the stricter subreddit rule overrides. Product mentions always carry a disclosure.
4. Set the per-subreddit caps: the lowest of the explicit rule limit and the baseline, with the subreddit's reaction history in mind (see the Removal Log).
5. Set concentration limits: no more than 30 percent of a person's activity in one sub unless it is their home community, no more than 3 comments in the same thread, no posting the same link in different subreddits within a week, and no bursts (more than 3 posts in one hour).
6. Define the tripwires that pause the program: two removals in a week, any warning in modmail, a drop in comment scores below 1 for three days in a row, or a mod request to stop. On a tripwire, follow the Ban Watch and Removal Log skills.
7. Build a weekly tracker the team fills in, with the counts per person and per subreddit versus the caps, and a Friday review where the totals are compared with the caps.

## Output
`safety/cadence-guard-<date>.md`: the rule limits found with URLs, per-person baselines, per-subreddit caps, the promotion budget, concentration limits, tripwires and the weekly tracker table.

## Done when
- [ ] Each cap says whether it comes from a subreddit rule (with URL) or is a conservative guideline.
- [ ] A promotion budget and a disclosure requirement are stated.
- [ ] Concentration and burst limits are defined.
- [ ] Tripwires and the actions they trigger are listed.
- [ ] A weekly tracker table exists.

## Do not
- Present guidance numbers as official Reddit limits.
- Split activity across accounts to stay under caps.
- Schedule posts with bots or tools that fake human timing.
- Raise caps after removals without reviewing the cause.
