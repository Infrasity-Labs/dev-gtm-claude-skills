---
name: docs-drop-off-map
description: "Builds a page-by-page drop-off map of the docs reading path from analytics, showing where developers leave before a first successful run. Use for 'where do people quit our quickstart', 'map docs funnel' or 'which page loses readers'."
---

# Drop-off Map

Role: The Claude Docs Lead. Folder: Docs Audit.

## When to use
Someone has page analytics (GA4, Plausible, PostHog, Mintlify, Vercel) and wants to find the step in the learning path where readers vanish. Works with a CSV export or screenshots described in text.

## Inputs
- Per-page analytics: views, average time, exit rate, next page. If missing, ask for a 30-day export of the top 50 pages.
- The intended path: install, first run, first success. If missing, derive it from the quickstart and state the assumed order.
- Activation numbers from the brief, if available (visits, signups, activated), to anchor the funnel.

## Steps
1. Write the intended path as an ordered list of page URLs, ending at the first successful run. Mark pages in the data that are not on the path.
2. For each step compute carry-over: views of step N+1 divided by views of step N. Flag steps below 60 percent as suspects; this is a guide, not a law. If no step is below 60 percent, say so and take the two lowest carry-over steps plus any step with exit rate above 40 percent as suspects.
3. Compare exit rate and time on page with the docs median. Very high time plus high exit means confusion; very low time plus high exit means wrong page or dead end.
4. Check pages that exist in analytics but are linked from nowhere on the path, and pages with zero views that should exist (missing page signals).
5. Open the top 3 suspect pages and read them as a new user. Note the exact line, command or missing link where a reader would stop. Record each URL. If the live page cannot be opened, use the page text supplied by the user and quote it, and say which text the quote came from; if no text exists for a page, write 'page text not available' and do not invent it.
6. Write a hypothesis per suspect: cause, evidence from the numbers, evidence from the page text, and a test that would confirm it.
7. Draw the map as a text funnel with percentages and a marked red zone, then list fixes in impact order.

## Output
Write `docs-audit/drop-off-map-<date>.md` with: assumptions; path table (step, page, views, carry-over, exit rate, time); text funnel; suspects with hypotheses; fix list with expected effect stated as a hypothesis; data gaps.

## Done when
- [ ] The path table has carry-over computed for every step and the arithmetic matches the input.
- [ ] At least two suspect pages are named with a quoted line or element from the page.
- [ ] Every hypothesis has a stated test, not just a guess.
- [ ] Data gaps and assumptions are listed.

## Do not
- Do not treat exit rate alone as proof; pair it with time and page reading.
- Do not claim fixes will lift activation by a number you cannot support.
- Do not invent paths that analytics do not show.
