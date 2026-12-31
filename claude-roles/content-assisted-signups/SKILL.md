---
name: content-assisted-signups
description: "Measures how many signups and paying accounts each post influenced using first-touch, last-touch and assisted attribution from an export, with caveats. Use when asked \"which posts drive signups\", \"attribute signups to content\" or \"content-assisted conversions\"."
---

# Assisted Signups

Role: The Claude Content Engineer. Folder: Measurement.

## When to use
Content rarely converts on one visit. The team has a signup export with page touches and wants to credit posts fairly, including those that start journeys, without overstating causation.

## Inputs
- Signup attribution export. If missing, ask what touch data exists and what is not tracked.
- Definition of content pages versus docs, pricing and home. If missing, treat `/blog/` as content and say so.
- Activation and paid flags in the data.

## Steps
1. Load the export. Check columns, row count, date range and missing values. Report data quality issues first.
2. Classify each page as content, docs, pricing or home using the stated rule.
3. Compute first-touch signups per content page, last-touch signups per content page, and assisted signups. The export has only first and last touch, so define assisted as: the content page is the first or last touch of a signup whose other touch is a different page (pages_viewed_before_signup of 2 or more). State this definition in the report and note that middle pages are invisible.
4. Add activation and paid counts for each credit type. Show the tables with raw counts and the formulas.
5. Compare models: pages that appear strong in first-touch but weak in last-touch are discovery pages; the reverse are closing pages. Name up to three of each; if fewer qualify, name fewer and say that the data does not support more. Show non-content pages (docs, pricing, home) in a separate context table, since they are not content credit.
6. Add caveats: small sample sizes, cookie loss, multiple devices, self-reported source gaps. Do not extrapolate a revenue figure from fewer than about 30 conversions.
7. Recommend what to track next: UTM discipline, signup form source field, and event of first doc view.

## Output
Write `measurement/assisted-signups-<date>.md` with data quality notes, three attribution tables, a model comparison, a short list of discovery and closing posts, caveats and tracking recommendations.

## Done when
- [ ] Data quality checks (rows, dates, missing values) are reported first.
- [ ] First-touch, last-touch and assisted counts are shown per content page with raw counts.
- [ ] Activated and paid counts are shown per credit type.
- [ ] Discovery and closing pages are named with the evidence.
- [ ] Caveats explain why the numbers show influence and not causation.

## Do not
- Do not present first-touch as the truth.
- Do not compute revenue from a few conversions.
- Do not drop rows silently.
- Do not credit paid conversions to a page without the data saying so.
