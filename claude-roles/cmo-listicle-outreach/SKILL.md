---
name: cmo-listicle-outreach
description: "Builds a target list of 'best tools' and 'alternatives to' articles in your category and drafts honest, disclosed outreach emails asking to be considered. Use when someone says 'get us into listicles', 'outreach for best-of lists' or 'help us get included in comparison articles'."
---

# Listicle Outreach

Role: The Claude Devtool CMO. Folder: AI Search.

## When to use
Citation analysis shows that third-party roundups shape AI and search answers, and the product is absent. The user wants to ask writers for inclusion without spam. Each email must stand on facts the writer can verify.

## Inputs
- Target list from `cmo-citation-gaps`, or a category to search. If missing, search '<category> tools', 'best <category>' and '<competitor> alternatives'.
- Product facts: what it does, pricing, licence, repo and docs links.
- Sender name and real role. If missing, ask; outreach must be from a real person who discloses affiliation.

## Steps
1. Open at least 15 candidate articles. Record URL, title, author, publish or update date, whether the author lists contact details or a submission route, and which tools are included. If a page shows no author, write 'not listed' (never guess a name); if a date is missing, use the page metadata or write 'not verified'.
2. Drop pages older than 24 months unless they rank for the target query, pages that are obviously pay-to-play, pages owned by a competitor, pages with no contact or submission route (a named author alone is not enough), and fixed-scope comparisons that name a set of tools we do not belong to. Record the reason for each drop. A page with a paid sponsor option may stay only if it also has a free editorial route; use only that route.
3. For each kept page, write a one-line 'why we fit' that names a criterion the article uses (for example open source, a database it covers) and says whether we meet it. If we do not meet it, drop the page.
4. Draft one email per page, under 120 words: who you are and your affiliation in line one, the specific article, the 2 facts that make the product relevant, one link to docs or a demo, and a clear offer to give a free account or answer questions. No flattery, no pressure, no fake urgency.
5. Add a second shorter follow-up for 7 days later. Send at most one follow-up and never more.
6. Create a tracker: URL, contact route, date sent, status, reply, outcome. Leave status blank for the user to fill in.
7. Check each draft: affiliation disclosed, claims true to the inputs, no request for a favourable rating.

## Output
Write `ai-search/listicle-outreach-<date>.md` with sections: Target table (kept and dropped with reasons), Why-we-fit lines, Email drafts, Follow-up template, Tracker table, Rules followed.

## Done when
- [ ] At least 15 articles were opened and each target row has a URL, author and date.
- [ ] Dropped targets carry a reason.
- [ ] Every email discloses the sender's affiliation in the first two lines and stays under 120 words.
- [ ] No email asks for a guaranteed placement or rating.
- [ ] The tracker table is included with blank status columns.

## Do not
- Do not send anything; write drafts for the user to send.
- Do not offer payment or free products in exchange for coverage unless the writer's policy allows it and the user decides.
- Do not invent author names or emails.
- Do not spam the same writer with multiple products or pages.
