# Example run: Monthly Update

A recorded run of `/chief-monthly-update` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the January investor update. Sam at Harbor asked for January metrics before Tuesday (inbox item 3). Draft my update for Harbor.

## The result

# Investor update, January 2027 (draft, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or product account was opened. All data is FICTIONAL sample data for Lattice and its fictional people.

**Subject:** Jan update: runway 3.3 months, revenue 15,100 USD (+11.85%), 42 activated teams

## Summary
January revenue grew 11.85% to 15,100 USD and the quickstart cut first-run time from 25 to 17 minutes, but cash fell to 235,100 USD, which is 3.28 months of runway at January's net burn of 71,600 USD. The most important number is runway: we need a financing and hiring decision now. The biggest risk is that the Lattice 1.0 launch (six weeks out) and the staff engineer hire both depend on cash we are close to running out of.

## Metrics
| Metric | Jan | Dec | Change |
|---|---|---|---|
| Closing cash | 235,100 | 302,800 | -67,700 (-22.36%) |
| Revenue | 15,100 | 13,500 | +1,600 (+11.85%) |
| Net burn | 71,600 | 73,100 | -1,500 (-2.05%) |
| Runway (cash / net burn) | 3.28 months | 4.14 months | -0.86 months |
| Activated teams (monthly sample) | 42 | not tracked | n/a |
| Signups | 310 | not tracked | n/a |
| Paying teams | 6 (brief) or 8 (OKR sheet) | not tracked | conflict, see verification list |
| Quickstart time to first run | 17 minutes (OKR, updated 2027-01-29) | 25 (OKR start) | -8 minutes (-32.00%) |

Last month's update was not provided, so month-over-month comparisons use cash.csv only. Activation rate for the sample month: 42 / 310 = 13.55%.

## Wins
1. Quickstart rewrite done: 25 to 17 minutes against a target of 10 (Raj; standup notes Tue).
2. Northwind (design partner) has said it wants to start the 600 USD shadow run pilot next week (inbox item 1); order form not yet signed.
3. Shadow run diff view moved to review after the test database credentials arrived (Dana; standup notes Wed).
4. Revenue up 54.08% since October (9,800 to 15,100).

## Misses
1. Activated teams: 55 against a Q1 target of 100, confidence low (OKR sheet, updated 2027-01-25). Cause: not yet diagnosed; the quickstart rewrite is the change we are making and we will re-measure in February.
2. Staff engineer hire: 0 of 1, confidence low. Cause: the process is slow and one candidate has waited two weeks for an update (inbox item 12). Change: we are making a decision on the hire in the context of the runway above.
3. Dana was blocked two days waiting for test database credentials (Mon to Wed). Change (proposed, confirm): request credentials for new test environments at planning, not at start.

## Decisions we are making
- Whether to pause or sequence the staff engineer hire given runway.
- Whether to cut SQLite beta from 1.0 (Dana asked for a decision on 2027-02-01).

## Asks (proposed, labelled; adjust before sending)
1. Advice on bridge or seed-extension options and timing, given 3.28 months of runway.
2. Intros to platform leads at fintech companies in your portfolio.
3. Candidates for staff engineer.

## Next month
Goals for February: (1) pilot with Northwind starts; (2) Brightline proposal sent by 2027-02-04 (a prospect in a payments business, unsigned); (3) shadow run through review. Next update: 2027-03-05.

## Numbers to verify before sending
- Paying teams: brief says 6, OKR sheet says 8, clients.csv shows 4 accounts with MRR.
- Activated teams: brief sample 42 vs OKR sheet 55.
- Cash: reported closing balances are 100, 6,000 and 3,900 USD above what the ledger lines compute for Nov, Dec and Jan; confirm with the accountant (the runway figure uses the reported 235,100).
- Whether the prospect may be named (NDA status unknown; it is not named here).
- Whether you are comfortable stating the runway number to the board.
