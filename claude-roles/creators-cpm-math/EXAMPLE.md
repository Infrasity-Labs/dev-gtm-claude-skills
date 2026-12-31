# Example run: CPM Math

A recorded run of `/creators-cpm-math` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The November creator campaign is done. Which deal was cheaper per result? Compute CPM, cost per click, cost per signup and cost per activated team for the three deals and tell me which format to repeat.

## The result

# CPM math, 2026-12-29

Based on sample data (fictional): `campaign-results.md`, campaign 2026-11-01 to 2026-11-30. The numbers are invented. Treated as actuals. All figures recomputed with a script. Views are at 30 days for the two video deals; the newsletter deal gives sends, not views (see below).

## 1. Input table (cleaned: one row per deliverable, USD, views at 30 days)

| Creator | Format | Fee | Volume | Clicks | Signups UTM | Signups promo | Activated | Paid |
|---|---|---|---|---|---|---|---|---|
| @pipelinepete | dedicated video | 2,400 | 13,500 views | 410 | 38 | 6 | 9 | 1 |
| @dbweekly_dev | newsletter slot | 900 | 18,000 sends | 260 | 31 | 0 | 5 | 0 |
| @gophercode | integration 60 s | 600 | 4,100 views | 70 | 4 | 0 | 1 | 0 |

Missing cells: newsletter opens (not verified, the creator's 44% open rate is self-reported and not in this table, so no CPM on opens); views for the newsletter (not applicable, sends only). Nothing is excluded from any metric except as noted: the newsletter CPM is on sends, a different base from views, so it is labelled and ranked apart from view-based CPM.

## 2. Metrics

| Metric (formula) | @pipelinepete | @dbweekly_dev | @gophercode |
|---|---|---|---|
| CPM = fee / views x 1,000 | 2,400 / 13,500 x 1,000 = **177.78** | 900 / 18,000 x 1,000 = **50.00 (per 1,000 SENDS)** | 600 / 4,100 x 1,000 = **146.34** |
| Cost per click = fee / clicks | 2,400 / 410 = **5.85** | 900 / 260 = **3.46** | 600 / 70 = **8.57** |
| Cost per signup (UTM) = fee / UTM signups | 2,400 / 38 = **63.16** | 900 / 31 = **29.03** | 600 / 4 = **150.00** |
| Cost per signup incl. promo = fee / (UTM + promo) | 2,400 / 44 = **54.55** | 900 / 31 = **29.03** | 600 / 4 = **150.00** |
| Cost per activated team = fee / activated | 2,400 / 9 = **266.67** | 900 / 5 = **180.00** | 600 / 1 = **600.00** |
| Cost per paid team = fee / paid | 2,400 / 1 = **2,400.00** | no paid conversions attributed | no paid conversions attributed |
| CTR = clicks / views | 410 / 13,500 = **3.04%** | 260 / 18,000 = **1.44% of sends** | 70 / 4,100 = **1.71%** |
| Signup rate = UTM signups / clicks | 38 / 410 = **9.27%** | 31 / 260 = **11.92%** | 4 / 70 = **5.71%** |
| Activation rate = activated / UTM signups | 9 / 38 = **23.7%** (9 / 44 = 20.5% with promo) | 5 / 31 = **16.1%** | 1 / 4 = **25.0%** |

Totals: fees 3,900, clicks 740, UTM signups 73, activated 15, paid 1.

## 3. Ranking (1 = cheapest)

| Metric | 1st | 2nd | 3rd |
|---|---|---|---|
| CPM, views-based only | @gophercode 146.34 | @pipelinepete 177.78 | (newsletter shown apart: 50.00 per 1,000 sends) |
| Cost per click | @dbweekly_dev 3.46 | @pipelinepete 5.85 | @gophercode 8.57 |
| Cost per signup (UTM) | @dbweekly_dev 29.03 | @pipelinepete 63.16 (54.55 with promo) | @gophercode 150.00 |
| Cost per activated team | @dbweekly_dev 180.00 | @pipelinepete 266.67 | @gophercode 600.00 |

The ranking changes: on view-based CPM @gophercode beats @pipelinepete (146.34 vs 177.78), but on cost per signup and per activation @pipelinepete is more than twice as good (63.16 vs 150.00 and 266.67 vs 600.00). That is the cheap-CPM, expensive-result case: a small channel with a lower CPM leaks at the click and signup stages.

## 4. Funnel diagnosis

- @pipelinepete: strongest click-through of the three (3.04%) and 9.27% of clicks signing up, the only deal with a paid conversion. Cost per paid team is 2,400, which on the brief's price of 40 USD per seat per month (fictional) is 60 seat-months, so this one deal has not paid back on its own. The cost per result is held up by the dedicated video format's fee.
- @dbweekly_dev: lowest CTR (1.44% of sends) but best signup rate (11.92%), so the leak is at the top (few clicks per send), not at the landing page. Cheapest at every post-click metric. No paid team yet.
- @gophercode: 1.71% CTR is fine, but only 5.71% of clicks signed up, so the leak is on the landing page or audience fit; 4 signups is too few to trust any rate.

## 5. Attribution caveats

- Promo-code signups are not captured by UTM links: @pipelinepete's code LATTICEPETE brought 6 more, which is why two cost-per-signup figures are shown. No promo code was used for the other two deals.
- Direct visits and organic signups (190 unattributed in the same window) are not captured by either method; some of them may come from a video or newsletter.
- Tutorials and videos keep earning after 30 days; these numbers cut at 30 days and do not include the long tail.
- Activation and paid are counted for signups only inside the window, and activation lags signup, so late activations may be missed.
- Figures are not adjusted for any of this.

## 6. Recommendation (small sample: 740 clicks, 73 UTM signups, 15 activations, 1 paid; no causation claimed)

- Repeat: the newsletter slot (@dbweekly_dev). Cheapest per click (3.46), signup (29.03) and activation (180.00). Caveat: its CPM is on sends, and open rate is self-reported.
- Rework: the dedicated video (@pipelinepete). Best CTR and the only paid conversion, but 266.67 per activation. Rework toward a cheaper 60 to 90 second integration with the same creator, or a negotiated dedicated-video price, and track the promo code.
- Drop or pause: the 60 second integration with @gophercode (600 per activation, 150 per signup, and the thread log says a soft no this quarter).
