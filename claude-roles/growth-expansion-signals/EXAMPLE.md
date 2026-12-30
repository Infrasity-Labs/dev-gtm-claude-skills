# Example run: Expansion Signals

A recorded run of `/growth-expansion-signals` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have a few paying and pilot teams plus lots of active free ones. Who should I try to upgrade or expand, and what is it worth?

## The result

# Expansion signals for Lattice (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. All account data is from `accounts-usage.csv` (fictional); prices from `product-brief.md` (40 USD per seat per month Cloud; 600 USD flat 3 month pilot).
Data limits stated up front: no seat counts, no billing, no pilot end date, no usage history, no health notes. Active users in 30 days (`users_30d`) are used as a stand-in for seats, and `invites_sent` is treated as the upper bound of pending seats; both are assumptions.

## Expansion paths
1. More seats on a paid plan (Tilework).
2. Pilot to paid monthly plan (Quill Analytics).
3. Free to Cloud seats (Northwind Freight, Harbor Health): this is conversion, shown here because they are active teams.
4. Custom plan for SSO or audit needs (Harbor Health, Northwind Freight).
5. More teams or databases: not computed, since team and database counts are single snapshots.

## Signal definitions and thresholds
| Signal | Threshold | Path |
|---|---|---|
| Active users near or above seats | users_30d >= 5 | seats |
| Pending invites | invites_sent >= 3 | seats |
| Approvals use | used_approvals_trial = yes | Cloud |
| Second database type | 2 or more types in db_types | more databases |
| Security or SSO interest | security views >= 2 or SSO views >= 1 | custom plan |
| Pricing interest | pricing views >= 3 | conversion |
| Usage growth over 3 weeks | not computable: no history | any |
| Power users outside the paying team | not computable | seats |

## Account table (computed by code, counts shown)
```
Northwind Freight  free   users=14 invites=9 seatsNow=$560/mo seatsAfterInvites=$920/mo signals=['invites>=3', 'users>=5', 'approvals', '2+ dbs', 'security/SSO', 'pricing>=3']
Brightloop         free   users= 4 invites=2 seatsNow=$160/mo seatsAfterInvites=$240/mo signals=[]
Quill Analytics    pilot  users= 9 invites=6 seatsNow=$360/mo seatsAfterInvites=$600/mo signals=['invites>=3', 'users>=5', 'approvals', 'security/SSO', 'pricing>=3']
Okra Labs          free   users= 2 invites=0 seatsNow=$80/mo seatsAfterInvites=$80/mo signals=[]
gmail.com cluster  free   users=11 invites=0 seatsNow=$440/mo seatsAfterInvites=$440/mo signals=['users>=5']
Harbor Health      free   users= 6 invites=4 seatsNow=$240/mo seatsAfterInvites=$400/mo signals=['invites>=3', 'users>=5', 'security/SSO', 'pricing>=3']
Tilework           paid   users= 5 invites=3 seatsNow=$200/mo seatsAfterInvites=$320/mo signals=['invites>=3', 'users>=5', 'approvals', '2+ dbs']
Mapleford          free   users= 1 invites=0 seatsNow=$40/mo seatsAfterInvites=$40/mo signals=[]
low case: Quill 9 seats 360  ; high case: 1520
Tilework +3 seats 120 Quill 9 360 Quill 15 600 Northwind 14 560 Harbor 6 240
```
| Account | Plan | Users (30d) | Invites | Signals fired | Class |
|---|---|---|---|---|---|
| Quill Analytics | pilot | 9 | 6 | invites, users, approvals, security/SSO, pricing (5) | Expand now (pilot to paid), but pilot end date unknown |
| Northwind Freight | free | 14 | 9 | invites, users, approvals, 2 dbs, security/SSO, pricing (6) | Expand now (conversion) |
| Tilework | paid | 5 | 3 | invites, users, approvals, 2 dbs (4) | Expand soon (seats) |
| Harbor Health | free | 6 | 4 | invites, users, security/SSO, pricing (4) | Expand soon (needs SSO custom plan) |
| Brightloop | free | 4 | 2 | none | Stable |
| Okra Labs | free | 2 | 0 | none | Stable (out of ICP, 12 employees) |
| Mapleford | free | 1 | 0 | none | At risk (single user, 2 shadow runs, 0 migrations applied) |
| gmail.com cluster | free personal | 11 | 0 | users | Not an account: personal users, excluded |

## Risk flags
- Mapleford: low engagement (1 user, 2 shadow runs). Not an expansion target; route to a rescue play: one helpful onboarding email from the account owner offering a first-run walkthrough.
- Unknown for every account: admin logins, open bugs, champion changes, pilot end date. These are not checked, so no account is cleared of risk, only not known to be at risk. Quill's pilot end date is the most urgent unknown: ask before any pricing conversation.

## Plays with price arithmetic (seat price 40 USD per month, stated in the brief)
- Quill Analytics (founder): "Your team of 9 has run 52 shadow runs and 24 migrations and tried approvals. Here is what moving from pilot to a monthly plan looks like." 9 seats x 40 = 360 USD per month (the pilot is 600 USD flat for 3 months, which is 200 USD per month). With 6 invites accepted: 15 x 40 = 600 USD per month.
- Northwind Freight (founder): value story from 88 shadow runs, 41 applied migrations, 14 users and the approvals trial. 14 x 40 = 560 USD per month; with 9 invites accepted, 23 x 40 = 920 USD per month. Offer the 3 month pilot at 600 USD flat first.
- Tilework (customer success, or the founder): "3 pending invites; 2 teams; approvals in use." If the 5 active users are the paid seats (assumption), 5 x 40 = 200 USD per month now; +3 seats = 120 USD more (8 x 40 = 320).
- Harbor Health (founder): value story from security and SSO interest. 6 x 40 = 240 USD per month for Cloud seats; SSO is on the custom plan with no stated price, so no number is computed.
- Mapleford: no price play; rescue only.

## Potential revenue (potential, not forecast)
- Low case: only Quill moves to a monthly plan at current users: 360 USD per month.
- High case: Quill 15 seats (600) + Tilework +3 seats (120) + Northwind 14 seats (560) + Harbor 6 seats (240) = 1,520 USD per month.
- Range: 360 to 1,520 USD per month, assuming that active users convert to seats one for one and all invites are accepted in the high case. These are potential amounts, not a forecast; conversion probability was not estimated because there are too few accounts and no history.

## Follow-up plan
| Account | Owner (role) | Date | Signal that closes the play |
|---|---|---|---|
| Quill Analytics | Founder | 2027-01-05 | pilot end date known and a monthly plan decision |
| Northwind Freight | Founder | 2027-01-06 | pilot started or a clear no |
| Tilework | Customer success role (founder until hired) | 2027-01-12 | seat count confirmed and added or declined |
| Harbor Health | Founder | 2027-01-07 | SSO requirement understood and custom plan quote requested |
| Mapleford | Customer success role (founder until hired) | 2027-01-08 | second user or first applied migration |
