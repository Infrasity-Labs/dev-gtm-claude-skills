---
name: ai-search-placement-tracker
description: "Keeps a tracker of listicle outreach and placements, verifies each placement live, and links them to AI answer changes. Use when asked for the \"placement tracker\", \"which lists are we on now\" or \"did the roundup mention us\"."
---

# Placement Tracker

Role: The Claude AI Search Lead. Folder: Listicles.

## When to use
Outreach is underway and the team loses track of who was pitched, who replied, and whether a placement actually went live and what it says. A monthly check also shows whether placements show up in AI answers.

## Inputs
- Outreach log: list URL, contact route, dates, status. If missing, rebuild from pitch files; if none exist, start with an empty tracker seeded from List Finder.
- Brand facts from the brief for checking accuracy.
- Optional: latest mention log for the engines, to link placements to answers.

## Steps
1. Load or create the tracker with one row per list. Fields: list name, URL, author, route, pitched date, status, live check date, position, accuracy, AI evidence.
2. Status values: Not pitched, Pitched, Nudged, Replied, Declined, Added, Added with errors, Removed.
3. For each Added or Pitched row, reopen the live page. If it cannot be opened, keep the previous status, write "live check failed" with the date, and never promote the row to Added; any wording supplied by the team goes in Discrepancies labelled "from supplied capture, not live". Record the date of the check, whether the brand appears, its position and the exact wording of the entry (short quote under 20 words), and the link target.
4. Compare the entry facts with the brief: price, supported databases, licence. List each discrepancy as a correction to request.
5. Check AI evidence: search the latest mention log for citations of that URL or domain; record engine and prompt. If the log does not exist, write "not checked".
6. Compute funnel counts: lists targeted, pitched, replied, added, cited by AI. Show them as counts and conversion between adjacent stages only when the base is at least 10.
7. Flag rows needing action: due nudges (timing from Follow-up Drafts), corrections, stale entries.

## Output
Write `listicles/placement-tracker-<date>.md` with the tracker table, funnel counts, "Actions due" list and a "Discrepancies" list. Keep the same columns every time so updates diff cleanly.

## Done when
- [ ] Every row has a status from the defined list.
- [ ] Each Added row has a live-check date and the entry wording.
- [ ] Discrepancies against the brief are listed with the correction needed.
- [ ] Funnel counts are consistent with the table.
- [ ] AI evidence is recorded or marked "not checked".

## Do not
- Mark Added without opening the live page.
- Claim an AI citation came from a placement without log evidence.
- Compute conversion rates from tiny samples without a note.
