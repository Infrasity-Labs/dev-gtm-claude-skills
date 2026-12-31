# Example run: Monthly Report

A recorded run of `/devrel-monthly-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Put together the November DevRel report for our founder. Show what DevRel moved and be honest about weak spots.

## The result

# DevRel monthly report: November 2026 (sample run, based on FICTIONAL sample data)

Source: devrel-metrics.csv and product-brief.md. All numbers are invented sample numbers. No quarterly goals were supplied (the brief gives monthly totals, not targets). No previous month exists, so there is no baseline.

## Summary
1. DevRel activity in the file produced 310 signups, 56 activated and 6 paying teams on 132 staff hours and 2,550 USD cash (formulas below). These totals do not match the brief (see caveats).
2. Content gave 186 signups on 150 USD; the GitHub Actions tutorial was the best piece (61 signups, 14 activated, 2 paying teams).
3. Events cost 2,400 USD for 37 signups and 8 activated; the meetup sponsorship produced 9 signups and 1 activated.
4. Social shows 69 signups on 270 visits, a rate at least 3 times that of any other channel; treated as an anomaly until tracking is checked.
5. Decision requested: whether to move the meetup budget to tutorials and video (details at the end).

## Data validation and anomalies
- All 8 activity rows are dated 2026-11-04 to 2026-11-30, inside the month. Units: USD, hours, counts. OK.
- Event cost breakdowns add up: PgDay 900 + 400 + 500 = 1,800; meetup 500 + 100 = 600. Event total 2,400; plus the 150 USD video = 2,550 USD.
- Docs visits sum to 6,120 but the brief says 5,200 for the month. The rows (a subset) exceed the total, so either visits are double counted across channels or the brief is stale. Not resolved; I used the row data.
- Activated sums to 56 but the brief says 42. Signups (310) and paying teams (6) match the brief.
- The "Organic search and direct (not DevRel)" row is all zeros, yet DevRel rows already add up to all 310 signups. That implies nothing came from organic, which is not credible; the baseline is missing, so I do not claim DevRel produced every signup.
- Social: 69 signups on 270 docs visits (25.6%) versus 1.9 to 7.9% elsewhere. Probable cause: visits and signups measured on different pages. Flagged, not corrected.

## Activity summary
| channel | items | staff hours | cash cost (USD) |
|---|---|---|---|
| Content | 3 posts or tutorials, 1 video | 44 | 150 |
| Events | PgDay talk, DevOps meetup sponsorship | 56 | 2,400 |
| Community | Discord, 74 new members, 38 weekly active | 20 | 0 |
| Social | X and LinkedIn | 12 | 0 |
| Total | | 132 | 2,550 |

Hours are not valued: no hourly rate was supplied.

## Funnel by channel (formulas: signup rate = signups / visits; activation = activated / signups; paying = paying / activated)
| channel | visits | signups | activated | paying | signup rate | activation | paying of activated |
|---|---|---|---|---|---|---|---|
| Content | 5,080 | 186 | 35 | 4 | 186/5080 = 3.7% | 35/186 = 18.8% | 4/35 = 11.4% |
| Events | 470 | 37 | 8 | 1 | 37/470 = 7.9% | 8/37 = 21.6% | 1/8 = 12.5% |
| Community | 300 | 18 | 4 | 0 | 6.0% | 4/18 = 22.2% | 0/4 = 0.0% |
| Social | 270 | 69 | 9 | 1 | 25.6% (anomaly) | 9/69 = 13.0% | 1/9 = 11.1% |
| Organic baseline | 0 | 0 | 0 | 0 | n/a | n/a | n/a |
| Total | 6,120 | 310 | 56 | 6 | 5.1% | 18.1% | 10.7% |

## Month-over-month
No previous month data was supplied: there is no baseline, so no comparison is made.

## Cost per outcome (cash only; hours shown separately)
| channel | cash | per signup | per activated user | hours |
|---|---|---|---|---|
| Content | 150 | 150/186 = 0.81 USD | 150/35 = 4.29 USD | 44 |
| Events | 2,400 | 2,400/37 = 64.86 USD | 2,400/8 = 300 USD | 56 |
| Community | 0 | 0 | 0 | 20 |
| Social | 0 | 0 | 0 | 12 |
| All | 2,550 | 2,550/310 = 8.23 USD | 2,550/56 = 45.54 USD | 132 |

Zero cash does not mean free: 32 staff hours sit in community and social. Event per paying team: 2,400/1 = 2,400 USD (one team, small sample).

## Learnings
Worked: (1) the GitHub Actions tutorial: 61 signups, 14 activated (23.0%), 2 paying teams on 980 visits. (2) The 150 USD shadow run video: 33 signups, 8 activated (24.2%). (3) The PgDay talk: 28 signups from 350 visits and 1 paying team, with 120 in the room and 45 hallway chats (notes field).
Did not work: (1) the lock explainer had the most visits (2,100) but 1.9% signup and 4 activated, 0 paying. (2) The meetup sponsorship: 9 signups, 1 activated for 600 USD. (3) Discord: 18 signups, 0 paying teams, though 38 weekly active members is a community health signal, not business impact. Results with 1 or 2 paying teams are small samples; I say "moved with", not "caused".

## Data caveats
Sample data, not real. Attribution method is the single utm or channel label per row (only social states utm=social); the attribution method for other rows is not stated. Totals differ from the brief (visits, activated). Organic baseline is missing. Samples are tiny (6 paying teams).

## Next month priorities and decision requested
1. Fix tracking: reconcile visits and activated with the brief, and add the organic baseline.
2. Ship tutorials like the GitHub Actions one, which moved with the best activation.
3. Link the lock explainer to the quickstart with a utm, since it reaches people but converts weakly.
Resources: about 130 hours, as this month. Decision requested: approve moving the 600 USD meetup-sponsor type budget to tutorial and video production, or tell me to keep events. Not an approval of anything credited to DevRel beyond the tracked rows.
