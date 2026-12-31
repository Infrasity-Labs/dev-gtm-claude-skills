# Example run: Budget Pacing

A recorded run of `/growth-budget-pacing` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are near the end of the month on paid. Are we on pace, which campaigns earn their money, and what should we shift?

## The result

# Budget pacing and reallocation (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. Spend and results are sample data (fictional). Budget (8,000 USD, 30 days, day 28 elapsed) is an input stated for this sample run. Break-even 347 USD per activated user is from the channel-tests output and rests on 2 paid teams (low confidence).

## Period and budget
Budget 8,000 USD; period 30 days; elapsed 28 days; days left 2.

## Pace table (formulas shown; numbers from the code output below)
| Item | Formula | Value |
|---|---|---|
| Spent | sum of campaign spend | 6,200 USD |
| Percent of budget spent | 6,200 / 8,000 | 77.5% |
| Percent of period elapsed | 28 / 30 | 93.3% |
| Daily average spend | 6,200 / 28 | 221.43 USD |
| Projected month end spend | 221.43 x 30 | 6,643 USD |
| Remaining budget | 8,000 - 6,200 | 1,800 USD |
| Days of budget left at current pace | 1,800 / 221.43 | 8.1 days |

Reading: spend is behind pace (77.5% spent at 93.3% elapsed). At the current pace the month ends about 1,357 USD under budget (8,000 - 6,643).

## Campaign table (counts behind each cost; low confidence = fewer than 10 outcomes)
| Campaign | Spend | Clicks | Signups | Activated | SQL | Paid | CPC | per signup | per activated (x break-even) | per SQL | per paid | Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Google: database migration tool | 1,800 | 820 | 64 | 9 | 2 | 1 | 2.20 | 28.12 | 200.00 (0.58x) | 900.00 | 1,800.00 | Scale |
| Google: flyway alternative | 900 | 410 | 38 | 8 | 2 | 1 | 2.20 | 23.68 | 112.50 (0.32x) | 450.00 | 900.00 | Scale |
| LinkedIn: platform leads sponsored post | 2,400 | 310 | 41 | 2 | 0 | 0 | 7.74 | 58.54 | 1,200.00 (3.45x) | n/a (0) | n/a (0) | Pause |
| Reddit Ads: r/devops promoted | 600 | 540 | 22 | 1 | 0 | 0 | 1.11 | 27.27 | 600.00 (1.73x) | n/a (0) | n/a (0) | Fix |
| Carbon Ads: backend newsletter slot | 500 | 180 | 9 | 1 | 0 | 0 | 2.78 | 55.56 | 500.00 (1.44x) | n/a (0) | n/a (0) | Fix |

Confidence flags: every campaign has under 10 activated, SQL and paid outcomes (Google: 9 and 8 activated, 2 SQL, 1 paid each), so all classifications are low confidence; Carbon also has only 9 signups. The classes are provisional.

## Class rules (written before applying)
- Scale: cost per activated user <= 1.0x break-even AND at least 1 sales-qualified lead or paid team.
- Hold: within 1.0x and no SQL or paid yet (none this period).
- Fix: cost per activated user between 1.0x and 2.0x break-even: keep spend flat and change one variable (creative or audience).
- Pause: cost per activated user above 2.0x break-even, or 0 activated after spend above 1x break-even.
Applied: both Google campaigns Scale; Reddit (1.73x) and Carbon (1.44x) Fix; LinkedIn (3.45x) Pause.

## Reallocation plan (next 30 days, daily spend; increases capped at 20 percent per step)
| Campaign | Current per day (spend / 28) | Proposed per day | Change |
|---|---|---|---|
| Google database migration tool | 64.29 | 77.14 | +12.86 (+20%, at the cap) |
| Google flyway alternative | 32.14 | 38.57 | +6.43 (+20%, at the cap) |
| LinkedIn platform leads | 85.71 | 0 | -85.71 (pause) |
| Reddit Ads | 21.43 | 21.43 | 0 (fix creative only) |
| Carbon Ads | 17.86 | 17.86 | 0 (fix; one variable) |
| Total committed | 221.43 | 155.00 | -66.43 per day |

