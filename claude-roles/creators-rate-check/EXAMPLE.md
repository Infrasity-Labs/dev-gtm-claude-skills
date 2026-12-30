# Example run: Rate Check

A recorded run of `/creators-rate-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> @pipelinepete replied to our outreach and quoted 3,000 USD for a 60 to 90 second integration in one tutorial. They want us to also allow 6 months of paid-ad usage and 60 days of exclusivity against other database tooling. Is this fair? Are we overpaying?

## The result

# Rate check: @pipelinepete, 2026-12-29

Based on sample data (fictional) for the creator and the quote. The 3,000 USD quote is HYPOTHETICAL (invented for this sample run). Benchmarks come from real pages opened on 2026-12-29.

## 1. Quote summary (broken down by deliverable and rights)

| Item | Quoted / asked | Note |
|---|---|---|
| Fee | 3,000 USD (hypothetical) | One payment, currency USD |
| Format | 1 integration, 60 to 90 seconds, inside one tutorial | Not a dedicated video |
| Deliverables | 1 video; no Shorts, no newsletter, no pinned comment mentioned | Ask for link in description and pinned comment |
| Usage rights | 6 months of paid-ad usage, read as bundled in the 3,000 USD | Ask Pete to confirm it is included, not extra |
| Exclusivity | 60 days against other database tooling | Category unclear: schema migration only, or all database tools? |
| Revisions | Not stated | Ask for one script review round |

## 2. Effective CPM (based on sample data, fictional)

Last 10 video views (k): 9, 11, 8, 14, 7, 10, 12, 9, 8, 31. Sorted: 7, 8, 8, 9, 9, 10, 11, 12, 14, 31. Median = (9 + 10) / 2 = 9.5k views. (The mean is 11.9k, pulled up by the 31k outlier, so the median is used.) The age of these counts is not stated in the sample, so 9,500 is a proxy for 30-day views.

Effective CPM = 3,000 / 9,500 x 1,000 = **315.79 USD per 1,000 views**.

Sensitivity: if the next video gets the mean 11,900 views, CPM = 252.10. Even at the 31k outlier level, CPM = 96.77.

## 3. Benchmark table (pages opened 2026-12-29)

Each source converted to a fee at 9,500 views and a CPM. Where a source gives a CPM only, fee = CPM x 9.5. Where it gives a fee table, CPM = fee / 9.5.

| Source (URL, date) | What it says | Fee at 9.5k views | Implied CPM |
|---|---|---|---|
| Kiko, "YouTube sponsorship rates for AI and developer tools", https://meetkiko.com/resources/creator-rates-ai-developer-tools , updated 2026-12-28. Publisher sells creator-marketing services, so it may favour higher rates. | Cloud and databases, channels under 25K average views: typical integration 1,700 USD, usual range 1,200 to 2,400 USD; about 106 USD per 1,000 views. Add-ons: ads from own account up to 90 days usually included; 12 months about +40%; 90 days no competing tools about +35%. Dedicated video is 2.3x to 2.5x an integration at 25K to 100K views. | 1,200 to 2,400 (typical 1,700); at 106 CPM = 1,007 | about 126 to 253 (typical 179); quoted 106 |
| devsponsors, "Developer YouTube sponsorship rates 2027", https://devsponsors.com/reports/dev-youtube-sponsorships-2027 , data read 2026-12-15. Its prices are an estimate, not quotes. | Median views x 15 to 30 USD per 1,000 views for one integrated mid-roll (taken from Influencer Marketing Hub, not opened by me, so that upstream figure is not verified). Channels under 100K subscribers: 450 to 890 USD at 29,826 median views. | 143 to 285 | 15 to 30 |
| Sponsoor, "How much do Coding & developers YouTubers charge", https://sponsoor.cc/sponsorship-rates/coding-developers , updated 2026-12-27. Modelled estimates, not rate cards. | Tech, software, AI niche: 10,000 views = 250 to 450 USD per integration. Dedicated video often 1.5 to 3x an integration; usage rights and exclusivity typically add 20% or more. | about 238 to 428 (scaled from the 10k row) | 25 to 45 |

Sources vary a lot: roughly 5x to 10x between the cheapest and the dearest. Kiko is a rate-card style number and the other two are modelled estimates from CPM bands. The sources do not agree, so no single benchmark is treated as the price. None of the three has data specific to a creator like Pete (fictional), and none is a published rate for him. His past rates are not disclosed, so no comparison with his own deals is made. Sample only: our own 2,400 USD dedicated video at 13,500 views was 177.78 CPM, but that is a different format and is not used as a benchmark.

## 4. Comparison

- Quoted CPM 315.79 is above every source's upper end: Kiko 253 (at its 2,400 top of range), Sponsoor 45, devsponsors 30.
- Against the most generous source (Kiko), the quote is 600 USD above the top of its usual range (3,000 vs 2,400).
- Kiko itself notes small channels cost more per view (106 vs 83 USD at 25K to 100K views), so some premium over the 30 to 45 CPM of the other two is plausible. That does not explain a 316 CPM.

## 5. Adjustments for terms

- Usage rights: Kiko says ads for 90 days are usually included, 12 months about +40%. A 6-month term is not published (not verified). Assumption: about +20%.
- Exclusivity: Kiko says 90 days adds about 35%. Sponsoor says 20% or more. 60 days is not published (not verified). Assumption: about +25%.
- Combined add-ons, assumption: +45%. Stripped back, the quote implies a bare integration of 3,000 / 1.45 = 2,069 USD, above Kiko's typical 1,700 but inside Kiko's 1,200 to 2,400 range, and about 5x to 14x the two modelled sources (143 to 428 USD).
- Evergreen tail: a Postgres tutorial can earn views for months, which lowers the effective CPM over time. We cannot measure that now, so the CPM above is the 30-day proxy only. This lever supports paying a little more, not 3,000.
- Format note: all numbers above are for integrations. A dedicated video costs 1.5x to 4x more according to the sources, so do not compare the quote with dedicated-video rates.

## 6. Verdict: HIGH

Quoted CPM 315.79 against sourced ranges of 15 to 253. Even on Kiko's own table the quote is above the usual range, and it bundles rights that cost extra.

Counter-offer range (assumption-based, not a forecast): **1,300 to 1,900 USD** for one 60 to 90 second integration with 90 days of ad usage (included per Kiko) and 30 days of exclusivity (assumed +10%). Basis: Kiko usual range low 1,200 to typical 1,700, times 1.10 = 1,320 to 1,870, rounded. Open at 1,300, accept up to 1,900. CPM at 1,300 is 136.84 and at 1,900 is 200.00 (9,500 views). The two modelled sources would justify far less (about 240 to 430 USD); if Pete's audience is highly qualified (Postgres tutorials), pay a premium, but a business case for a 2x to 4x premium over Kiko's lowest needs his 30-day numbers first.

## 7. Negotiation levers (at least three)

1. Trim the rights: ask for 90 days of ad usage and 30 days of exclusivity limited to schema migration tools instead of 6 months and all database tools.
2. Smaller format or split payment: pay half on script approval and half on publish, or 45 to 60 day payment terms.
3. Performance bonus: lower base fee (for example 1,300) plus a bonus per activated team, only if Pete agrees to it.
4. Volume: offer a second integration at a pre-agreed rate if the first hits agreed views and clicks (see pilot deal).
5. Hold the date: a flexible publish window rather than a launch-week slot (Kiko says launch-week slots cost more).

## 8. Open questions for the creator

- 30-day view counts for the last three integrations and for the last 10 videos (the sample counts have no age).
- Click-through and any customer outcomes from past sponsors (hosted database, monitoring tool), with link-click data if he can share it.
- Is 6-month usage included in the 3,000, or is it quoted separately? What is the price for ad usage by month?
- Which tools count as competing for the exclusivity clause?
- Number of script review rounds and who owns the final cut.

## Not verified

- Influencer Marketing Hub's 15 to 30 USD CPM (cited via devsponsors, page not opened by me).
- Prices for 6 months of usage and 60 days of exclusivity (assumptions above).
- Any rate for the creator himself (fictional).
