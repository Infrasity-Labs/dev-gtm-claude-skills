---
name: reddit-karma-plan
description: "Produces a 6 week plan for a real person to earn genuine karma and trust in target subreddits by being useful, without gaming. Use when someone says \"we need karma to post\", \"plan karma for our founder account\" or \"how do we build reputation on Reddit\"."
---

# Karma Plan

Role: The Claude Reddit Marketer. Folder: Account Health.

## When to use
A founder, engineer or marketer will post under their own real account and the account has little history or hits karma and age gates in target subreddits. The aim is reputation earned by helping, not points farmed.

## Inputs
- The person's Reddit username and a short bio of what they genuinely know (their real expertise). If missing, ask for the three topics they could answer well without looking anything up.
- Target subreddits and their karma or age gates, from the Rules Digest if available (for example `subreddit-map/rules-digest-<date>.md`). If unknown, open the rules and note gates.
- Weekly time budget; default 3 hours.

## Steps
1. Open the person's public profile page (only their own, with their permission) and record account age, karma split, and recent activity. If it is not reachable or the account is a stand-in, ask them to paste the numbers and label the snapshot "pasted".
2. List each target subreddit's gates (minimum age, karma, comments) from its rules block on the main page, and mark which are currently unmet. Many subs state a gate without its number (for example "posters need karma in this sub"): write "amount not shown, not verified" and plan to ask the mods. Karma in unrelated subs often does not count; note this when the rule says so.
3. Pick 5 to 8 helper subreddits where the person's real expertise matches open questions, including at least 2 not related to the product.
4. Define the earning method: answer open questions with specific, correct, first-hand detail; add useful corrections; share a real troubleshooting story. Set a floor of quality: each reply must stand alone without any link.
5. Build a 6 week schedule with weekly targets for number of helpful comments (guidance: 5 to 10 a week, not a quota to hit at the expense of quality) and one slow-burn post in week 4 or later if the community allows it.
6. Add guardrails: no vote asks, no vote rings, no karma-swap subs, no deleted-and-reposted content, no repeated product mentions. Product mentions stay at zero until the gates are met and the sub allows them with disclosure.
7. Define review points: at the end of each week, check removals, downvoted comments and mod messages, and adjust.
8. Define a "ready to promote" threshold: gates met, at least 4 weeks of activity, no removals unresolved.

## Output
`account-health/karma-plan-<username-or-role>-<date>.md` with: account snapshot, gate table per subreddit, helper subreddit list with reasons, weekly schedule, quality rules, review checklist, and the ready-to-promote threshold.

## Done when
- [ ] Every target subreddit gate is listed with its source URL or marked "not verified".
- [ ] The plan names at least 5 helper subreddits tied to the person's real expertise.
- [ ] Each week has concrete targets and a review check.
- [ ] Zero product links are scheduled before the ready-to-promote threshold.
- [ ] The guardrails exclude every vote or karma manipulation tactic.

## Do not
- Plan activity for fake or purchased accounts, or for accounts the person does not personally operate.
- Suggest karma farming subreddits or low-effort repost loops.
- Promise a karma number by a date; karma is a result, not a target.
- Invent gate values; read them from the rules.
