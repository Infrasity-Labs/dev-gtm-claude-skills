---
name: cmo-creator-shortlist
description: "Researches and shortlists developer YouTube, newsletter and podcast creators by audience fit, content quality and disclosure habits, with evidence from opened pages. Use when someone says 'find creators for our tool', 'who should sponsor' or 'build an influencer shortlist for developers'."
---

# Creator Shortlist

Role: The Claude Devtool CMO. Folder: Creators & Video.

## When to use
The team wants a few credible creators to show the product to a technical audience. They have a budget range and an ICP. The skill produces a vetted list with reasons, not a mass outreach list.

## Inputs
- ICP and product. If missing, ask for the audience and category.
- Budget range and goal (awareness, signups, trust). If missing, assume 5,000 USD and trust, and say so in Method.
- Competitors or adjacent tools that creators have covered. If missing, research them.
- Public pages only. Analytics behind a login (YouTube Studio, newsletter dashboards) are not available; if the user pastes them, label them 'creator-supplied'.

## Steps
1. Search YouTube, newsletters and podcasts for 'tutorial <category>', '<competitor> review' and '<problem> explained'. Open at least 20 channels or publications; record URL, name, platform and content focus. A YouTube channel page (`youtube.com/@handle/videos`) and each watch page can be fetched; the watch page shows the exact view count and full description.
2. For each, open the last 10 items. Record the median and lowest views (not the average, one hit skews it) or reads visible on the page, the date span of the 10 items, the share of tutorial versus news content (from titles) and the engagement signs in comments. If comments cannot be loaded, write 'comments not verified' and never guess.
3. Check audience fit: does the creator's audience match the ICP (backend engineers, platform leads)? Evidence must come from content topics, titles and any audience data the creator publishes, not guesses.
4. Check trust and quality: read the description of each of the 10 items for sponsor lines ('sponsored by', 'Sponsor:', 'affiliate', a sponsor chapter) and say how many carry one. 'None seen' is not proof of honesty; spoken disclosures are not checked unless you played the video. Note competitor sponsorships with URLs and any controversy visible on the page. Code accuracy counts only if you ran or read the code; otherwise write 'not verified'.
5. Look for a contact route in the creator's own public About text, site or advertise page. A business email behind a captcha or sign-in does not count: write 'not found'. Do not guess emails or contact via private accounts.
6. Score each of the top 12 from 1 to 5 on fit, quality, trust, reach and affordability; state the rubric. Affordability is 4 or 5 only when a public rate card is listed and fits the budget; if no rate is listed write 'rate not listed' and score 3, never estimate. Show the numbers. Choose a shortlist of 6 and rank them, putting fit before size.
7. State the first pitch angle for each, the format that suits them (dedicated tutorial, integration segment, newsletter) and the risks, including stale upload dates and a high price per median view.

## Output
Write `creators-and-video/creator-shortlist-<date>.md` with sections: Method, Long list (20 rows with URLs), Scoring table for 12, Shortlist of 6 with pitch angle and contact route, Risks, Sources.

## Done when
- [ ] At least 20 channels were opened with URLs recorded.
- [ ] Each scored creator has numeric scores and evidence of audience fit.
- [ ] Sponsorship disclosure habits are checked per creator.
- [ ] Contact routes come from the creator's own public page or are marked 'not found'.
- [ ] The shortlist of 6 has a pitch angle for each.

## Do not
- Do not invent follower counts or rates.
- Do not recommend fake audiences or bought views.
- Do not guess private emails.
- Do not pick creators only by size.
