---
name: cmo-competitor-map
description: "Produces a researched competitor map with category, pricing, strengths, weaknesses, who each wins with and where the product should position. Use when someone says 'map our competitors', 'how do we compare to X' or 'who are we really up against'."
---

# Competitor Map

Role: The Claude Devtool CMO. Folder: Positioning.

## When to use
A founder knows the named competitors but has never compared them side by side from source pages. Sales calls and comparison pages need verified facts. Competitor facts change often, so the map must come from pages opened today.

## Inputs
- Product brief and the named competitors. If missing, ask for 3 names.
- Our own pricing and feature list. If missing, take them from the brief and mark 'self-reported'.
- Optional: lost-deal notes or user questions about alternatives.

## Steps
1. Open each competitor's homepage, pricing page, docs getting-started page and GitHub repo or changelog. Record every URL in a Sources list with the date opened. If a page does not exist (for example a library with no pricing page) or redirects elsewhere, say so in the table and do not count it as opened. Aim for at least 3 opened pages per competitor.
2. Add 1 or 2 competitors the user did not name if search shows them recurring: search '<category> alternatives' and '<competitor> vs' and note which tools appear on the first results page. Say why each was added.
3. For each competitor capture only what the page states: category (open source, SaaS, framework bundled), licence, pricing tiers, supported databases or platforms, main claim, latest release date or commit activity if visible. Write 'not verified' for anything not found.
4. Read one real complaint source per competitor (GitHub issues, a public forum thread or review page you opened) and extract 2 recurring weaknesses with links. Never paraphrase beyond the text.
5. Build the comparison table with our product as a row, using the same attributes. Mark each cell as 'verified' with a source number or 'self-reported'.
6. For each competitor, write 'wins when' and 'loses when' in one line each, from the user's point of view, not marketing language.
7. Choose the position: the one attribute where we are credibly different and the 2 attributes where we should concede. Write a one-paragraph recommendation and the sales line to use when a prospect names each competitor.

## Output
Write `positioning/competitor-map-<date>.md` with sections: Scope and date, Comparison table, Per-competitor notes (wins when, loses when, weaknesses with links), Where we position, What we concede, Battlecard one-liners, Sources (URL plus date opened), Not verified list.

## Done when
- [ ] Every competitor row cites at least 3 opened URLs.
- [ ] Cells that could not be confirmed say 'not verified' instead of a guess.
- [ ] Each competitor has a wins-when and loses-when line and at least one linked weakness.
- [ ] The position names one differentiator and two concessions with reasons.
- [ ] The date of research appears at the top.

## Do not
- Do not describe competitors from memory or training data.
- Do not disparage; state facts and link them.
- Do not copy long text from competitor pages; quote briefly.
- Do not hide features where the competitor is stronger.
