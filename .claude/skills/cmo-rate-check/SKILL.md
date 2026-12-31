---
name: cmo-rate-check
description: "Checks a creator or sponsorship quote against audience data, deliverables and market ranges, computes cost per view and cost per expected action, and recommends accept, counter or pass. Use when someone says 'is this creator rate fair', 'check this sponsorship quote' or 'should we pay this'."
---

# Rate Check

Role: The Claude Devtool CMO. Folder: Creators & Video.

## When to use
A creator has sent a price. The team needs to judge it with numbers and negotiate with a clear basis. Public market rates vary, so only sourced ranges may be used.

## Inputs
- The quote and deliverable. If missing, ask for the amount and what it includes.
- Creator channel URL to verify views. If missing, ask for it. If the creator is unnamed, mark audience data unverified and use the pasted average as an upper bound for the median (an average is usually at or above it); you may run the method on a real stand-in channel of similar size, labelled as such, but never judge the quote with stand-in data.
- Budget and goal (from the brief). If missing, assume 5,000 USD and signups as the goal.

## Steps
1. Open the creator's page and each of the last 10 comparable videos; record the exact views, then the median and lowest (not only the best). Record sponsorship frequency and format.
2. Compute cost per thousand expected views: quote divided by the median views times 1,000. Show the arithmetic. Adjust the view estimate to the share of views that arrive in the first 30 days if the page shows it; if it does not, say no adjustment was made.
3. Estimate expected actions with a transparent range: views times click rate times signup rate times activation, using only the funnel numbers you have and labelled assumptions. Take click rates from an opened source or label them as unsourced assumptions. Give low, base and high cases and mark them as estimates, not forecasts.
4. Search for published sponsorship rate ranges for the platform and size and open at least 3 sources. Record URLs, the date of each source, the sample size and how it was compiled; note when a source is an agency or tool vendor with a sales interest or only an algorithmic estimate. Convert each range to the creator's own median views and show the arithmetic. If the sources conflict, show the range. Do not state a market rate you did not read. A price the creator or another creator publishes is a data point, not a market range.
5. Compare the quote to the range and to alternatives on your shortlist. Look at deliverable value: dedicated versus integration, usage rights, exclusivity, edits and link placement.
6. Recommend accept, counter or pass with a counter amount or non-price asks (a performance bonus, a second placement, a longer link period) and the reasons. Derive any counter amount from the sourced range arithmetic and say so. Draft a short negotiating message that is polite and transparent: say who you are, that the video will be labelled sponsored, and that the creator keeps full control of their opinion.
7. Define the post-campaign test: tracked link, expected range from above, review at 7 and 30 days.

## Output
Write `creators-and-video/rate-check-<date>.md` with sections: Quote summary, Verified audience data (URLs), Cost per thousand views, Expected action range with assumptions, Market range sources, Recommendation, Counter message, Post-campaign measures.

## Done when
- [ ] Median views come from at least 5 opened videos, or the report says audience data is unverified and names the source of the figure used.
- [ ] The cost per thousand views calculation shows its inputs.
- [ ] Expected actions have low, base and high cases with labelled assumptions.
- [ ] Market ranges cite at least 3 opened sources, or the report says no range could be sourced.
- [ ] A clear recommendation of accept, counter or pass is given with reasons.

## Do not
- Do not state a market rate without a source.
- Do not present estimates as promises.
- Do not use peak videos as the baseline.
- Do not pressure the creator to change their honest opinion.
