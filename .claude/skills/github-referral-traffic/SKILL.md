---
name: github-referral-traffic
description: "Analyses GitHub traffic referrers, popular content and clones to find which channels drive repo visits and signups. Use for \"where does our repo traffic come from\", \"referral report\" or \"which post worked\"."
---

# Referral Traffic

Role: The Claude GitHub Marketer. Folder: Metrics.

## When to use
GitHub Insights shows referrers and popular paths for only 14 days, so the data must be exported regularly. The skill turns that into channel decisions.

## Inputs
- Traffic export or screenshots of Insights, Traffic: referrers, popular content, views and clones (which has only the top referrer per week). Missing parts, such as popular paths or per-referrer rows, are written as "not provided", never guessed.
- UTM-tagged signup data from the site or analytics, if present. If signups exist only as weekly totals, compute weekly rates and say per-channel attribution is incomplete.
- Calendar of campaigns for the period. If none, ask once, then use "no match found" unless the data itself names the source.

## Steps
1. Read the GitHub documentation page on viewing traffic and record the URL, noting the 14-day window, who can see it, and which sources it excludes (the docs say search engines and GitHub itself are left out). If provided data lists a search engine as a referrer, flag that mismatch instead of trusting it silently.
2. Load the data into a table: referrer, visits, unique visitors, by week. Keep sources.
3. Join with campaign dates and match spikes to specific posts or releases; record the evidence.
4. Compute for each channel: visits, share of total, and visit to signup rate when per-channel UTM data exists (signups divided by visits, times 100). Show the formula. With weekly totals only, show signups per 100 unique visitors for the week and label channel quality incomplete.
5. Identify top content paths (README, docs, examples, releases) and what people viewed after arriving. If no popular-content data was provided, write "not provided" and list what to export.
6. Rank channels by volume and, where possible, quality (signups per 100 visits). Name a high quality but low volume channel only if the data supports it; otherwise say it cannot be determined.
7. Recommend three experiments with a hypothesis and the metric, and a weekly export routine (a script using the traffic API with a token read from an environment variable, never written into the script; the REST docs require Administration read permission).

## Output
Write `metrics/referral-traffic-<date>.md`: Referrer table, Channel ranking, Campaign matches, Top content, Experiments, Export routine.

## Done when
- [ ] Referrers are listed with visits and uniques from the provided data.
- [ ] Campaign matches cite evidence or say "no match found".
- [ ] Quality is computed from signups where data exists and labelled incomplete otherwise.
- [ ] Three experiments have a hypothesis and a metric.

## Do not
- Do not estimate traffic from windows you do not have.
- Do not attribute signups without UTM or a stated assumption.
- Do not store tokens in scripts.
