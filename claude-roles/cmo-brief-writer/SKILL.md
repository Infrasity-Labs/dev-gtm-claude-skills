---
name: cmo-brief-writer
description: "Writes a creator brief for a sponsored video or post: goal, audience, required points, creative freedom, disclosure, deliverables, review process, usage rights and measurement. Use when someone says 'write a brief for this creator', 'sponsorship brief' or 'what do we send the YouTuber'."
---

# Brief Writer

Role: The Claude Devtool CMO. Folder: Creators & Video.

## When to use
A creator has been shortlisted or has replied, and the team must give them something clear. A good brief protects the creator's independence and their audience's trust, while telling them exactly what the product must show.

## Inputs
- Creator or shortlist entry (from `cmo-creator-shortlist`) with their usual format. If missing, ask for the channel URL and format.
- Product facts, ICP and the one thing viewers should do after.
- Budget, timeline and usage rights wanted. If missing, state defaults: 30 days, link in description, no exclusivity.
- A named engineer for technical questions. If missing, leave a marked blank and label the brief 'not ready to send'.

## Steps
1. Open the creator's last 5 sponsored videos or posts (use their disclosure label to find them) and record URLs. Note how they integrate sponsors, where, and the length. Also open their sponsorship page, FAQ or media kit if one exists; their published terms (control, link placement, payment, usage rights, lead time) override this template, and the brief must say where it follows them.
2. Define the goal as one action and one measure: for example 'viewers run the quickstart' measured by a tracked link and docs visits.
3. Write the audience paragraph: who the viewers are, what they already know, and what problem the product addresses for them.
4. List the must-haves (maximum 4): facts that must be correct (name, licence, pricing, supported databases) and one thing that must be shown on screen. Everything else is the creator's choice; say so explicitly. If the creator's terms forbid sponsor influence, word the on-screen item as a request they may decline.
5. Write the required disclosure line in the language of the platform's rules and applicable advertising rules (for example the FTC endorsement guidance; open the page and record its URL). The creator must be free to give honest opinions, including criticism.
6. Specify the deliverable: format, length, due dates or day offsets for outline, draft and publication (a script and a cut count as outline and draft); number of edit rounds; link and tracking code; access to the product (free licence, a call with an engineer). If the real tracking URL cannot exist yet (placeholder or unreleased product), give a template and say it must be created before sending. Check the dates against the creator's stated lead time.
7. Add the commercial terms section using the actual quote if present: fee, payment timing, usage rights, exclusivity, kill fee. If no quote is given, list the items to negotiate; a price the creator publishes may appear as 'listed price, not a quote' with its URL. Never invent amounts.
8. Add a fact sheet appendix (one page) and the technical contact. If either is missing, put 'NOT READY TO SEND' at the top.

## Output
Write `creators-and-video/creator-brief-<date>.md` with sections: Goal and measure, Audience, Must-haves and creative freedom, Disclosure, Deliverables and timeline, Access, Commercial terms to confirm, Fact sheet, Contacts, Sources.

## Done when
- [ ] The brief states one goal with one measurable action.
- [ ] Must-haves are at most 4 and creative freedom is stated.
- [ ] A disclosure requirement is included with the rule source URL.
- [ ] The timeline has dates or day offsets for outline, draft and publish.
- [ ] Commercial terms use given figures or list the items to negotiate; no invented amounts.
- [ ] A technical contact is named, or the brief is marked 'NOT READY TO SEND'.

## Do not
- Do not script the creator's opinion or require only positive statements.
- Do not ask the creator to hide the sponsorship.
- Do not invent fees or usage terms.
- Do not send the brief without a technical contact.
