# Example run: Board Slide

A recorded run of `/growth-board-slide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write me one board slide on growth for the Lattice update. Be honest, our investors are sceptical.

## The result

# Board slide: Lattice growth (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. All numbers come from `funnel-monthly.csv`, `paid-campaigns.csv` and `signup-flow.md`; all are fictional sample data and the slide footer must say so if it is used in a demo.

## Slide title and layout
Title (the takeaway): "MRR doubled in four months to 2,280 USD, but only 13.5 percent of signups reach activation"
Headline metric: Paying teams 6 and MRR 2,280 USD in November 2026 (3 teams and 1,080 USD in July), with 7 day activation at 13.5 percent of signups (42 of 310).
Layout:
- Left half: line chart of paying teams (bars) and MRR (line), July to November; below it a small funnel for November: 310 signups, 171 installed, 83 first run, 42 activated, 15 teams created, 9 cloud trials, 6 paying (running).
- Right half: three bullets (below).
- Footer: "Source: Lattice product and billing exports, sample data, as of 2026-11-30."

## Chart data table
| Month | Docs visits | Signups | Activated 7d | Activation % | Paying teams | MRR USD |
|---|---|---|---|---|---|---|
| 2026-07 | 3,900 | 214 | 29 | 13.6 | 3 | 1,080 |
| 2026-08 | 4,300 | 238 | 33 | 13.9 | 4 | 1,440 |
| 2026-09 | 4,700 | 266 | 36 | 13.5 | 4 | 1,560 |
| 2026-10 | 5,000 | 291 | 39 | 13.4 | 5 | 1,920 |
| 2026-11 | 5,200 | 310 | 42 | 13.5 | 6 | 2,280 |

## Growth rates with arithmetic (code output below)
- MRR: 2,280 / 1,080 = 2.11x over 4 months; compound monthly growth rate = (2,280 / 1,080)^(1/4) - 1 = 20.5 percent. Month on month: +33.3, +8.3, +23.1, +18.8 percent.
- Signups: 310 / 214 = +44.9 percent over 4 months; compound monthly rate (310 / 214)^(1/4) - 1 = 9.7 percent. Month on month: +11.2, +11.8, +9.4, +6.5 percent (decelerating).
- Paying teams: 6 / 3 = 2x; compound monthly rate 18.9 percent. Base note: the base is 3 teams, so one team moves the rate by 25 to 33 percent; do not present these as a trend.
- Docs visits +33.3 percent (3,900 to 5,200); signup per docs visit 5.5 to 6.0 percent.

## Bullets (right side)
1. MRR 2,280 USD (6 paying teams); +2.1x since July, on a base of 3 teams (small base).
2. Top of funnel is growing (signups +45 percent since July, +6.5 percent last month), but activation has been flat at 13.4 to 13.9 percent for five months. Weakest metric: 42 of 310 signups activate; the largest leak is first run, where 49 percent of installers (83 of 171) reach it.
3. What is being done (plan, not results): a starter migration for first run, a shorter signup form test (specified at 7 weeks for a 20 percent relative lift) and a docs call to action test (to be specified).

## Drivers
- What moved MRR: not established. The paid teams went up by 1 in each of Aug, Oct and Nov; the file does not say which channel or launch produced them. Paid ads (28 days): 6,200 USD spent, 174 signups, 21 activated, 2 paid teams.
- The single biggest thing that changed this period: not provided by the founder, so not stated.

## Plan and asks (next quarter, targets are proposals)
The goal tree file was not available, so the bets are options to be confirmed.
| Bet | Target (proposal) | Leading indicator | Owner (role) |
|---|---|---|---|
| 1. Starter migration so first run is faster (Lattice 1.0 timing) | first run per install from 48.5 percent (83 of 171) to 60 percent | first run within 24 hours of install | Founder and engineer |
| 2. Signup form and docs CTA tests | signup submit rate from 30 percent to 36 percent (if the test shows it) | weekly submit rate | Head of Growth |
| 3. Team conversion: approvals trial for teams with 3 or more users | cloud trials from 9 to 14 per month | team_created to trial rate | Founder |

Asks (concrete):
1. Introductions to 3 platform leads at companies with 100 to 300 engineers for pilot calls.
2. A decision by 2027-01-15 on whether SSO stays on the custom plan only.
3. One more engineering day per week for the next quarter (from 1 to 2).

## Speaker notes (about 150 words)
In four months MRR went from 1,080 to 2,280 USD, but that is 3 teams growing to 6, so I would not read it as a trend yet. Signups are up 45 percent, and growth is slowing month on month, from 11 percent to 6.5 percent. The honest problem is activation: about 13.5 percent of signups reach a first migration against a shadow copy, and that has not moved in five months. The biggest leak is after install, where fewer than half of installers reach a first run. We are shipping a starter migration with 1.0, and testing a shorter signup form. Paid ads are not yet the answer: 6,200 USD spent over 28 days produced 2 paying teams in the sample data, which is too few to judge. We ask for three introductions, a decision on SSO packaging and more engineering time.

## Likely questions and answers (data only)
1. Is growth accelerating? No on signups: month on month growth fell from 11.2 percent to 6.5 percent. MRR growth is lumpy because it is 1 team per month.
2. What does a customer cost? Paid channels: 6,200 USD for 2 paid teams in 28 days is 3,100 USD per paid team, a 2 outcome estimate with very low confidence. Average revenue per paid team is 380 USD per month (2,280 / 6), so payback would be about 8.2 months (3,100 / 380) if it held. Organic and founder-led teams are not included.
3. Why is activation flat? Not established; the funnel shows the largest losses at first run and at team creation. No experiment has produced a significant win yet.
4. What is the ARR? MRR 2,280 x 12 = 27,360 USD run rate; it is not recurring revenue guaranteed, since pilots are 3 month flat fee.
5. What will the next quarter's number be? No forecast is given; the targets are proposals.

## Number trace
| Number on slide | Source |
|---|---|
| 6 paying teams, 3 in July | funnel-monthly.csv paid_teams (Nov 6, Jul 3) |
| 2,280 and 1,080 USD MRR | funnel-monthly.csv mrr_usd |
| 2.11x, 20.5 percent compound | computed: 2280 / 1080, (2280 / 1080)^(1/4) - 1 |
| 13.5 percent, 42 of 310 | funnel-monthly.csv activated_7d / signups; signup-flow.md |
| 13.4 to 13.9 percent | computed per month (table above) |
| +45 percent signups, +6.5 percent last month | 310 / 214 and 310 / 291 |
| 49 percent of installers reach first run (83 of 171) | funnel-monthly.csv Nov |
| 6,200 USD, 174 signups, 21 activated, 2 paid | paid-campaigns.csv sums |
| 3,100 USD, 8.2 months | 6,200 / 2; 3,100 / 380 |
| 380 USD per team | 2,280 / 6 |
| 27,360 USD | 2,280 x 12 |
| 30 percent to 36 percent target | signup-flow.md 372 of 1,240; target is a proposal |
| 48.5 to 60 percent target | 83 / 171; target is a proposal |

## Code output
```
2026-07 act% 13.6% signup/visit 5.5% MoM signups,paid,MRR: -
2026-08 act% 13.9% signup/visit 5.5% MoM signups,paid,MRR: +11.2% +33.3% +33.3%
2026-09 act% 13.5% signup/visit 5.7% MoM signups,paid,MRR: +11.8% +0.0% +8.3%
2026-10 act% 13.4% signup/visit 5.8% MoM signups,paid,MRR: +9.4% +25.0% +23.1%
2026-11 act% 13.5% signup/visit 6.0% MoM signups,paid,MRR: +6.5% +20.0% +18.8%
MRR x 2.111111111111111 CMGR MRR 0.2053905236534581 signups 0.0970766712646225 paid 0.18920711500272103
signups + 0.44859813084112155 visits + 0.33333333333333326
paid channel spend 6200 paid teams from ads 2 CAC 3100.0 payback months 8.157894736842104
ARR run rate 27360
```
