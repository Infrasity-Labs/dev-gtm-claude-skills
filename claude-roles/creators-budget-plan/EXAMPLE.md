# Example run: Budget Plan

A recorded run of `/creators-budget-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have 10,000 USD for creator marketing ahead of Lattice 1.0 in six weeks. Plan the creator budget: how should we split it, what will it cost in total, and what do we need to earn to break even?

## The result

# Budget plan, 2026-12-29

Based on sample data (fictional). Creator rates, click rates and funnel numbers are invented or assumed. All scenario numbers are scenarios, not forecasts. Currency: USD.

## 1. Allocation rule (change it if you disagree)

Rule applied to the 10,000 USD total: 65% proven fits, 25% test creators, 10% reserve (the reserve is the contingency line). Non-fee lines sit inside the bucket they serve. Gated lines are inside the total but are released only after a gate passes.

## 2. Budget table (every line has an amount)

| # | Line | Creator | Bucket | Status | USD |
|---|---|---|---|---|---|
| 1 | Creator fee: 60-90 s integration | @pipelinepete | Proven | released at start | 1,800 |
| 2 | Creator fee: second integration | @pipelinepete | Proven | GATED (gate 1) | 1,800 |
| 3 | Creator fee: newsletter slot 1 | @dbweekly_dev | Proven | released at start | 900 |
| 4 | Creator fee: newsletter slot 2 | @dbweekly_dev | Proven | GATED (gate 2) | 900 |
| 5 | Paid boost on the best-performing video | n/a | Proven | released after gate 1 | 700 |
| 6 | Discount budget (promo code, first-month credit) | n/a | Proven | released at start | 400 |
| 7 | Creator fee: test integration | @shipwithsana | Test | released only if she replies and quotes at or below 1,700 | 1,700 |
| 8 | Product access and credits: 3 creator seats x 3 months x 40 | all | Test | at start | 360 |
| 9 | Tracking tool (UTM and link tracking) | n/a | Test | at start | 150 |
| 10 | Creative / editing support (clips, thumbnails, landing page) | n/a | Test | at start | 290 |
| 11 | Contingency (payment fees, revisions, taxes, extra rights) | n/a | Reserve | held | 1,000 |
| | **Total** | | | | **10,000** |

Bucket check: proven 1,800 + 1,800 + 900 + 900 + 700 + 400 = 6,500 (65%). Test 1,700 + 360 + 150 + 290 = 2,500 (25%). Reserve 1,000 (10%). 6,500 + 2,500 + 1,000 = 10,000.

Fees and taxes: no agency or platform fee applies (direct deals; stated assumption). Payment fees, currency costs and any VAT or withholding on non-US creators are not in the sample files, so they are not verified and are covered by line 11. Product credits (line 8) are included. Excluded from the shortlist: @gophercode (soft no, revisit in spring) and @bytesizedbackend (out of office until 12-15; Shorts format with spiky views, median 3k against 410,000 followers).

Committed if every gate fails: only lines 1, 3, 6, 8, 9, 10 = 1,800 + 900 + 400 + 360 + 150 + 290 = 3,900. Maximum commitment is capped at 9,000 plus the 1,000 reserve = 10,000.

## 3. Views and clicks per line (assumptions)

Estimated views come from the median of the sample counts. Pete median 9,500 (sorted 7, 8, 8, 9, 9, 10, 11, 12, 14, 31k). Sana median 15,500 (sorted 11, 12, 13, 14, 15, 16, 17, 18, 22, 90k). dbweekly: 18,000 sends (opens 44% is self-reported, so clicks are based on sends).

Base click rates from the November sample results: Pete 410 / 13,500 = 3.04%; dbweekly 260 / 18,000 = 1.44%; pooled video 480 / 17,600 = 2.73% (used for Sana, no data of her own). Low = 0.5 x base, high = 1.5 x base. These multipliers are assumptions.

| Line | Views or sends | Low clicks | Base clicks | High clicks |
|---|---|---|---|---|
| Pete #1 | 9,500 | 144 | 289 | 433 |
| Pete #2 | 9,500 | 144 | 289 | 433 |
| dbweekly #1 | 18,000 | 130 | 260 | 390 |
| dbweekly #2 | 18,000 | 130 | 260 | 390 |
| Sana | 15,500 | 211 | 423 | 634 |
| Boost, 700 / CPC (4.00, 2.50, 1.50; CPC is an assumption, no past data) | n/a | 175 | 280 | 467 |
| **Total** | | **935** | **1,800** | **2,746** |

## 4. Funnel scenarios (scenario, not forecast)

Rates: click to signup: low 5.7% (@gophercode 4/70), base 9.86% (UTM pooled 73/740 in the sample), high 11.9% (@dbweekly_dev 31/260). Signup to activated: base 13.55% (42/310, brief), low 10% and high 20% (assumptions). Activated to paying: base 14.29% (6/42, brief), low 8% and high 20% (assumptions).

| Case | Clicks | Signups | Activated | Paying teams | Spend (lines 1-10) | Cost per signup |
|---|---|---|---|---|---|---|
| Low | 935 | 935 x 0.057 = 53.3 | 53.3 x 0.10 = 5.3 | 5.3 x 0.08 = 0.4 | 9,000 | 168.9 |
| Base | 1,800 | 1,800 x 0.0986 = 177.5 | 177.5 x 0.1355 = 24.1 | 24.1 x 0.1429 = 3.4 | 9,000 | 50.7 |
| High | 2,746 | 2,746 x 0.119 = 326.8 | 326.8 x 0.20 = 65.4 | 65.4 x 0.20 = 13.1 | 9,000 | 27.5 |

Spend is 9,000 because the contingency is held, not spent. Promo-code and direct-visit signups are not in these numbers (see the attribution note in cpm-math).

## 5. Break-even

Assumptions (not data): 5 seats per paying team; a paying seat is retained 9 months on average. Revenue per seat = 40 x 9 = 360 USD. This is gross revenue, not margin.

Seats needed to recover the full 10,000 USD = 10,000 / 360 = 27.8, so **28 seats = 5.6, so 6 paying teams** at 5 seats each. To recover only the 9,000 spent: 9,000 / 360 = 25 seats = 5 teams.

Compared with the scenarios: base reaches 3.4 paying teams, which is below break-even; only the high case (13.1) clears it. The plan is honest about it: at base rates this campaign does not pay back in a first 9 months on its own.

## 6. Decision gates

- Gate 1 (before line 2 and line 5): 14 days after Pete #1 goes live, check views at least 7,600 (80% of his 9,500 median) and at least 150 tracked clicks (about half the base case). If missed, do not pay line 2 or line 5; hold them.
- Gate 2 (before line 4): 14 days after dbweekly #1, at least 180 clicks (70% of the 260 base) and at least 15 tracked signups. If missed, do not pay line 4.
- Gate 3 (before line 7): Sana must reply and quote at or below 1,700 by 2027-01-10; otherwise this money rolls into the reserve rather than a lesser fit.
- No gate passed, no further spend: the whole 9,000 is never spent before the first result is measured. At the start only 3,900 is committed.

## 7. Payment terms

- 50% deposit on script approval and 50% on publish, for every creator fee.
- Gated fees (lines 2, 4, 7) are written as options in the first contract at a pre-agreed rate, not as commitments.
- Total commitment capped at 10,000 USD including contingency. Any extra rights (usage, exclusivity) beyond the quote are paid from line 11 only with approval.
- Pay against invoices in USD; check each creator's tax form needs before paying (not verified).
