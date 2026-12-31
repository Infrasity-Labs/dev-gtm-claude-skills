---
name: cmo-campaign-targets
description: "Sets a measurable target, baseline, leading indicator, owner and review date for each marketing campaign, using real funnel numbers and stating assumptions. Use when someone says 'set targets for this campaign', 'what is a good goal for the launch' or 'how do we know if it worked'."
---

# Campaign Targets

Role: The Claude Devtool CMO. Folder: Measurement.

## When to use
A campaign (launch, content series, creator sponsorship, Reddit programme) is planned and nobody has said what success is. The user has funnel numbers or can get them. Targets must come from the baseline, not from hope.

## Inputs
- List of planned campaigns with dates and budget. If missing, ask for 1 to 5 campaigns and the dates.
- Baseline funnel numbers. If missing, record 'baseline unknown' and make the first target 'measure baseline'. If a column such as paying teams could be a running total or new teams per month, state which one you assume.
- Capacity and cost per hour of the team. If missing, state the assumption that time cost is zero and flag it.

## Steps
1. For each campaign write the one business outcome it serves: signups, activated teams or paying teams. Pick one primary metric only. Prefer a metric that has at least 20 events per month in the baseline, so a target can be told apart from noise. If paying teams are fewer than that, make activated teams primary and show paying teams as context only.
2. Pull the baseline: last 3 to 6 months of the primary metric, the average and the range. Compute the average monthly change from the data and show it in numbers. Compute the baseline run rate for the campaign month (last month plus the average change). State clearly if the data has too few months to see a trend.
3. Define the chain from activity to the outcome: reach, visits, signups, activation, paid. Take the conversion rates from the baseline (for example signup to activated 42 of 310). Show the arithmetic. If reach is unknown, state an assumed reach range and label it as an assumption, not data.
4. Set three targets per campaign as extra primary-metric events above the baseline run rate: floor (still worth it), base and stretch. Derive each from the chain and the plausible reach. If a target is smaller than the baseline's month-to-month range, say it cannot be told from noise. Add the budget, the cost per extra activated team at each target (budget divided by the extra events, not by all events), and what you will stop or change if the floor is missed.
5. Choose one leading indicator that can be seen in the first week (for example docs visits from the tracked link) and its threshold.
6. Define tracking: the link parameters (utm source, medium, campaign), where the number is read, the owner and the review dates (day 7, day 30, day 90). Note the attribution limits: self-reported source, dark social, AI search referrals.
7. Write the decision rules: continue, change or stop, and who decides.

## Output
Write `measurement/campaign-targets-<date>.md` with sections: Baseline table, Conversion chain with arithmetic, Campaign target table (primary metric, floor, base, stretch, budget, cost per activation, leading indicator, tracking link, owner, review dates), Decision rules, Assumptions and attribution limits.

## Done when
- [ ] Each campaign has one primary metric and floor, base and stretch targets.
- [ ] Targets are derived from baseline numbers with arithmetic shown.
- [ ] A leading indicator and tracking parameters are set for each campaign.
- [ ] Review dates and decision rules exist.
- [ ] Assumptions and attribution limits are stated.

## Do not
- Do not use industry benchmarks you did not open and cite.
- Do not set a single stretch target with no floor.
- Do not mix several primary metrics.
- Do not count vanity metrics such as impressions as success.
