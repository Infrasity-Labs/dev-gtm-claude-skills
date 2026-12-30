# Example run: Signup-to-Paid

A recorded run of `/growth-signup-to-paid` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> How many of our signups turn into paying teams, how long does it take, and where do we lose the most revenue in the funnel?

## The result

# Signup-to-paid analysis (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. Data: `funnel-monthly.csv` and `accounts-usage.csv` (fictional). Arithmetic below was run in Python; the actual output is printed at the end.

## Definitions
- Unit: the headline is signups to paying teams (a paying team can map to many signups; users and teams are not mixed). User-level rates use the `signups` column as users; team-level numbers use `team_created`, `cloud_trials` and `paid_teams`.
- Paid: not stated by the user. Working definition from the brief: a team on the Cloud seat plan (40 USD per seat per month) or in the 3 month 600 USD flat pilot. Marked as an assumption; confirm with the founder.
- Important data finding: `paid_teams` and `mrr_usd` move together every month (MRR per paid team is 360, 360, 390, 384, 380 USD), so `paid_teams` is a running total of paying teams, not new teams that month. New paid teams per month are therefore the monthly difference (Aug 1, Sep 0, Oct 1, Nov 1). July's new teams cannot be computed (no June row).
- The rows are monthly event counts, not a tracked cohort. For example, Nov `activated_7d` (42) is activation measured on the month's signups in this sample, but paid teams in Nov may have signed up in earlier months. Cohort-level paid rates are therefore not exact.

## Cohort table with arithmetic (signups in the month = 100 percent)
| Month | Signups | Installed | First run | Activated 7d | Teams created | Cloud trials | Paid teams (running) | New paid | MRR USD |
|---|---|---|---|---|---|---|---|---|---|
| 2026-07 | 214 | 121 (56.5%) | 58 (27.1%) | 29 (13.6%) | 9 (4.2%) | 5 (2.3%) | 3 | n/a | 1,080 |
| 2026-08 | 238 | 133 (55.9%) | 66 (27.7%) | 33 (13.9%) | 11 (4.6%) | 7 (2.9%) | 4 | 1 | 1,440 |
| 2026-09 | 266 | 150 (56.4%) | 74 (27.8%) | 36 (13.5%) | 12 (4.5%) | 6 (2.3%) | 4 | 0 | 1,560 |
| 2026-10 | 291 | 160 (55.0%) | 79 (27.1%) | 39 (13.4%) | 14 (4.8%) | 8 (2.7%) | 5 | 1 | 1,920 |
| 2026-11 | 310 | 171 (55.2%) | 83 (26.8%) | 42 (13.5%) | 15 (4.8%) | 9 (2.9%) | 6 | 1 | 2,280 |

Arithmetic example (Nov): installed 171 / 310 = 55.2 percent; first run 83 / 310 = 26.8 percent; activated 42 / 310 = 13.5 percent; teams 15 / 310 = 4.8 percent; trials 9 / 310 = 2.9 percent. Step rates: activated to team 15 / 42 = 35.7 percent; team to trial 9 / 15 = 60 percent; trial to a new paid team 1 / 9 = 11 percent (low confidence: 9 trials, 1 outcome).
Maturity flag: all five cohorts are treated as immature for payment because the lag from signup to payment is unknown and the pilot runs 3 months; Sep, Oct and Nov are definitely immature. Rates above for paid are therefore lower bounds.

## Time to pay
Data gap: the file has no signup date or payment date per team, so median and the share paying after 30, 60 and 90 days cannot be computed. Not estimated. To get it: export per paid team the signup date and first payment date from billing (a query in the recipe below).

## Paid versus unpaid behaviour (accounts-usage.csv, company accounts only, n = 7: 2 paid or pilot, 5 free; small sample)
- Users in 30 days: paid or pilot average 7.0 (Quill 9, Tilework 5); free 5.4 (counts 14, 4, 2, 6, 1).
- Shadow runs: 46.0 versus 29.6. Migrations applied: 21.5 versus 12.4. Invites sent: 4.5 versus 3.0.
- Approvals trial: 2 of 2 paid or pilot accounts versus 1 of 5 free accounts.
Pattern: paying accounts used the approvals trial and applied more migrations, but with 2 paying accounts this is anecdotal, not a result. Northwind Freight (free) looks like the paid group on every measure.

## Revenue view
- Running paid teams: 6 at 2026-11; MRR 2,280 USD; average revenue per paid team 2,280 / 6 = 380 USD per month, which is about 9.5 seats at 40 USD (plausibility check only).
- New MRR in Nov: 2,280 - 1,920 = 360 USD; new MRR per 100 signups in Nov = 360 / 310 x 100 = 116 USD (Aug 151, Sep 45, Oct 124).
- Reconciliation: no billing export was provided, so reconciliation to billing was not possible. The check available is that MRR / paid teams is stable at 360 to 390 USD, consistent with a 40 USD seat price and a similar seat count per team. Any mismatch with billing is unknown.

## Biggest gap and hypotheses
Largest absolute loss between activation and paid in Nov: activated 42 to teams created 15 loses 27 users (64 percent); team to trial loses 6; trial to a new paid team loses 8. Hypotheses:
1. Activated users work alone and never create a team because team features are not shown at the first run. Data needed: team_created by days since first run; whether the invite prompt was seen.
2. Teams are created but trials need an approval or purchase step outside the product. Data needed: funnel from team_created to checkout_started (events show 11 checkout_started and 6 payment_succeeded in the event export).
3. Trials end before the team sees the paid value (approvals, audit log). Data needed: trial length and approvals use by trial.

