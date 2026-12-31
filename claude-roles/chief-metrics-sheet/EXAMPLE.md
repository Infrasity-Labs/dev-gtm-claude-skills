# Example run: Metrics Sheet

A recorded run of `/chief-metrics-sheet` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build our investor metrics sheet from the raw numbers. Last 6 months if we have them. Clean up the numbers.

## The result

# Investor metrics sheet, 2027-02-01 (Lattice, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or product account was opened. All data is FICTIONAL sample data for Lattice and its fictional clients.

## 1. Data sources and periods
| Source | Period | Notes |
|---|---|---|
| cash.csv | 2026-10 to 2027-01 (4 months, not the 6 asked: only 4 exist) | monthly revenue, costs, cash |
| clients.csv | snapshot (login periods labelled "prev" and "now", dates not given) | MRR per account, one snapshot only |
| okrs.csv | Q1 2027, last updated 2027-01-20 to 2027-01-30 | activated teams, paying teams |
| product-brief.md sample numbers | one month, month not stated | 5,200 docs visits, 310 signups, 42 activated, 6 paying teams |

Gap: no source covers more than 4 months, and funnel numbers cover one unlabelled month.

## 2. Definitions
| Metric | Formula | Source column | Inclusion rule | Period |
|---|---|---|---|---|
| Cash | closing cash | closing_cash_usd | as reported | month end |
| Revenue (cash basis) | revenue received | revenue_usd | all revenue lines in the ledger, including pilots | month |
| Net burn | total outflow - revenue | payroll+cloud+tools+marketing+other, revenue | all five cost columns | month |
| Runway (months) | closing cash / that month's net burn | derived | uses reported closing cash | month end |
| MRR | sum of mrr_usd | clients.csv mrr_usd | paying accounts only; prospects and pilots excluded | snapshot |
| Paying customers | count of accounts with mrr_usd > 0 | clients.csv | excludes prospects | snapshot |
| Signups | new signups in the month | brief sample | as stated | month (unlabelled) |
| Activated teams | teams reaching a successful first run | brief sample | as stated | month (unlabelled) |
| Activation rate | activated teams / signups, same month | brief sample | same month only | month |

## 3. Monthly values
| Month | Cash | Revenue | Net burn | Runway (months) |
|---|---|---|---|---|
| 2026-10 | 440,600 | 9,800 | 71,400 | 6.17 |
| 2026-11 | 369,900 | 11,200 | 70,800 | 5.22 |
| 2026-12 | 302,800 | 13,500 | 73,100 | 4.14 |
| 2027-01 | 235,100 | 15,100 | 71,600 | 3.28 |

Latest month formulas: Jan net burn = (64,000 + 7,300 + 4,600 + 5,200 + 5,600) - 15,100 = 86,700 - 15,100 = 71,600. Jan runway = 235,100 / 71,600 = 3.28 months.
Snapshot and single-month values: MRR 2,400 (480 + 1,000 + 320 + 600); paying customers 4 (clients.csv); signups 310; activated teams 42; activation rate = 42 / 310 = 13.55%.
CSV copy: `metrics-sheet-2027-02-01.csv` (saved beside the sample record).

## 4. Data-quality checks
Failures found:
1. Cash does not reconcile: computed closing is below reported by 100 (Nov), 6,000 (Dec) and 3,900 (Jan).
2. Paying customers disagree: 4 in clients.csv (MRR above 0), 6 in the brief sample, 8 in okrs.csv "Paying teams" current. Which count is right is unknown.
3. Revenue vs MRR: Jan revenue 15,100 vs MRR 2,400 in clients.csv. Revenue includes something not in the client list (pilots, one-offs, other customers); not explainable from the files.
4. Activated teams: 42 in the brief sample, 55 in okrs.csv (updated 2027-01-25); the brief month is unlabelled.
Passed: no negative or duplicate month rows; months are consecutive; formulas applied the same way each month.

## 5. Notes and confidence flags
| Metric | Confidence | Note |
|---|---|---|
| Cash | medium | reported closing used; 10,000 total gap unexplained |
| Revenue | medium | ledger figure; composition unknown |
| Net burn | medium | depends on revenue and cost lines above |
| Runway | medium | the same issues as cash and burn |
| MRR | low | snapshot only, no history, conflicts with revenue |
| Paying customers | low | 4 vs 6 vs 8 across sources |
| Signups, activated teams, activation rate | low | single unlabelled month; activated teams conflict (42 vs 55) |

## 6. Metrics dropped (data cannot support them)
- Net new MRR, churned MRR, logo churn: no prior-period MRR per account.
- Gross margin: no cost-of-goods definition and support cost is not allocated (cloud alone is not a safe proxy).
- Month-by-month MRR, signups and activation: only one snapshot.

## 7. Instrumentation backlog (by value to investors)
1. Monthly MRR snapshot per customer (enables net new, churned, logo churn).
2. One definition of "paying" and "activated" used by billing, product and OKRs.
3. Dated funnel export: signups and activated teams per month.
4. Revenue split: subscription, pilots, one-offs.
5. Cost-to-serve tagging for gross margin.
