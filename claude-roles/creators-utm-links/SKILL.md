---
name: creators-utm-links
description: "Creates a consistent UTM link scheme per creator, format and placement, with a naming standard, a link table and a test log. Use when someone asks 'make tracking links for creators', 'UTM naming', or 'how do we tell which video sent signups'."
---

# UTM Links

Role: The Claude Creator Manager. Folder: Tracking.

## When to use
Creator deals are being signed and the manager needs one clean link for every placement before publication. Without a naming standard, analytics will mix sources and attribution fails.

## Inputs
- Landing page URL.
- Creator list and placements: description, pinned comment, newsletter slot, bio link.
- Analytics tool in use (GA4, PostHog, product database). Ask which one if unknown.
- Existing UTM conventions, if any.

## Steps
1. Define the standard: utm_source is the platform or publisher (youtube, newsletter name), utm_medium is creator, utm_campaign is the deal or launch, utm_content is the placement (desc, pinned, slot1), utm_term is the creator handle. Use lowercase, hyphens, no spaces.
2. Create a link table with one row per placement: creator, placement, full URL with parameters and the shortened version if a shortener is available. Do not shorten with an anonymous service; use the company's own.
3. Check whether the landing page preserves parameters across redirects and sign-up. Open each link and record the final URL; fix or report if parameters are dropped.
4. Verify that the analytics tool receives the parameters by loading one link in a test browser and checking real-time or event data, or ask the user to do so and report back. If you cannot test, say untested.
5. Decide whether signups carry the UTM through to the database. If not, list what must be stored at signup: first-touch source, campaign and content.
6. Write the creator-facing instruction: which link goes where, one link per placement and never edited.
7. Add a change log rule: if a link changes, log the date and the old and new versions.

## Output
File `tracking/utm-links-<date>.md`: naming standard, link table, redirect test results with final URLs, analytics verification status, signup storage notes, creator instructions, change log.

## Done when
- [ ] Naming standard is stated and all links follow it.
- [ ] The table has one link per creator placement.
- [ ] Each link was opened and its final URL recorded, or marked untested.
- [ ] Signup-level storage of the source is addressed.
- [ ] Creator instructions are included.

## Do not
- Do not use capital letters or spaces in values.
- Do not reuse a link for two creators.
- Do not collect personal data in URL parameters.
