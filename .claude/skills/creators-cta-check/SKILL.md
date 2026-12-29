---
name: creators-cta-check
description: "Audits the call to action in a creator script or published video for clarity, link placement, offer, tracking and friction, and writes better options. Use when someone asks 'is the CTA clear', 'where should the link go', or 'why did nobody click'."
---

# CTA Check

Role: The Claude Creator Manager. Folder: Scripts.

## When to use
A script or a live video has a closing ask that is vague ('check it out') or hard to follow. The manager wants one specific next step that suits the viewer and works with tracking.

## Inputs
- Script, transcript or live video URL. Required.
- Offer details: free open source install, trial, pilot at 600 USD flat, promo code. Ask which one to push if more than one.
- Tracking links and codes in use (see the tracking folder). If none exist, flag it.
- Creator's habit for links: description, pinned comment, card, QR or on-screen URL.

## Steps
1. Locate every ask in the script or video: spoken CTA, on-screen text, description link, pinned comment and end card. Note the timestamps.
2. Check that the CTA names one action, one destination and one reason, for example 'run the install command from this page and migrate a staging database (the docs quickstart length today)'. Never state a time the docs do not support.
3. Check match to the funnel: the landing page should match what was promised; open it, note load and first-step clarity, and check the quickstart length stated.
4. Verify the link: it must be the tracked link, work on mobile, and not be buried under 15 other links. Open it and record the final URL after redirects. If the product link is not live yet, say so, open the real links the creator uses instead, and mark the product link 'not opened'. Mobile behaviour that was not tested must be labelled 'not tested'.
5. Check the placement mix: spoken once at the sponsor segment and at the end, pinned comment with the same link, and the description's first line.
6. Write three alternate CTAs of different intensity: soft (read the docs), medium (install and try), strong (book a pilot), each with the exact words and the matching destination.
7. Recommend one and explain it using the viewer's stage of awareness.

## Output
File `scripts/cta-check-<date>.md`: CTA inventory with timestamps, checklist results, link test results with final URL, three alternatives, and one recommendation.

## Done when
- [ ] Every CTA touchpoint is listed with timestamp or location.
- [ ] Each CTA is checked for one action, one destination, one reason.
- [ ] The destination link was opened and its final URL recorded.
- [ ] Three alternatives of different intensity are provided.
- [ ] One recommended CTA is chosen with a reason.

## Do not
- Do not stack more than one main ask.
- Do not use untracked links when tracked ones exist.
- Do not promise a discount or offer that is not approved.
