---
name: growth-channel-targets
description: "Produces a per-channel target sheet that backs a revenue or signup goal into numbers for each acquisition channel, with assumptions and a review date. Use when asked to \"set channel targets\", \"how many signups do we need from each channel\" or \"plan next quarter acquisition\"."
---

# Channel Targets

Role: The Claude Head of Growth. Folder: Growth Model.

## When to use
A growth lead has a quarterly goal (new paying teams, activated users or pipeline) and needs a number for every channel so each owner knows what to hit. They have last quarter's channel mix or can estimate it.

## Inputs
- The goal: metric, number and date (for example 20 paying teams by end of quarter). If missing, ask one question: "what outcome and by when?".
- Current funnel rates from signup to paid, for example from the funnel map (`growth-model/funnel-map-*.md`). If missing, use only the rates you can compute and flag the rest.
- Signups or visits by channel for the last 1 to 3 months (analytics, UTM report). If not available, list channels in use from the product brief and mark volumes "not measured".
- Budget and headcount per channel if any (paid spend, content hours).

## Steps
1. Restate the goal as a target at the bottom of the funnel, then work backwards: paid teams needed, activated users needed (using signup to activated and activated to paid rates), signups needed, visits needed. Show each division. If the paid column is a running count of teams (a stock), use net adds (this month minus last month) and say that gross adds and churn are not measured. If per-channel paid counts are under 5, use one activated-to-paid rate for all channels and label it an assumption.
2. List channels actually in play: organic search, docs, GitHub and open source, community (Reddit, Hacker News, Discord), content and newsletters, paid, referral and word of mouth, outbound or founder-led. Drop channels with no owner and no budget.
3. For each channel record last period volume, signup to activated rate and signup to paid rate where measurable. Channels with different quality must have different rates, not the blended one.
4. Allocate the required signups across channels. Rule: base on the observed share, then add stretch only where there is a named lever (a launch, a budget increase, a new page). Write the lever next to every stretch number.
5. Create three scenarios: floor (current rates, no changes), plan, stretch. Give each channel a number in each scenario and the sum.
6. For each channel set the leading indicator that can be checked weekly (for example docs visits, installs, qualified conversations) with a weekly pace derived from the quarter number.
7. Name the owner, the review date (every 2 weeks) and the rule that triggers reallocation (for example a channel at under 50 percent of pace for 3 weeks).
8. Save the file and give the plan scenario table in chat.

## Output
Write `growth-model/channel-targets-<date>.md` with: Goal and back-solve (arithmetic); Channel table (last period, rate to activated, rate to paid, floor, plan, stretch, lever, owner, weekly indicator); Assumptions list; Review cadence and reallocation rule; Risks (the 3 assumptions that move the result most).

## Done when
- [ ] The back-solve from goal to visits shows each division and matches the channel totals.
- [ ] Every channel has floor, plan and stretch numbers and a named owner.
- [ ] Each stretch number cites a named lever.
- [ ] Assumptions and unmeasured rates are listed explicitly.
- [ ] A weekly leading indicator and a reallocation rule exist.

## Do not
- Do not use one blended conversion rate for all channels.
- Do not set a target for a channel nobody owns.
- Do not invent channel volumes; mark them not measured.
- Do not promise stretch numbers with no lever.
