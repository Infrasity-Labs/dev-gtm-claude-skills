# Example run: PQL Scoring

A recorded run of `/growth-pql-scoring` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are founder-led and have lots of free users. Which free accounts should I call? Build a PQL scoring model from our usage export and rank the accounts.

## The result

# PQL scoring model for Lattice (based on FICTIONAL sample data), date 2026-12-29

No outside sources were used. All accounts are invented sample accounts from `accounts-usage.csv`.

## Account aggregation rules
1. Group users by company domain into one account row (the sample is already aggregated).
2. Free mail domains (gmail.com and similar) are never scored as companies. The "gmail.com cluster" row (11 users, 14 shadow runs, domain_type personal) goes to a separate individual segment: nurture through product and docs, no sales alert.
3. Company rows are scored. `employees` is used for fit; role and industry are not in the data (absent), so they are not scored.
4. The data has no last-activity date, so the recency family from the usual model is absent. It is listed as a gap, not scored.

## Signal table (11 signals, additive, family caps)
| Family (cap) | Signal | Points | Reason |
|---|---|---|---|
| Fit (15) | 20 to 300 employees | +15 | The ICP in the brief: 20 to 300 engineers. Employees are a proxy for engineers. |
| Usage depth (30) | 30 or more shadow runs in 30 days | +15 | Repeated shadow runs show real use of the core feature. |
| Usage depth | 10 or more migrations applied | +10 | Applying (not just planning) means production trust. |
| Usage depth | 2 or more database types | +5 | Wider footprint, more to standardise. |
| Team (25) | 5 or more active users | +10 | Team-wide use is when a lead cares. |
| Team | 3 or more invites sent | +10 | The user is spreading the tool. |
| Team | Used the approvals trial | +10 | Approvals are a paid Cloud feature. |
| Intent (20) | 3 or more pricing page views | +10 | Commercial interest. |
| Intent | 2 or more security page views, or any SSO page view | +10 | Procurement and security questions come before purchase. |
| Negative | Single user in 30 days | -10 | No team behaviour. |
| Negative | Fewer than 5 shadow runs | -10 | Barely used. |

Not computable with this export: inactive for 30 days (no date), student domain (no email domains beyond the personal cluster). These are defined but unscored.

## Tier thresholds
- Hot: 60 or more. Warm: 35 to 59. Cold: under 35.
- Capacity: one founder can hold about 5 to 15 hot accounts a week. With only 7 company accounts here the hot list is the top 4 (2 of them already pilot or paid), which is within capacity. On a real export of thousands of accounts, raise the hot threshold until the weekly hot list is at most 15.

## Back-test (anecdotal)
Scores produced by the code below (actual output):
```
Northwind Freight  plan=free   score= 90 (uncapped 95) hot   | fit: 20-300 employees +15; 30+ shadow runs +15; 10+ applied migrations +10; 2+ db types +5; 5+ users +10; 3+ invites +10; approvals trial +10; 3+ pricing views +10; security/SSO views +10
Brightloop         plan=free   score= 15 (uncapped 15) cold  | fit: 20-300 employees +15
Quill Analytics    plan=pilot  score= 85 (uncapped 90) hot   | fit: 20-300 employees +15; 30+ shadow runs +15; 10+ applied migrations +10; 5+ users +10; 3+ invites +10; approvals trial +10; 3+ pricing views +10; security/SSO views +10
Okra Labs          plan=free   score=  0 (uncapped 0) cold  | 
gmail.com cluster INDIVIDUAL SEGMENT, not scored
Harbor Health      plan=free   score= 80 (uncapped 80) hot   | fit: 20-300 employees +15; 30+ shadow runs +15; 10+ applied migrations +10; 5+ users +10; 3+ invites +10; 3+ pricing views +10; security/SSO views +10
Tilework           plan=paid   score= 70 (uncapped 75) hot   | fit: 20-300 employees +15; 30+ shadow runs +15; 10+ applied migrations +10; 2+ db types +5; 5+ users +10; 3+ invites +10; approvals trial +10
Mapleford          plan=free   score=-20 (uncapped -20) cold  | single user -10; under 5 shadow runs -10
```
- Converted accounts in the file: 2 (Quill Analytics pilot, score 85; Tilework paid, score 70). Both fall in the hot tier. Warm tier: 0 accounts.
- Non-converted accounts: Northwind Freight (90) and Harbor Health (80) are hot; Brightloop (15), Okra Labs (0) and Mapleford (-20) are cold.
- Hot-tier precision: 2 of 4 hot accounts converted (50 percent). Recall of converters: 2 of 2 in hot.
- This is anecdotal: 2 conversions are far below the roughly 10 needed to claim predictive power. Also note leakage: Quill and Tilework already pay or pilot, so signals such as approvals trial and pricing views may be a result of paying, not a cause. The 6 paying teams in the funnel file are not in this export, so the model could not be checked against them.

