---
name: launch-launch-page
description: "Writes the copy and structure for a dedicated launch landing page: hero, demo, proof, how to start, FAQ and tracking. Use when the user says \"build the launch page\", \"landing page for 1.0\" or \"what should the page people land on say\"."
---

# Launch Page

Role: The Claude Launch Lead. Folder: Website.

## When to use
All channels will send traffic to one URL and the current home page is general. A launch page makes the new thing obvious in five seconds, offers one action and can be measured by source. The user gets copy and a page spec a developer can build in a day.

## Inputs
- The news, headline and demo story. If no headline, draft three.
- Existing site and pricing, to keep consistency. If the URL is given, open it and note the current hero.
- Assets: video, screenshots, quotes. If none, mark placeholders as "asset needed" with the capture instruction.
- The single goal from the launch brief (for example run the quickstart).

## Steps
1. Open the current home page and the pricing page, and two competitor launch pages; record URLs. Note the current hero, the primary button and the page weight problems visible. If your own site is not reachable, write "not verified" and use the supplied brief instead. Do not describe competitors beyond what you read.
2. Write the hero: headline (12 words or fewer), subhead (25 words or fewer), one primary button tied to the goal and one secondary (docs or repo), and a visual spec (demo video or command output). The primary button text is a verb phrase and the install command appears within the first screen.
3. Write the section list in order: the problem, the demo, how it works in three steps, proof (only supplied numbers and permitted quotes), who it is for, what is shipping and what is beta, pricing summary linking to the pricing page, a FAQ of five entries, a final call to action.
4. Write the section copy in full. Keep paragraphs to three lines and use code blocks for commands; each command must be a real one from the docs, checked against the quickstart. If the docs are not available, write the command as `<confirm from docs: install>` style placeholders named after the documented steps (install, init, write migration, run) and never invent flags.
5. Specify the technical needs: page URL slug, title tag (60 characters or fewer), meta description (155 or fewer), Open Graph image, mobile layout, performance targets such as a page that loads in under 3 seconds (checked with a real test on the existing site if possible), analytics events for each button and the UTM handling.
6. Write the variant plan: which sources link to which URL with a UTM (producthunt, hackernews, x, linkedin, email, creators) and an optional greeting line per source only if the user wants it; never fake a "welcome from X" claim.
7. Add the pre-launch checklist: links work, form tested, analytics fires, page reviewed on mobile, copy proofed, and a rollback to the old home page.

## Output
One file `website/launch-page-<date>.md` with: Current page notes (URLs), Hero copy and visual spec, Section list with full copy, Technical spec (slug, title, meta, OG, events), UTM plan, Pre-launch checklist.

## Done when
- [ ] The hero has a headline of 12 words or fewer, a subhead and one primary action matching the goal.
- [ ] All sections have written copy and every command shown matches the documented quickstart or is marked "confirm from docs".
- [ ] The technical spec has title, meta description limits and analytics events.
- [ ] A UTM table maps each source to a URL.
- [ ] Proof appears only from supplied numbers or permitted quotes.

## Do not
- Do not invent logos, testimonials or counts.
- Do not add a second competing primary action.
- Do not claim a feature that is not shipping.
- Do not leave the page without analytics.