Net change: not zero-sum. The caps limit how much can move to the Google campaigns (+19.29 of the 85.71 freed), so committed spend falls by 66.43 per day, about 1,993 USD over 30 days. Of an 8,000 USD budget, 155 x 30 = 4,650 is committed and 3,350 is uncommitted; hold it as a reserve for the channel tests (CT1 to CT4) rather than spending it on campaigns that did not earn it. Hypothesis (not a forecast): the Google keywords may keep their cost per activated user at the current level for 20 percent more spend; the larger the increase the less likely.
Caps: no campaign increases by more than 20 percent in this step. A second step can add up to 20 percent a week later if the cost per activated stays under 1.0x.

## Pacing issues
Cannot be checked from the data given: daily caps, ad schedule, uneven early spend, budget-limited or audience-limited status, platform delivery problems (no platform export). What the data hints: flyway alternative has 12,000 impressions and 410 clicks (CTR 3.4 percent) against 41,000 impressions and 820 clicks for the broader term (CTR 2.0 percent), so it may be audience-size limited, which would make a 20 percent increase impossible to spend. Verify impression share lost to budget and to rank in Google Ads before raising.
Under-pace spend itself (77.5 versus 93.3 percent) needs a cause: unspent budget could be a cap, a schedule, or low volume; not known.

## Alerts
- Spend above 120 percent of pace: more than 186 USD per day (1.2 x 155) for any 2 consecutive days, or a campaign above 120 percent of its own daily figure.
- Cost per activated above 2x break-even (695 USD) for 7 days, per campaign: pause review.
- Zero conversions after a set spend: 350 USD (about 1x break-even per activated) with no signups, pause review.
- Tracking alert: unattributed signups above 20 percent.

## Next review
Date: 2027-01-05 (one week after the change), then weekly. Data that would change the recommendation: SQL or paid counts reaching 10 per campaign; Google impression share data showing budget limit; LinkedIn audience change test results; fixing break-even with real margin and payback figures (assumed 80 percent and 12 months).

## Code output
```
spent 6200 = 77.5% of budget; elapsed 28/30 = 93.3%
daily avg 221.43; projected month end 6643; remaining budget 1800; days of budget left at pace 8.1; days left in period 2
Google Search / database migration tool: spend 1800 daily 64.3 | CPC 2.20 | /signup 28.12 (n=64) | /activated 200.00 (n=9) = 0.58x BE | /SQL 900.00 (n=2) | /paid 1800.00 (n=1) | low-confidence (<10): activated,SQL,paid
Google Search / flyway alternative: spend 900 daily 32.1 | CPC 2.20 | /signup 23.68 (n=38) | /activated 112.50 (n=8) = 0.32x BE | /SQL 450.00 (n=2) | /paid 900.00 (n=1) | low-confidence (<10): activated,SQL,paid
LinkedIn / platform leads sponsored post: spend 2400 daily 85.7 | CPC 7.74 | /signup 58.54 (n=41) | /activated 1200.00 (n=2) = 3.45x BE | /SQL n/a (n=0) | /paid n/a (n=0) | low-confidence (<10): activated,SQL,paid
Reddit Ads / r/devops promoted: spend 600 daily 21.4 | CPC 1.11 | /signup 27.27 (n=22) | /activated 600.00 (n=1) = 1.73x BE | /SQL n/a (n=0) | /paid n/a (n=0) | low-confidence (<10): activated,SQL,paid
Carbon Ads / backend newsletter slot: spend 500 daily 17.9 | CPC 2.78 | /signup 55.56 (n=9) | /activated 500.00 (n=1) = 1.44x BE | /SQL n/a (n=0) | /paid n/a (n=0) | low-confidence (<10): signups,activated,SQL,paid
```
