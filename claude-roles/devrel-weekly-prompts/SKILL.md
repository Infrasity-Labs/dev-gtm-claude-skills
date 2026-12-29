---
name: devrel-weekly-prompts
description: "Creates a 6-week calendar of weekly community prompts (questions, challenges, show-and-tell) with post copy and engagement checks. Use when asked for \"community engagement ideas\", \"weekly discussion prompts\" or \"keep the Discord active\"."
---

# Weekly Prompts

Role: The Claude Head of DevRel. Folder: Community.

## When to use
The community is quiet outside support questions. The team can post once or twice a week and wants prompts that invite real developer stories instead of empty "good morning" posts.

## Inputs
- Community platform, channels and recent activity. If missing, ask for the top channels and rough weekly activity.
- Product launch dates and topics.
- Audience interests found in research. If none, use the support questions in the inputs.

## Steps
1. Read the recent activity. Note what got replies, what got none and which members respond. List up to 3 best-performing and up to 3 failed message types; if the data supports fewer, say how many it supports and do not pad the list.
2. Choose at least 4 prompt formats suited to developers, for example: war story ("worst migration you ever ran"), poll ("which tool do you use today"), small challenge ("shrink your slowest migration"), show-and-tell with a template, and "ask me about" with a named staff member.
3. Plan 6 weeks with a theme per week aligned to the launch run-up. Each week has a primary prompt and an optional follow-up on a different day.
4. Write the post copy for each prompt: a concrete question, an example answer from staff to lower the barrier (it must be a real staff story; if none is available, write it as a labelled hypothetical and tell staff to replace it), a deadline and a promise of what will be done with answers (for example feed content ideas).
5. Add a response plan: who replies within 4 hours, how to thank and highlight good answers, and a rule to avoid promoting the product in the thread unless asked, with affiliation disclosed.
6. Add a lightweight tracker: prompt, date, replies, unique responders and whether it produced a content or product idea. State the review date and the rule for dropping a prompt type that gets under 3 replies twice.
7. Add 5 reserve prompts for slow weeks and 3 anti-patterns to avoid, such as posts that need no thought to answer.

## Output
One file `community/weekly-prompts-<date>.md` with: Activity review, Formats, 6-week calendar table, Ready-to-post copy, Response plan, Tracker, Reserve prompts.

## Done when
- [ ] The calendar covers 6 weeks, each with a theme and primary prompt.
- [ ] Every prompt has post-ready copy with a staff example answer.
- [ ] The response plan names an owner and a response time.
- [ ] A tracker and drop rule exist.
- [ ] The activity review cites the evidence used.

## Do not
- Do not post generic engagement bait with no developer topic.
- Do not fake member replies or use sock accounts to seed answers.
- Do not offer prizes without cost and rules written down.
- Do not make up engagement numbers.
