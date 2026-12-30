# Example run: Channel Targets

A recorded run of `/growth-channel-targets` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Set channel targets for next quarter. We want 10 paying teams by 2027-03-31 and I need a number per channel so each owner knows what to hit.

## The result

# Channel targets for Q1 2027 (output of growth-channel-targets)

**NOTE: all inputs are FICTIONAL test sample files (Lattice). Every volume, rate and target below is based on sample data, not a real product.** Date: 2026-12-29.

## Goal and back-solve

Goal (assumed for this sample run, stated by the requester): **10 paying teams by 2027-03-31**, from 6 paying teams in Nov 2026 (funnel-monthly.csv). Net new paying teams needed = 10 - 6 = **4**. Churn is not measured, so net adds are used; if teams churn, more are needed.

Rates used (all computed from funnel-monthly.csv):
- Activated to net new paid: paid teams went 3 (Jul) to 6 (Nov), 3 net adds in the 4 months Aug to Nov, over 33 + 36 + 39 + 42 = 150 activated users. 3 / 150 = **2.0 percent**. This is the only rate measurable across all channels, so it is applied to every channel (per-channel paid counts are 0 to 2, too small). It is an assumption.
- Signup to activated: 42 / 310 = **13.5 percent** blended (channel rates below differ).

Division chain: 4 paid / 0.02 = 200 activated users needed. 200 / 0.135 = 1,476 signups needed in the quarter = 492 per month (vs 310 now). Docs visits needed at 5.96 percent visit to signup (310 / 5200): 1,476 / 0.0596 = 24,765 visits, about 8,255 per month (vs 5,200 now).
Reconciliation: the plan scenario below reaches 204 activated, x 0.02 = 4.08 net new paid, so 10.1 teams, within rounding of the 10 goal.

## Channel table (per quarter, Jan to Mar 2027; activated users in brackets)

Last period = paid-campaigns.csv (28 days, treated as one month) for paid channels. The unattributed row is monthly signups 310 minus the 174 paid-campaign signups, with activated 42 minus 21 attributed to paid campaigns; it mixes a 28 day and a monthly window, so treat it as approximate. Rate to paid per channel is observed only for paid campaigns: Google Search 2 paid of 102 signups (2.0 percent), LinkedIn 0 of 41, Reddit Ads 0 of 22, Carbon 0 of 9; unattributed not measured. Floor = last month x 3, current rates. Plan and stretch add volume levers and an activation lift (plan x1.25, stretch x1.40) whose lever is the quickstart fix (copy buttons, a sample migration, checklist) from the onboarding work; both lifts are targets to be tested, not forecasts.

| Channel | Last 28d signups | Activated | Rate to activated | Floor signups (activated) | Plan | Stretch | Lever for plan and stretch | Owner | Weekly leading indicator (plan pace) |
|---|---|---|---|---|---|---|---|---|---|
| Organic, docs, GitHub, direct (unattributed) | 136 | 21 | 15.4% | 408 (63.0) | 551 (106.3) | 653 (141.1) | Lattice 1.0 launch with shadow run (about 6 weeks out) and 2 posts per month; plan +35 percent signups, stretch +60 percent (targets, not forecasts) | Founder | docs visits (weekly); plan pace about 42 signups per week |
| Google Search | 102 | 17 | 16.7% | 306 (51.0) | 398 (82.9) | 459 (107.1) | budget +30 percent (plan) and +50 percent (stretch) on the "flyway alternative" campaign, which has the better cost per activated user | Growth lead | clicks and signups from Google Ads (weekly); plan pace about 31 signups per week |
| LinkedIn | 41 | 2 | 4.9% | 123 (6.0) | 123 (7.5) | 123 (8.4) | none named: hold spend, no stretch (4.9 percent activation) | Growth lead | signups from LinkedIn campaign (weekly); plan pace about 9 signups per week |
| Reddit Ads | 22 | 1 | 4.5% | 66 (3.0) | 66 (3.8) | 66 (4.2) | none named: hold spend, no stretch (4.5 percent activation, n=1) | Growth lead | signups from Reddit Ads (weekly); plan pace about 5 signups per week |
| Carbon Ads | 9 | 1 | 11.1% | 27 (3.0) | 27 (3.8) | 27 (4.2) | none named: hold, no stretch (n=9, too small) | Founder | signups from Carbon slot (weekly); plan pace about 2 signups per week |
| **Total** | 310 | 42 | 13.5% | 930 (126.0) | 1165 (204.2) | 1328 (265.0) | | | | |

Scenario result (net new paid = activated x 0.02, added to 6 current): floor 2.52 (about 8.5 teams), plan 4.08 (10.1), stretch 5.30 (11.3).
Finding: at current rates the floor misses the 10 team goal (8.5); volume alone, even at stretch volume, does not reach it; the plan needs the activation lift.

Channels dropped (no owner and no budget, or no measured volume): Reddit and Hacker News organic (no presence, no owner), referral and word of mouth (not measured), content newsletters outside Carbon (no owner). Founder-led outbound is inside the unattributed row because its signups are not tracked (not measured).

## Assumptions and unmeasured rates
1. paid_teams is a stock (billing count), net adds = difference; gross adds and churn not measured.
2. Activated to paid 2.0 percent is the same for all channels (assumption, n is 3 net adds).
3. 28 day paid-campaign window treated as one month.
4. Owners are roles in a 3 person company (Founder, Growth lead); real names to be confirmed by the user.
5. Per-channel signup to paid not measured for organic; no UTM on docs pages (events.csv), so the organic split between docs, GitHub, search and direct is not measured.
6. The 1.0 launch date (about 6 weeks away per product brief) falls inside the quarter.

## Review cadence and reallocation rule
Review every 2 weeks (first review 2027-01-12), owner: Growth lead. Reallocate when a channel is under 50 percent of its plan pace for 3 consecutive weeks: move its budget or hours to the channel with the lowest cost per activated user (Google Search "flyway alternative": 900 USD / 8 activated = 112.5 USD per activated, vs LinkedIn 2,400 / 2 = 1,200 USD per activated, computed from paid-campaigns.csv).

## Risks (assumptions that move the result most)
1. Activation lift x1.25: without it plan is 9.3 teams (volume levers only).
2. Activated to paid rate 2.0 percent: based on 3 net adds; if the true rate is 1.5 percent the plan gives 9.1 teams.
3. Launch effect on organic signups (+35 percent plan) is a target with no historical basis in the data.
