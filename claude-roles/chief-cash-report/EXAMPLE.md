# Example run: Cash Report

A recorded run of `/chief-cash-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> How much cash do we have and what is our burn? Give me the weekly cash report. Today is 2027-02-01.

## The result

# Cash report, 2027-02-01 (Lattice, based on sample data)

Scope note: this report works only on the files the user provided (the-claude-chief-of-staff). No bank, ledger, inbox, calendar or CRM account was opened. All data is FICTIONAL sample data for Lattice.

## 1. Data checks (done before any analysis)
| Month | Opening = previous closing? | Computed closing (opening + revenue - outflow) | Reported closing | Gap |
|---|---|---|---|---|
| 2026-10 | first month | 512,000 + 9,800 - 81,200 = 440,600 | 440,600 | 0 |
| 2026-11 | yes (440,600) | 440,600 + 11,200 - 82,000 = 369,800 | 369,900 | +100 |
| 2026-12 | yes (369,900) | 369,900 + 13,500 - 86,600 = 296,800 | 302,800 | +6,000 |
| 2027-01 | yes (302,800) | 302,800 + 15,100 - 86,700 = 231,200 | 235,100 | +3,900 |

Months are consecutive. Result: three of four months do not reconcile; reported closing cash is higher than the ledger lines explain by 100 + 6,000 + 3,900 = 10,000 USD in total. The source of the extra cash is not in the file (could be an uncategorised receipt, a refund or a data entry error). Flag for the accountant. Runway below uses the reported closing cash (235,100); the computed figure (231,200) is shown for comparison.

## 2. Summary
| Item | Value |
|---|---|
| Closing cash 2027-01 (reported) | 235,100 USD |
| Gross burn, Jan (total outflow) | 86,700 USD |
| Net burn, Jan (outflow - revenue) | 71,600 USD |
| Net burn, 3-month average (Nov, Dec, Jan) | 71,833.33 USD |
| Runway, formula closing cash / net burn | 3.27 to 3.28 months |

Arithmetic for Jan: outflow = 64,000 + 7,300 + 4,600 + 5,200 + 5,600 = 86,700. Net burn = 86,700 - 15,100 = 71,600. Runway (latest burn) = 235,100 / 71,600 = 3.28 months. Runway (3-month avg) = 235,100 / 71,833.33 = 3.27 months. The range uses both burns; if the computed closing 231,200 is right, the range is 3.22 to 3.23 months (231,200 / 71,833.33 = 3.22; 231,200 / 71,600 = 3.23). Zero cash lands around early to mid May 2027 at this burn.

## 3. Monthly table (USD)
| Month | Revenue | Gross burn (outflow) | Net burn | Revenue growth MoM |
|---|---|---|---|---|
| 2026-10 | 9,800 | 81,200 | 71,400 | n/a |
| 2026-11 | 11,200 | 82,000 | 70,800 | +14.29% (1,400 / 9,800) |
| 2026-12 | 13,500 | 86,600 | 73,100 | +20.54% (2,300 / 11,200) |
| 2027-01 | 15,100 | 86,700 | 71,600 | +11.85% (1,600 / 13,500) |

3-month average net burn = (70,800 + 73,100 + 71,600) / 3 = 71,833.33. Revenue is up 54.08% since October (5,300 / 9,800) but outflow is up 6.77% (5,500 / 81,200), so net burn has barely moved: revenue growth is being absorbed by cost growth.

## 4. Cost mix, Jan 2027 (share of 86,700 outflow)
| Line | USD | Share |
|---|---|---|
| Payroll | 64,000 | 73.82% |
| Cloud | 7,300 | 8.42% |
| Other | 5,600 | 6.46% |
| Marketing | 5,200 | 6.00% |
| Tools | 4,600 | 5.31% |

Shares sum to 100.01% because each is rounded to two decimals.

## 5. Upcoming one-offs
None were provided by the user, so none are included. Items seen in the files and not added to the base case: open invoices of 7,200 USD (invoices.csv: 4,800 overdue, 2,400 not yet due); an unclosed pilot (Northwind, 600 USD, pipeline.csv stage Verbal yes) is excluded as not closed.
Cash at the end of the next three months at the 3-month average burn (71,833.33), no one-offs: Feb 163,266.67; Mar 91,433.33; Apr 19,600.00. At the latest burn (71,600): Feb 163,500; Mar 91,900; Apr 20,300. Illustration only: if the 4,800 overdue invoices were all paid in Feb, each end-of-month figure rises by 4,800 (Apr 24,400.00 at the average burn). Whether paid invoices are already counted in "revenue" depends on the accounting basis (see assumptions), so confirm with the accountant before relying on it.

## 6. Watch list
1. Runway: 3.27 to 3.28 months of cash; at 71,600 to 71,833 USD burn, cash is under 20,000 by end of April.
2. Unreconciled cash: 10,000 USD (6,000 in Dec, 3,900 in Jan) of closing cash that the ledger lines do not explain.
3. Payroll is 73.82% of outflow (64,000 of 86,700) and the 3.23% rise since October (62,000 to 64,000) is smaller than revenue growth, so hiring is the line that decides runway.

## 7. Decision suggestion (a suggestion, not advice)
The numbers suggest deciding this week whether the staff engineer hire (OKR "Hire staff engineer") waits until cash runway is extended, and starting financing conversations now, because the runway is shorter than a typical fundraising timeline. Tax or accounting treatment of the 10,000 USD gap is for the accountant.

## 8. Assumptions
- Accounting basis not provided: treated as cash basis.
- Reported closing cash used for runway; computed figures shown beside it.
- No upcoming one-offs provided.
- All figures come from cash.csv and invoices.csv, which are fictional sample files.
