---
name: launch-launch-targets
description: "Sets realistic launch targets (stars, signups, activations, press, demos) by working back from the funnel baseline and past launches. Use when the user asks \"what numbers should we aim for\", \"set launch goals\" or \"how many signups is good\"."
---

# Launch Targets

Role: The Claude Launch Lead. Folder: Launch Plan.

## When to use
A launch is planned and someone must agree on numbers before it starts, so that the recap can say honestly whether it worked. The user usually has monthly traffic and signup figures and a sense of channel reach but no model connecting them.

## Inputs
- Baseline funnel: visits, signups, activated users, paying teams per month. If missing, ask for the last three months; without them, give ranges expressed as multiples and mark them "unanchored".
- Audience by channel: followers, list size, community members, repo stars. If missing, write "unknown" for the channel and set its target to "learn, no target". Earned channels with no owned audience (Hacker News, Product Hunt) are always "learn, no target"; show only an anecdote range from step 2 as context.
- Past launch or spike data if any. If none, say so; do not borrow other companies numbers as your own.
- The single goal from the launch brief, if one exists.

## Steps
1. Compute the baseline conversion rates from the funnel: visit to signup, signup to activated, activated to paying. Show the arithmetic and use only the supplied numbers.
2. Define three scenarios: floor (nothing goes viral), plan, and stretch. For owned channels, express launch-week visits as a range tied to the audience size you were given, and state the reach assumption (share of the audience that visits) as an unanchored assumption. For earned channels, floor is zero, and plan and stretch are not targeted. If you quote an outside benchmark (such as a Show HN traffic story), open the source page, record the URL and label it an external anecdote, not a promise. If you find none, say so.
3. Take the normal launch-week traffic (monthly visits times 7 over 30) as the base; it converts at the baseline rates. Add the launch visits from step 2 on top. Apply conversion rates to get signups, activations and paying teams per scenario. Launch traffic converts worse than steady traffic, so apply a haircut to the rates for the added visits only, state the percentage you assumed (an unanchored assumption) and use a larger haircut in the floor scenario than in plan.
4. Choose one headline target (the goal from the brief) and at most three supporting targets. Everything else is tracked but not targeted. If the owned channels move the headline metric by less than a normal week's variation, say so plainly and treat earned channels as upside to learn from, not as part of the target.
5. Define guardrail metrics that must not get worse, such as time to first successful run, support response time and docs error rate.
6. Write the measurement plan: for each metric, the source (analytics, GitHub, signup database, UTM links), who pulls it and when (launch day at hour 4, hour 12, day 7).
7. State what result would change the plan, for example "if signups are below the floor by hour 6, move the creator posts earlier".

## Output
One file `launch-plan/launch-targets-<date>.md` with: Baseline table with arithmetic, Scenario table (floor, plan, stretch per metric), Headline target, Supporting targets, Guardrails, Measurement plan (metric, source, owner, checkpoint), Assumptions and sources with URLs.

## Done when
- [ ] Baseline rates are computed from user-supplied numbers and the arithmetic is shown.
- [ ] Three scenarios exist for every targeted metric and the plan scenario includes a stated conversion haircut.
- [ ] There is exactly one headline target.
- [ ] Every external benchmark cites an opened URL and is labelled an anecdote, or is omitted.
- [ ] Each metric has a named source and a checkpoint time.

## Do not
- Do not present a target as a prediction.
- Do not use another company numbers without a URL and a label.
- Do not set targets for channels where the audience size is unknown.
- Do not hide the arithmetic.
