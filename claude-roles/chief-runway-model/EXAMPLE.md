# Example run: Runway Model

A recorded run of `/chief-runway-model` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Model our runway. What if we hire two engineers starting March? When do we need to raise? Today is 2027-02-01.

## The result

# Runway model, 2027-02-01 (Lattice, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No bank, ledger, inbox, calendar or CRM account was opened. All data is FICTIONAL sample data for Lattice.

## 1. Starting point
Closing cash Jan 2027 (reported): 235,100 USD. Last 3 months (Nov, Dec, Jan): average revenue = (11,200 + 13,500 + 15,100) / 3 = 13,266.67; average costs = (82,000 + 86,600 + 86,700) / 3 = 85,100.00; net burn = 85,100.00 - 13,266.67 = 71,833.33. Plain runway = 235,100 / 71,833.33 = 3.27 months. (cash.csv has unreconciled gaps in its closing balances; see the cash report. Reported closing cash is used.)

## 2. Assumptions table
| Assumption | Base | Downside | Upside | Source |
|---|---|---|---|---|
| Start cash | 235,100 | 235,100 | 235,100 | cash.csv Jan closing |
| Starting revenue (Jan) | 15,100 | 15,100 | 15,100 | cash.csv |
| Revenue change per month | +1,766.67 (avg Oct to Jan: (15,100 - 9,800) / 3), a trend not a forecast | 0 (flat) | +3,533.33 (2x trend, a stated assumption) | derived / assumed |
| Starting monthly costs (Jan) | 86,700 | 86,700 | 86,700 | cash.csv |
| Cost change per month | +1,833.33 (avg Oct to Jan: (86,700 - 81,200) / 3) | +2.0% per month (assumed) | +1,833.33 | derived / assumed |
| Unsigned deals (Brightline 17,280, Northwind pilot 600, others in pipeline.csv) | excluded | excluded | excluded | rule: not counted until signed |
| Hires (planned change) | +26,000 per month from Mar 2027 | same | same | user input: 2 x 13,000 |
| Fundraising lead time | 6 months | 6 months | 6 months | skill default, not provided |

## 3. Scenario projections (18 months; csv copy saved beside the sample record)
Zero-cash month: Base 3.28 months after end of Jan 2027 (during 2027-05); Downside 3.12 months after end of Jan 2027 (during 2027-05); Upside 3.47 months after end of Jan 2027 (during 2027-05). All three scenarios run out of cash in May 2027 (month 4), because the monthly net burn is about 65,000 to 79,000 against 235,100 in the bank.

### Base
| Month | Revenue | Costs | Net burn | Closing cash |
|---|---|---|---|---|
| 2027-02 | 16,867 | 88,533 | 71,667 | 163,433 |
| 2027-03 | 18,633 | 90,367 | 71,733 | 91,700 |
| 2027-04 | 20,400 | 92,200 | 71,800 | 19,900 |
| 2027-05 | 22,167 | 94,033 | 71,867 | -51,967 (below zero: cash ran out) |
| 2027-06 | 23,933 | 95,867 | 71,933 | -123,900 (below zero: cash ran out) |
| 2027-07 | 25,700 | 97,700 | 72,000 | -195,900 (below zero: cash ran out) |
| 2027-08 | 27,467 | 99,533 | 72,067 | -267,967 (below zero: cash ran out) |
| 2027-09 | 29,233 | 101,367 | 72,133 | -340,100 (below zero: cash ran out) |
| 2027-10 | 31,000 | 103,200 | 72,200 | -412,300 (below zero: cash ran out) |
| 2027-11 | 32,767 | 105,033 | 72,267 | -484,567 (below zero: cash ran out) |
| 2027-12 | 34,533 | 106,867 | 72,333 | -556,900 (below zero: cash ran out) |
| 2028-01 | 36,300 | 108,700 | 72,400 | -629,300 (below zero: cash ran out) |
| 2028-02 | 38,067 | 110,533 | 72,467 | -701,767 (below zero: cash ran out) |
| 2028-03 | 39,833 | 112,367 | 72,533 | -774,300 (below zero: cash ran out) |
| 2028-04 | 41,600 | 114,200 | 72,600 | -846,900 (below zero: cash ran out) |
| 2028-05 | 43,367 | 116,033 | 72,667 | -919,567 (below zero: cash ran out) |
| 2028-06 | 45,133 | 117,867 | 72,733 | -992,300 (below zero: cash ran out) |
| 2028-07 | 46,900 | 119,700 | 72,800 | -1,065,100 (below zero: cash ran out) |

