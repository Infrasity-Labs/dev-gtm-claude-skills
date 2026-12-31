---
name: launch-press-list
description: "Builds a researched list of journalists, newsletter writers and podcasters who cover the category, with proof of what they covered and how to reach them. Use when the user says \"who should we pitch\", \"build a press list\" or \"find newsletters that cover developer tools\"."
---

# Press List

Role: The Claude Launch Lead. Folder: Press & Creators.

## When to use
The launch has news worth covering and the PR agency, if any, covers a limited set of outlets. The skill goes past the usual tech press to newsletters, niche blogs and podcasts where developers actually read. Every name needs evidence from a recent piece.

## Inputs
- Product category, the news and launch date. If missing, ask for the one-line news.
- Agency outlets already covered, to avoid overlap. If none, state that overlap was not checked.
- Geography and language scope. If missing, assume English-language, global.

## Steps
1. Search for recent coverage of your competitors and category terms (for example database migrations, schema changes, platform engineering) in the last 12 months. For each result record the URL, outlet, author, date and the angle taken.
2. Search specifically for: developer newsletters (the engineering and database newsletters), blogs of respected practitioners, podcasts with developer guests, and Hacker News and Reddit links to blog posts that went well. Record URLs. Competitor-owned blogs, vendor content marketing and pay-to-publish sites are not press: put them straight on the do-not-pitch list.
3. For each candidate build a row: name, outlet, type (news, newsletter, blog, podcast), URL of a recent relevant piece, date, what they covered, audience size only if the outlet states it publicly, and the public contact route (contact page, submission form, public email, public profile). Open the piece itself, not only a search snippet. If the date or the contact route is not shown on a page you could open, or the page is blocked, write "not shown" or "not verified" and keep that row out of tier 1. Do not guess email patterns and do not log in anywhere.
4. Check how each outlet wants to be approached: read the submission or contact page and note any rules such as "no press releases" or "use the tip form".
5. Score each on fit (covered similar news in the last 12 months), reach to the target persona, and openness, 0 to 2 each. Tier 1 is the best 8 to 12 rows with a total of at least 3, fit of at least 1, and a verified piece date, contact route and rules. Everything else viable is tier 2. Defunct, inactive, off-topic, competitor-owned or pay-to-publish outlets go on the do-not-pitch list with the reason and the page that shows it.
6. Mark outlets already covered by the agency (if the user gave no agency list, write "overlap not checked" in that column) and recommend a distinct angle for each tier-1 name, based on what they wrote, not on generic news.
7. Add a tracker with status columns for use in Pitch Emails.

## Output
One file `press-and-creators/press-list-<date>.md` with: Search log (queries and URLs), Ranked table (name, outlet, type, evidence URL and date, contact route, rules, score, angle, agency overlap), Do-not-pitch list, Tracker.

## Done when
- [ ] At least 20 candidates were evaluated and at least 8 are tier 1 with evidence URLs.
- [ ] Every tier 1 and tier 2 row has a recent relevant piece URL with its date and a public contact route, or the missing item is marked "not shown" or "not verified" and the row is not tier 1.
- [ ] Submission rules were read for each tier-1 outlet or marked not verified.
- [ ] Each tier-1 name has a tailored angle and the agency overlap is addressed.
- [ ] A do-not-pitch list with reasons is present.

## Do not
- Do not guess or buy email addresses.
- Do not claim a reader count the outlet did not publish.
- Do not list people who have not covered anything related.
- Do not scrape logged-in or paywalled sources.
