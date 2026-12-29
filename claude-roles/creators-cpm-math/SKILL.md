---
name: creators-cpm-math
description: "Computes CPM, cost per click, cost per signup and cost per activated team for creator deals so that different formats can be compared on one basis. Use when someone asks 'what is our CPM', 'cost per signup by creator', or 'which deal was cheaper per result'."
---

# CPM Math

Role: The Claude Creator Manager. Folder: Pricing.

## When to use
Deals are quoted or completed and the manager must compare a video, a newsletter slot and a short on equal terms. Works before the deal (estimates) and after it (actuals).

## Inputs
- Deal table: creator, format, fee, views or sends, clicks, signups, activations, paid conversions. Required.
- Which numbers are estimates and which are actuals. If unstated, treat as actuals and say so.
- Time window for views: default 30 days after posting.

## Steps
1. Clean the table: one row per deliverable, currency matched, views measured at the same age. Mark any missing cell as not verified and exclude it from that metric only.
2. Compute CPM as fee divided by views times 1,000. For newsletters use sends or opens, and say which. For shorts use views. A CPM on sends is not comparable with a CPM on views: label it, and in the ranking show it separately but keep the deal in every later metric.
3. Compute cost per click as fee divided by tracked clicks, cost per signup as fee divided by UTM-attributed signups (also show a second figure that adds promo-code signups when the table has them) and cost per activated team as fee divided by activations.
4. Compute click-through rate (clicks divided by views) and signup rate (signups divided by clicks) per deal to diagnose where the funnel leaks.
5. Rank deals on each metric and show if the ranking changes. Highlight the case where a cheap CPM has a high cost per activation.
6. Add a note about attribution limits: promo codes and direct visits are not captured by UTM links, and tutorials keep earning after 30 days. Do not adjust figures silently.
7. Write a recommendation: which format to repeat, which to rework, which to drop, with the numbers that support each.

## Output
File `pricing/cpm-math-<date>.md`: input table, metrics table, ranking, a short diagnosis of each funnel, attribution caveats, and the recommendation.

## Done when
- [ ] Each metric is shown with the formula and numbers used.
- [ ] Missing values are marked and excluded only from the affected metric.
- [ ] Ranking compares at least CPM, cost per signup and cost per activation.
- [ ] Attribution limits are stated.
- [ ] The recommendation names a format to repeat and one to rework.

## Do not
- Do not compare views from different time windows.
- Do not divide by zero; write no signups attributed.
- Do not claim causation from a small sample.