## Headline sentence
"Of the 1,319 signups from July to November 2026 (sample data), 6 paying teams exist at 30 November, 0.45 percent of signups (6 / 1,319), but this ratio mixes teams with users and ignores payment lag; for the Aug to Nov months 3 new paying teams arrived against 1,105 signups, 0.27 percent."

## Data gaps
Per-team signup and payment dates; paid definition confirmation; billing export; whether `paid_teams` is a running total (inferred, not stated); real cohort tracking.

## Code and output
```python
import csv
rows=list(csv.DictReader(l for l in open('funnel-monthly.csv') if not l.startswith('#')))
for k in rows[0]:
    if k!='month':
        for r in rows: r[k]=int(r[k])
prev=None
print("month signups install firstrun act7d team trial paid(cum) mrr | inst% run% act% team% trial% | newPaid newMRR ARPA newMRR/100signups")
for r in rows:
    s=r['signups']
    newp=r['paid_teams']-(prev['paid_teams'] if prev else 0)
    newm=r['mrr_usd']-(prev['mrr_usd'] if prev else 0)
    print(r['month'],s,r['installed_cli'],r['first_successful_run'],r['activated_7d'],r['team_created'],r['cloud_trials'],r['paid_teams'],r['mrr_usd'],
      f"| {r['installed_cli']/s:.1%} {r['first_successful_run']/s:.1%} {r['activated_7d']/s:.1%} {r['team_created']/s:.1%} {r['cloud_trials']/s:.1%} | {newp if prev else 'n/a'} {newm if prev else 'n/a'} ARPA={r['mrr_usd']/r['paid_teams']:.0f} {newm/s*100 if prev else float('nan'):.0f}")
    prev=r
tot=sum(r['signups'] for r in rows)
print("total signups",tot,"paid at end",rows[-1]['paid_teams'],f"{rows[-1]['paid_teams']/tot:.2%}", "new paid Aug-Nov", rows[-1]['paid_teams']-rows[0]['paid_teams'], "signups Aug-Nov", tot-rows[0]['signups'], f"{(rows[-1]['paid_teams']-rows[0]['paid_teams'])/(tot-rows[0]['signups']):.2%}")
print("stage gaps Nov: act->team",42-15,"team->trial",15-9,"trial->new paid", 9-1, "signups->activated", 310-42)
# growth
import math
for key in ('signups','activated_7d','paid_teams','mrr_usd','docs_visits'):
    a,b=rows[0][key],rows[-1][key]
    print(key,f"CMGR={(b/a)**(1/4)-1:.2%}", "MoM:",[f"{rows[i][key]/rows[i-1][key]-1:.1%}" for i in range(1,5)])
# paid vs unpaid behaviour
a=list(csv.DictReader(l for l in open('accounts-usage.csv') if not l.startswith('#')))
co=[r for r in a if r['domain_type']=='company']
paid=[r for r in co if r['plan'] in('paid','pilot')]; free=[r for r in co if r['plan']=='free']
def avg(g,k): return sum(int(r[k]) for r in g)/len(g)
for k in('users_30d','shadow_runs','migrations_applied','invites_sent'):
    print(k,"paid/pilot avg",avg(paid,k),"free avg",round(avg(free,k),1))
print("approvals yes paid",sum(r['used_approvals_trial']=='yes' for r in paid),"/",len(paid),"free",sum(r['used_approvals_trial']=='yes' for r in free),"/",len(free))
print("ARPA/40 =",380/40)
```
Actual output:
```
month signups install firstrun act7d team trial paid(cum) mrr | inst% run% act% team% trial% | newPaid newMRR ARPA newMRR/100signups
2026-07 214 121 58 29 9 5 3 1080 | 56.5% 27.1% 13.6% 4.2% 2.3% | n/a n/a ARPA=360 nan
2026-08 238 133 66 33 11 7 4 1440 | 55.9% 27.7% 13.9% 4.6% 2.9% | 1 360 ARPA=360 151
2026-09 266 150 74 36 12 6 4 1560 | 56.4% 27.8% 13.5% 4.5% 2.3% | 0 120 ARPA=390 45
2026-10 291 160 79 39 14 8 5 1920 | 55.0% 27.1% 13.4% 4.8% 2.7% | 1 360 ARPA=384 124
2026-11 310 171 83 42 15 9 6 2280 | 55.2% 26.8% 13.5% 4.8% 2.9% | 1 360 ARPA=380 116
total signups 1319 paid at end 6 0.45% new paid Aug-Nov 3 signups Aug-Nov 1105 0.27%
stage gaps Nov: act->team 27 team->trial 6 trial->new paid 8 signups->activated 268
signups CMGR=9.71% MoM: ['11.2%', '11.8%', '9.4%', '6.5%']
activated_7d CMGR=9.70% MoM: ['13.8%', '9.1%', '8.3%', '7.7%']
paid_teams CMGR=18.92% MoM: ['33.3%', '0.0%', '25.0%', '20.0%']
mrr_usd CMGR=20.54% MoM: ['33.3%', '8.3%', '23.1%', '18.8%']
docs_visits CMGR=7.46% MoM: ['10.3%', '9.3%', '6.4%', '4.0%']
users_30d paid/pilot avg 7.0 free avg 5.4
shadow_runs paid/pilot avg 46.0 free avg 29.6
migrations_applied paid/pilot avg 21.5 free avg 12.4
invites_sent paid/pilot avg 4.5 free avg 3.0
approvals yes paid 2 / 2 free 1 / 5
ARPA/40 = 9.5
```
