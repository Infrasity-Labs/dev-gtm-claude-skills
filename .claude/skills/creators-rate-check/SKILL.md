---
name: creators-rate-check
description: "Checks whether a creator's quoted price is reasonable by comparing it with their median views, format and published rate guidance. Use when someone asks 'is this rate fair', 'they quoted 3,000 USD', or 'are we overpaying this YouTuber'."
---

# Rate Check

Role: The Claude Creator Manager. Folder: Pricing.

## When to use
A creator or manager sent a price. Before negotiating, the manager needs a defensible range from the creator's real performance and the public benchmarks, not a gut feel.

## Inputs
- The quote: amount, currency, format, usage rights, deliverables, exclusivity. Required. If no real quote exists (for example in a test), write a clearly labelled hypothetical quote and say so in the file.
- A view check for the creator (median views). If missing, run the steps of the View Checker first or ask for the last 10 view counts.
- Budget and goal for the campaign.

## Steps
1. Restate the quote as a unit: price, format, length, number of deliverables, usage rights (organic only or paid ads), exclusivity period, and revision rounds.
2. Compute the effective CPM: price divided by median views at 30 days (estimate from median) times 1,000. Use the median (not the mean) of the last 10 videos of the same format, listing the 10 counts. If the age of those counts is unknown, say the figure is a proxy for 30-day views.
3. Search the web for two or three recent published sources on developer or tech creator sponsorship rates or CPM ranges. Open them, record the URL and date and quote the range. Convert every source to the same two units: a fee at this creator's median views and a CPM. Note if the publisher sells creator-marketing services, since it may have an interest in higher rates. If sources disagree, show the range and say sources vary. If none is credible, write not verified.
4. Compare the quoted CPM with the sourced range and with the creator's rates in past deals if they are publicly disclosed. Do not assume undisclosed numbers.
5. Adjust for terms: add-ons such as usage rights, exclusivity and whitelisting usually raise price, and a long evergreen tail on search-led tutorials lowers the effective CPM over time. Note which apply.
6. Give a verdict: low, in range, high or cannot tell, with a counter-offer range and three negotiation levers such as a smaller format, longer payment terms, or performance bonus.
7. State the open questions to ask the creator, for example 30 day view history of their last three integrations.

## Output
File `pricing/rate-check-<creator>-<date>.md`: quote summary, CPM calculation, sourced benchmark table with URLs, verdict, counter-offer range, levers and questions.

## Done when
- [ ] The CPM calculation uses the median views and shows its numbers.
- [ ] Benchmark ranges cite opened URLs with dates, or are marked not verified.
- [ ] The quote is broken down by deliverable and rights.
- [ ] A verdict and a counter-offer range are given.
- [ ] At least three negotiation levers are listed.

## Do not
- Do not use rates from memory or social posts without a link.
- Do not treat the quote as a fixed price.
- Do not compare rates across different formats without noting it.
