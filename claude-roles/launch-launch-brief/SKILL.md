---
name: launch-launch-brief
description: "Produces a one-page launch brief: what is launching, for whom, the single goal, channels, owners and the freeze date. Use when the user says \"we are launching soon\", \"write the launch brief\" or \"get the team aligned on the launch\"."
---

# Launch Brief

Role: The Claude Launch Lead. Folder: Launch Plan.

## When to use
A founder or marketer has a release or a coming-out-of-stealth moment and no written plan. The brief is the document every later launch asset points back to. It should take under an hour to produce and fit one page.

## Inputs
- Product facts: what ships, what is new, who it is for. Usually in a product brief, release notes or a README. If missing, ask the user for the release notes.
- Launch date or window and who is on the team. If unknown, state the assumption "date not set, pick with launch-date-picker" and leave owners as roles.
- Current audience size: stars, newsletter, followers, Discord members, design partners. If missing, write "not provided" rather than estimating.
- Budget and constraints: PR agency, paid spend, legal review, embargo partners. If missing, assume zero paid spend and no agency.

## Steps
1. Read every input in full. List the facts you will rely on in a "Source facts" block and mark anything the user did not state as an assumption.
2. Write the news in one sentence using the pattern "<Product> now <does the new thing> so <audience> can <outcome>". If the release has several features, pick the one a stranger would care about and demote the rest to "also shipping".
3. Name the primary audience (one job title and company size) and one secondary audience. State the one belief or behavior you want from them on launch day, such as "star the repo", "run the quickstart" or "book a pilot call". Only one primary goal is allowed.
4. Pick channels by fit, not by habit. For each of Product Hunt, Hacker News, Reddit and developer communities, X, LinkedIn, press, creators and the website, write "in", "light" or "out" with one reason tied to where the audience actually is. Do not put more than four channels at "in" for a team of under five people.
5. Assign an owner and a due date per channel and per asset (video, blog, docs update, listing). Use relative dates such as "L-3" for three days before launch or "L-0" for launch day (L is the launch day). Write "n/a" for a channel marked "out". Use names if given, else roles. Add a freeze date, normally 7 days before launch, after which copy changes need the launch lead approval.
6. Write the success definition: one headline metric, with a number only if the user supplied a baseline or target. Otherwise write "target to be set with launch-launch-targets".
7. List open questions that block the plan (date, embargo, pricing change, legal) and who must answer each by when.
8. Save the brief and read it back once checking that a new teammate could say what is launching, for whom and what success is, without asking anything.

## Output
One file `launch-plan/launch-brief-<date>.md` with sections: Source facts, The news (one sentence), Audience, Single goal, Channel plan (table: channel, in/light/out, reason, owner, due), Asset list with owners and due dates, Freeze date, Success definition, Open questions.

## Done when
- [ ] The news is stated in exactly one sentence of 30 words or fewer.
- [ ] There is exactly one primary goal and one named primary audience.
- [ ] Every channel is marked in, light or out with a reason, and at most four are "in" for a small team.
- [ ] Every asset and channel has an owner or role and a due date or relative date such as "launch minus 7".
- [ ] Assumptions are labelled and no number appears that the user did not supply.

## Do not
- Do not invent audience sizes, targets or budgets.
- Do not list every feature as the news; one headline only.
- Do not commit to channels the team cannot staff on launch day.
- Do not leave the goal as "awareness"; name an observable action.