## Ranked accounts with reasons (sample accounts, fictional)
1. Northwind Freight, 90, hot, free plan: fit, 88 shadow runs, 41 applied, 2 db types, 14 users, 9 invites, approvals trial, 6 pricing and 4 security and 3 SSO views. Call first.
2. Quill Analytics, 85, hot, already a pilot: not a new lead; use for expansion, not sales.
3. Harbor Health, 80, hot, free plan: 33 shadow runs, 12 applied, 6 users, 4 invites, 5 pricing, 9 security and 5 SSO views (no approvals trial). Call second; the security and SSO focus suggests a compliance question.
4. Tilework, 70, hot, already paid: not a lead.
5. Brightloop, 15, cold: fit only; 4 users but 19 shadow runs, 2 invites.
6. Okra Labs, 0, cold: 12 employees, out of ICP.
7. Mapleford, -20, cold: single user, 2 shadow runs.
Individual segment: gmail.com cluster, not scored.
The sales list for the founder this week is therefore Northwind Freight and Harbor Health.

## Review and feedback loop
- Recalibrate monthly: re-run the back-test with new conversions; if fewer than 10 conversions, keep it anecdotal.
- Sales marks every handed account with a reason: bad fit (too small), no budget, competitor in use, wrong contact, already a customer, no response. Review reasons monthly and adjust weights or add a negative signal.
- Re-check hot-tier precision after each batch of at least 10 hot accounts.

## Privacy note
Only product usage and page views of accounts that agreed to the privacy policy are used; no purchased contact data and no individual-level profiling. Scores are at account level. Confirm with the privacy policy that usage-based sales contact is covered; this was not checked in the sample.

## Code
```python
import csv, io
rows=list(csv.DictReader(l for l in open('accounts-usage.csv') if not l.startswith('#')))
CAP={'fit':15,'depth':30,'team':25,'intent':20}
def score(r):
    n=lambda k:int(r[k]); fired=[]; fam={'fit':0,'depth':0,'team':0,'intent':0}; neg=0
    if 20<=n('employees')<=300: fam['fit']+=15; fired.append('fit: 20-300 employees +15')
    if n('shadow_runs')>=30: fam['depth']+=15; fired.append('30+ shadow runs +15')
    if n('migrations_applied')>=10: fam['depth']+=10; fired.append('10+ applied migrations +10')
    if len(r['db_types'].split(';'))>=2: fam['depth']+=5; fired.append('2+ db types +5')
    if n('users_30d')>=5: fam['team']+=10; fired.append('5+ users +10')
    if n('invites_sent')>=3: fam['team']+=10; fired.append('3+ invites +10')
    if r['used_approvals_trial']=='yes': fam['team']+=10; fired.append('approvals trial +10')
    if n('pricing_page_views')>=3: fam['intent']+=10; fired.append('3+ pricing views +10')
    if n('security_page_views')>=2 or n('sso_page_views')>=1: fam['intent']+=10; fired.append('security/SSO views +10')
    if n('users_30d')==1: neg-=10; fired.append('single user -10')
    if n('shadow_runs')<5: neg-=10; fired.append('under 5 shadow runs -10')
    raw=sum(fam.values()); capped=sum(min(v,CAP[k]) for k,v in fam.items())
    return capped+neg, raw+neg, fired
for r in rows:
    if r['domain_type']!='company':
        print(r['account'],'INDIVIDUAL SEGMENT, not scored'); continue
    s,raw,f=score(r); tier='hot' if s>=60 else 'warm' if s>=35 else 'cold'
    print(f"{r['account']:18s} plan={r['plan']:6s} score={s:3d} (uncapped {raw}) {tier:5s} | "+'; '.join(f))
```
