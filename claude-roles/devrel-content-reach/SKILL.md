---
name: devrel-content-reach
description: "Measures what content reached and did: per-piece views, engaged reads, signups, activation and a keep, refresh or retire call. Use when asked for a \"content performance report\", \"which posts work\" or \"content reach\"."
---

# Content Reach

Role: The Claude Head of DevRel. Folder: Impact.

## When to use
The team has published posts, tutorials and videos and needs to know which ones move developers toward first success. Use it monthly or quarterly, feeding the monthly report.

## Inputs
- Content list with dates and URLs. If missing, ask for the blog or docs index.
- Metrics by piece: visits, time on page or scroll, signups with utm, activation, plus search impressions and clicks if available. If a metric is missing, say not tracked.
- Funnel definition: signup, activated, paying.

## Steps
1. Build the inventory table with URL, publish date, format, topic, target persona and source of each metric. Open each public URL and note if it still loads and its update date; record failures. If there are no URLs or the pages cannot be opened, write "page not opened" per piece and treat every page-level finding as a hypothesis to check.
2. Normalise by age: compare pieces on visits in their first 30 days or on a per-week basis, since older pieces have more time. State which you used.
3. Compute for each piece: signup rate (signups divided by visits), activation rate (activated divided by signups), and for the group the median. Mark pieces with under 100 visits as low-sample and do not rank them.
4. Classify each piece: reaches and converts (keep and promote), reaches but does not convert (fix the call to action or the bridge to the quickstart), converts but low reach (improve distribution), neither (retire or merge).
5. For the top 3 and bottom 3 pieces, check the page against the developer question: does it match search intent, show working code, link the next step? Write the single biggest fix for each. With fewer than 6 pieces the two lists overlap: say so and give each piece one fix. If a page was not opened, base the fix on the metrics and label it unverified.
6. Identify topic and format patterns only when 3 or more pieces support them; otherwise label them hypotheses.
7. Write the action list with owners: refresh, redistribute, merge, retire, and a rule for the next quarter such as every post links to the quickstart with a utm.

## Output
One file `impact/content-reach-<date>.md` with: Inventory and data sources, Metrics table with rates, Classification, Top and bottom 3 reviews, Patterns (labelled evidence or hypothesis), Action list.

## Done when
- [ ] Every piece in the input list appears with its metric source.
- [ ] Rates are computed from the data and low-sample pieces are not ranked.
- [ ] Each piece is classified keep, fix, redistribute or retire.
- [ ] Top and bottom 3 each have one specific fix.
- [ ] Patterns are labelled evidence or hypothesis.

## Do not
- Do not treat views as success without activation data.
- Do not compare old and new pieces without age normalisation.
- Do not make up metrics that are not tracked; say not tracked.
- Do not draw a trend from fewer than 3 pieces.
