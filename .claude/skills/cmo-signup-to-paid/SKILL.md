---
name: cmo-signup-to-paid
description: "Analyses how signed-up teams become paying customers: activation speed, seats, source, time to pay and the traits of paid versus unpaid teams, then suggests conversion experiments. Use when someone says 'why do signups not pay', 'what do paying teams have in common' or 'improve trial to paid conversion'."
---

# Signup-to-Paid

Role: The Claude Devtool CMO. Folder: Measurement.

## When to use
Signups and a few paying teams exist, but nobody knows what separates the two. The user has team-level data from the product and billing. With small numbers the skill must give patterns for investigation and not conclusions.

## Inputs
- Team-level table: signup date, size, activation, source, paid, paid date. If missing, ask for an export with those columns.
- Pricing and pilot terms. If missing, mark pricing as unknown.
- Notes from sales conversations with paying and non-paying teams. If missing, skip the qualitative part and say so.

## Steps
1. Check the data: count rows, remove or flag duplicates, check that paid teams are activated and that the paid date is not before signup (if only months are given, same month is allowed and times are in whole months). Note how many teams the file covers against total signups if known, and whether it is a sample. List issues.
2. Compute overall conversion: teams, activated, paid, with rates and an approximate 95 percent interval (Wilson) for small counts. Compute the time from signup to payment (median and range) for paid teams, and days to activation (median) for activated teams. Show the lists of values used.
3. Compare paid and unpaid teams on each trait: activation, days to activation, team size at signup, source. Show a table with counts, never only percentages, and call a difference 'weak signal' when either group has fewer than 10 teams (the usual case). Note exposure: teams that signed up recently have had little time to pay, so 'unpaid' may mean 'not yet'.
4. Find the leading behaviours: for example paid teams all activated within N days. State the pattern as an observation, with the counts, and the risk of reading cause into it.
5. Read the sales notes for objections and triggers, quoting the notes, and link them to patterns in the table.
6. Propose 3 experiments to test the patterns: each with the change, the metric, the sample needed to be meaningful and what would stop it. Size the sample with the two-proportion rule n per arm = 7.84 x (p1 x (1-p1) + p2 x (1-p2)) / (p1 - p2)^2 (80 percent power, 5 percent significance), then divide by monthly volume to get months, and say plainly when it is many months. If no baseline exists for the metric, say the sample cannot be sized yet. Examples: guide teams to a first run within 3 days, offer the pilot only after activation.
7. Write a follow-up question list for up to 5 unpaid activated teams. If fewer exist, say how many and use those.

## Output
Write `measurement/signup-to-paid-<date>.md` with sections: Data checks, Conversion summary, Paid versus unpaid table with counts, Time to pay, Patterns with caveats, Qualitative notes, Experiments, Follow-up questions.

## Done when
- [ ] Data checks are documented.
- [ ] The comparison table shows counts for each trait.
- [ ] Small groups are labelled as a weak signal.
- [ ] Median time to payment and activation are computed with the data shown.
- [ ] Three experiments have a metric and a stated sample limit.

## Do not
- Do not claim causes from a few teams.
- Do not drop teams that do not fit a pattern.
- Do not publish team names outside the company.
- Do not recommend discounting before testing activation.
