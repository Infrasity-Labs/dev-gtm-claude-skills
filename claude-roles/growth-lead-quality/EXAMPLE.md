# Example run: Lead Quality

A recorded run of `/growth-lead-quality` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Sales says our paid signups are junk and activation is low. Review lead quality by campaign, define a qualified lead and tell us what to exclude.

## The result

# Lead quality review (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. Data: paid-campaigns.csv (campaign totals, 28 days) and accounts-usage.csv (8 accounts, 30 days), both fictional. Because there is no row-level lead export and the account file has no source field, this review works from campaign totals plus an account classification sample, and says so wherever it matters.

## Qualified lead definition (PROPOSAL, not agreed with sales)
A lead is qualified when it meets all of these, scored per account:
1. Fit, company size: 20 to 300 employees (the ICP).
2. Fit, database: runs PostgreSQL or MySQL (SQLite is beta and does not count alone).
3. Intent: 2 or more pricing page views, or any security or SSO page view (a team evaluating).
4. Activity: 10 or more shadow runs in 30 days.
Disqualifiers: personal email domain (for example gmail.com), student or competitor domains, single user with fewer than 5 shadow runs and no intent.
Tiers: Fit A = all four criteria; Fit B = size and database fit plus intent or activity; Fit C = anything else.
Fields absent from the data and therefore not usable: role or title, industry, email domain beyond the personal cluster, signup timestamp, geo, ASN.

## Classification counts (accounts-usage.csv, computed by code; 8 rows)
```
Northwind Freight  size=True db=True intent=True activity=True -> fit A
Brightloop         size=True db=True intent=False activity=True -> fit B
Quill Analytics    size=True db=True intent=True activity=True -> fit A
Okra Labs          size=False db=True intent=False activity=False -> fit C
gmail.com cluster DISQUALIFIED: personal domain (not scored)
Harbor Health      size=True db=True intent=True activity=True -> fit A
Tilework           size=True db=True intent=True activity=True -> fit A
Mapleford          size=False db=True intent=False activity=False -> fit C
{'A': 4, 'B': 1, 'C': 2, 'DQ': 1}
```
- Fit A: 4 (Northwind Freight, Quill Analytics, Harbor Health, Tilework); Fit B: 1 (Brightloop: no pricing or security intent); Fit C: 2 (Okra Labs 12 employees, Mapleford 18 employees); disqualified: 1 row (gmail.com cluster, 11 personal users).
- Fit A or B: 5 of 7 company accounts (71 percent). Sample size 7 company rows, so only an illustration. This sample is not tied to campaigns.

## Campaign quality table (campaign totals; fit A or B share cannot be computed)
Row-level leads with source and domain were not provided, so the share of fit A or B leads and the cost per fit lead cannot be computed per campaign. Stand-ins that exist in the totals: activation rate, sales-qualified rate (SQL), paid, cost per signup, cost per activated.
| Campaign | Spend USD | Signups (n) | Activated | Activation rate | SQL | SQL rate | Paid | Cost per signup | Cost per activated |
|---|---|---|---|---|---|---|---|---|---|
| Google: database migration tool | 1,800 | 64 | 9 | 14.1% | 2 | 3.1% | 1 | 28.1 | 200 |
| Google: flyway alternative | 900 | 38 | 8 | 21.1% | 2 | 5.3% | 1 | 23.7 | 112.5 |
| LinkedIn: platform leads sponsored post | 2,400 | 41 | 2 | 4.9% | 0 | 0% | 0 | 58.5 | 1,200 |
| Reddit Ads: r/devops promoted | 600 | 22 | 1 | 4.5% | 0 | 0% | 0 | 27.3 | 600 |
| Carbon Ads: backend newsletter slot | 500 | 9 | 1 | 11.1% | 0 | 0% | 0 | 55.6 | 500 |
| All | 6,200 | 174 | 21 | 12.1% | 4 | 2.3% | 2 | 35.6 | 295 |

All cells with under 10 outcomes (every activated, SQL and paid count; Carbon signups too) are low confidence. Without LinkedIn and Reddit: spend 3,200, signups 111, activated 18, activation 16.2 percent, 178 USD per activated against 295 blended. LinkedIn is the largest spend (39 percent of 6,200) with 2 of 21 activated.

## Junk patterns (pattern level only)
| Pattern | Evidence | Action |
|---|---|---|
| Personal email clusters | accounts-usage.csv: gmail.com cluster, 11 users, 14 shadow runs, 3 applied, 0 pricing or security views | Do not score or count as leads; keep them as an individual segment. At signup, flag free mail domains and show a work-email nudge with an override (open source users are welcome to use the product, they are just not sales leads) |
| High signups, almost no activation | LinkedIn 41 signups, 2 activated; Reddit 22 and 1 | Audience exclusions (job seekers, students, non-engineering functions) on LinkedIn, one subreddit rule check on Reddit, tighter message; pause LinkedIn per the pacing plan |
| Duplicate signups | events.csv: SignUp 361 versus signup_completed 310; SignUp fires twice for GitHub | Count signups from signup_completed only; fix double firing (event audit) before computing cost per lead |
| Competitor and off-ICP intent | Keyword "flyway alternative" activates best (21.1 percent) but may include competitor staff | Add competitor company exclusions where the platform allows; no action on keyword (it works) |
| Wrong-database intent | Brief: PostgreSQL and MySQL only | Negative keywords for oracle, sql server, mongodb |
| Single geo or ASN spike, bot-like timing | Not checked: no geo, ASN or timestamp fields | Request the signup export with country, ASN and timestamps; add bot protection on the signup form if a spike appears |

## Recommended exclusions and form changes
- Audience: exclude job seekers and students where the platform allows (no individual profiling); add negative keywords from the ad-copy plan.
- Form: keep work email and company size (small friction, useful for fit); remove the required free-text "How did you hear about us" (see the test design); add an email domain note with an override path for personal addresses.
- Bot protection: invisible challenge on the signup form; do not add a phone number requirement.
- Open source audience: do not drop personal-email users from the product or docs. They are not sales leads, but they are the open source adoption base and often become the champion inside a company; the argument is stated, the exclusion applies only to sales and lead counts.

## Feedback loop
- Weekly 20 minute sync with sales: list the SQL decisions and the reasons, update the qualified definition when reasons repeat.
- Offline conversion import: send the qualified event (a fit A or B account reaching 10 shadow runs, then sales-qualified) back to Google and LinkedIn instead of the signup, using click ids captured at signup. The signup stays a secondary signal.

## Next cycle targets (hypotheses)
- Share of fit A or B among ad-sourced signups: measure first; target 60 percent or more once the export carries source (the 71 percent in the unsourced sample is not a baseline).
- Cost per activated: 178 USD blended without LinkedIn and Reddit as the baseline to beat; hypothesis: reach 150 or less on Google-only after excluding off-ICP intent.
- SQL rate per signup from 2.3 percent to 3 percent or more (hypothesis; 4 SQL is too few to be sure).
