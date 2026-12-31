# Example run: Spend Review

A recorded run of `/chief-spend-review` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Review our spend. What can we cut? Our runway is short.

## The result

# Spend review, 2027-02-01 (Lattice, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No bank, ledger, inbox, calendar or CRM account was opened. All data is FICTIONAL sample data for Lattice.

## 0. Data limits
Vendor-level detail was NOT provided. cash.csv holds only monthly totals per category, so this review works at category level, owners are "to be named", and no vendor duplicates or seat counts can be tested. Vendor data to request: card and bank transactions with date, vendor, amount; the tool list with owner and seat count; contract renewal dates. No vendor prices were looked up (not verified, not needed here). Uncategorised transactions: none can be identified at this level.

## 1. Totals by category (Oct 2026 to Jan 2027, USD)
| Category | Oct | Nov | Dec | Jan | 4-month total | Share of total | Oct to Jan change |
|---|---|---|---|---|---|---|---|
| Payroll | 62,000 | 62,000 | 64,000 | 64,000 | 252,000 | 74.89% | +3.23% |
| Cloud | 6,100 | 6,400 | 6,900 | 7,300 | 26,700 | 7.93% | +19.67% |
| Tools | 3,900 | 4,100 | 4,300 | 4,600 | 16,900 | 5.02% | +17.95% |
| Marketing | 4,000 | 4,500 | 6,000 | 5,200 | 19,700 | 5.85% | +30.00% |
| Other | 5,200 | 5,000 | 5,400 | 5,600 | 21,200 | 6.30% | +7.69% |
| Total outflow | 81,200 | 82,000 | 86,600 | 86,700 | 336,500 | 100% | +6.77% |

Reconciliation: category totals 252,000 + 26,700 + 16,900 + 19,700 + 21,200 = 336,500, and the monthly outflows 81,200 + 82,000 + 86,600 + 86,700 = 336,500. They match. Shares sum to 99.99% (rounding).
Vendor table: not available (see section 0).

## 2. Lines growing faster than revenue
Revenue grew 54.08% Oct to Jan (9,800 to 15,100). No cost category grew faster than that. Against the total outflow growth of 6.77%, three lines grew faster: marketing (+30.00%), cloud (+19.67%) and tools (+17.95%). Cloud and tools grew every month. Marketing is volatile: +12.50% in Nov, +33.33% in Dec, then -13.33% in Jan.

## 3. Duplicates and creep
- Duplicates: cannot be tested without vendor data.
- Creep over 10 percent (Oct to Jan, cumulative): cloud +19.67%, tools +17.95%, marketing +30.00%. Month-over-month, cloud rose 4.92%, 7.81%, 5.80%; no single month exceeded 10% except marketing (Dec, +33.33%).
- Usage-based lines with no cap: cloud is usage-like, but no vendor data shows whether a cap exists. Not determined.
- Annual renewals in the next 60 days (by 2027-04-02): none provided. Dated item seen: cloudhost invoice 4471, 812 USD, due 2027-02-04 (inbox.md item 2). 812 is 11.12% of the Jan cloud line (7,300) if it is part of that line; not confirmed.

## 4. Ranked cut table (monthly saving computed from the data; risk 1 low to 3 high; rank = saving / risk)
| Rank | Candidate | Monthly saving | Basis | Risk | Rank score | Owner | Action | Confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | Tools back to the Oct level | 700 | 4,600 - 3,900 | 1 | 700 | to be named | consolidate or downgrade | medium |
| 2 | Marketing back to the Oct level | 1,200 | 5,200 - 4,000 | 2 (slows funnel before the 1.0 launch) | 600 | to be named | pause or downgrade | medium |
| 3 | Cloud back to the Oct level | 1,200 | 7,300 - 6,100 | 3 (production, usage-driven) | 400 | to be named | review usage, negotiate | low |
| 4 | Other (5,600) | not computed | not classified | n/a | n/a | to be named | ask what is in it | n/a |
| 5 | Cloudhost invoice 4471 (812) | not computed | single invoice, recurrence unknown | n/a | n/a | to be named | confirm recurring or one-off | n/a |

Payroll (64,000, 73.82% of Jan outflow) is not proposed as a cut here. Any payroll or hiring change is a tradeoff for the founder, covered in the runway model.
Total saving range: low 700 per month (only the medium-confidence tools cut) to high 3,100 per month (700 + 1,200 + 1,200). Effect on runway: 235,100 / (71,833.33 - 3,100) = 3.42 months at the high end versus 3.27 now. Spend cuts alone do not reach the 9 month target.

## 5. Owner confirmation messages (top five)
1. Tools: "Which tools do you use weekly and which can we cancel? Our tool cost rose from 3,900 to 4,600 since October. Please list tool, owner, seats and renewal date by Friday."
2. Marketing: "Marketing went from 4,000 to 5,200. Which spend drove the increase, and what would we lose if we held it at 4,000 until after the 1.0 launch?"
3. Cloud: "Cloud rose 19.67% since October. Which workloads drive it, and is anything uncapped or idle?"
4. Other: "Other is 5,600 in January. What is in it? I will not cut anything until I know."
5. Cloudhost invoice 4471: "Invoice 4471 for 812 USD is due Feb 4. Is it monthly or a one-off, and is the plan sized right?"

## 6. Renewal calendar
No renewal dates provided. Known dated item: 2027-02-04 cloudhost invoice 4471 payment due (inbox.md). Add real renewals after the vendor data is supplied.