### Downside
| Month | Revenue | Costs | Net burn | Closing cash |
|---|---|---|---|---|
| 2027-02 | 15,100 | 88,434 | 73,334 | 161,766 |
| 2027-03 | 15,100 | 90,203 | 75,103 | 86,663 |
| 2027-04 | 15,100 | 92,007 | 76,907 | 9,757 |
| 2027-05 | 15,100 | 93,847 | 78,747 | -68,990 (below zero: cash ran out) |
| 2027-06 | 15,100 | 95,724 | 80,624 | -149,614 (below zero: cash ran out) |
| 2027-07 | 15,100 | 97,638 | 82,538 | -232,152 (below zero: cash ran out) |
| 2027-08 | 15,100 | 99,591 | 84,491 | -316,643 (below zero: cash ran out) |
| 2027-09 | 15,100 | 101,583 | 86,483 | -403,126 (below zero: cash ran out) |
| 2027-10 | 15,100 | 103,615 | 88,515 | -491,641 (below zero: cash ran out) |
| 2027-11 | 15,100 | 105,687 | 90,587 | -582,228 (below zero: cash ran out) |
| 2027-12 | 15,100 | 107,801 | 92,701 | -674,928 (below zero: cash ran out) |
| 2028-01 | 15,100 | 109,957 | 94,857 | -769,785 (below zero: cash ran out) |
| 2028-02 | 15,100 | 112,156 | 97,056 | -866,840 (below zero: cash ran out) |
| 2028-03 | 15,100 | 114,399 | 99,299 | -966,139 (below zero: cash ran out) |
| 2028-04 | 15,100 | 116,687 | 101,587 | -1,067,726 (below zero: cash ran out) |
| 2028-05 | 15,100 | 119,021 | 103,921 | -1,171,647 (below zero: cash ran out) |
| 2028-06 | 15,100 | 121,401 | 106,301 | -1,277,947 (below zero: cash ran out) |
| 2028-07 | 15,100 | 123,829 | 108,729 | -1,386,676 (below zero: cash ran out) |

### Upside
| Month | Revenue | Costs | Net burn | Closing cash |
|---|---|---|---|---|
| 2027-02 | 18,633 | 88,533 | 69,900 | 165,200 |
| 2027-03 | 22,167 | 90,367 | 68,200 | 97,000 |
| 2027-04 | 25,700 | 92,200 | 66,500 | 30,500 |
| 2027-05 | 29,233 | 94,033 | 64,800 | -34,300 (below zero: cash ran out) |
| 2027-06 | 32,767 | 95,867 | 63,100 | -97,400 (below zero: cash ran out) |
| 2027-07 | 36,300 | 97,700 | 61,400 | -158,800 (below zero: cash ran out) |
| 2027-08 | 39,833 | 99,533 | 59,700 | -218,500 (below zero: cash ran out) |
| 2027-09 | 43,367 | 101,367 | 58,000 | -276,500 (below zero: cash ran out) |
| 2027-10 | 46,900 | 103,200 | 56,300 | -332,800 (below zero: cash ran out) |
| 2027-11 | 50,433 | 105,033 | 54,600 | -387,400 (below zero: cash ran out) |
| 2027-12 | 53,967 | 106,867 | 52,900 | -440,300 (below zero: cash ran out) |
| 2028-01 | 57,500 | 108,700 | 51,200 | -491,500 (below zero: cash ran out) |
| 2028-02 | 61,033 | 110,533 | 49,500 | -541,000 (below zero: cash ran out) |
| 2028-03 | 64,567 | 112,367 | 47,800 | -588,800 (below zero: cash ran out) |
| 2028-04 | 68,100 | 114,200 | 46,100 | -634,900 (below zero: cash ran out) |
| 2028-05 | 71,633 | 116,033 | 44,400 | -679,300 (below zero: cash ran out) |
| 2028-06 | 75,167 | 117,867 | 42,700 | -722,000 (below zero: cash ran out) |
| 2028-07 | 78,700 | 119,700 | 41,000 | -763,000 (below zero: cash ran out) |

Months below zero are shown only to mark the zero point; they are not a plan.

## 4. Effect of each planned change (isolated, runway in months from end of Jan 2027)
| Change | Base runway | Effect |
|---|---|---|
| None | 3.28 | n/a |
| Hire two engineers from March (+26,000/month) | 2.67 | falls by 0.61 months |

Under Downside the hires move runway from 3.12 to 2.59; under Upside from 3.47 to 2.77.

## 5. Latest safe date to start fundraising
Formula: zero-cash month minus lead time (6 months) minus buffer (3 months). Base zero-cash month is May 2027, so the latest safe start is May 2027 - 6 - 3 = August 2026. That date has passed: fundraising should be treated as already late. Practical reading: outreach would complete around Aug 2027 at a 6 month lead time, which is 3 months after cash runs out in the base case. The model therefore says the options are bridge financing, immediate cost cuts, or both. (Lead time 6 months is the skill default and was not verified.)

## 6. Levers ranked by months gained (Base, with arithmetic)
| Lever | Arithmetic | Runway after | Months gained |
|---|---|---|---|
| Halve marketing (5,200 to 2,600) | saves 2,600 per month | 3.40 | +0.12 |
| Cut tools by 20% (4,600 x 20% = 920) | saves 920 per month | 3.32 | +0.04 |
| Collect overdue invoices (INV-101, 103, 105 = 4,800), one-off in Feb | adds 4,800 once | 3.34 | +0.07 |
| Delay both hires | avoids 26,000 per month (vs hire case 2.67) | 3.28 | +0.61 vs hiring |

No price-change lever is estimated: no data on price elasticity was provided.

## 7. Decision memo
The base case gives about 3.3 months of cash and the two hires would cut that to about 2.7; no cost lever on its own gets close to a 9 month fundraising window, so a financing decision or a much deeper cost change is needed now. The model does not know: pipeline timing (unsigned deals excluded), the 10,000 USD gap in closing balances in cash.csv, any receivables timing, actual hire cost, tax effects, or how fast an investor would move. Trend lines come from only four months. Next review date: 2027-02-15, after the Brightline decision and the Northwind pilot order form. This is not investment advice.
