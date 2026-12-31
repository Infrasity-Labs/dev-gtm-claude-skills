---
name: creators-site-embeds
description: "Plans and writes the placement of creator videos on the website and docs, with embed spots, surrounding copy, schema markup notes and consent checks. Use when someone says 'put the creator video on our site', 'embed the video in docs', or 'add social proof from creators'."
---

# Site Embeds

Role: The Claude Creator Manager. Folder: Repurposing.

## When to use
A creator video is live and permitted for reuse. The manager wants to use it on the landing page, the docs quickstart, or a launch post, increasing trust and giving visitors a faster way to learn.

## Inputs
- Video URL, title, and creator consent for embedding and quoting. Required.
- Pages in play: landing page, quickstart, blog, pricing.
- Site stack and analytics. Ask if unknown.
- Page performance data from the brief (docs visits and signups), if any.

## Steps
1. Confirm in writing that the creator agrees to the embed and the use of quotes, and that the contract allows it. Record the source. If consent is missing, mark the plan HOLD - do not publish, and list the consent request as the first action.
2. Pick spots by intent: quickstart (to shorten the 25 minute first run with a visual guide), landing page (proof), pricing or comparison page (objection handling). List the pages you opened to check where the video fits.
3. Write the copy around each embed: a heading, a one-line promise, the creator credit with link, and the disclosure that it was sponsored where relevant, and a text link for the same video.
4. Use the platform's privacy-friendly embed option, lazy-loading and a poster image to protect page speed; test the page with a performance checker and record the numbers before and after. If no checker can be run (for example the API is rate limited), write "not run" and the exact checks planned, never invented scores.
5. Add VideoObject schema markup details when the video is hosted on the page, and note that third party embed pages may not give you the rich result; check the search engine's current docs and record the URL.
6. Add the transcript or a summary under the video for accessibility and search, with the creator's approval.
7. Define measures: play rate, scroll to the video, assisted signups, and page speed; decide a review date.

## Output
File `repurposing/site-embeds-<date>.md`: consent record, placement table by page, copy blocks, technical notes with URLs, transcript plan, measures.

## Done when
- [ ] Consent for embedding and quoting is recorded with its source.
- [ ] Each embed has a page, a reason, heading and credit copy.
- [ ] Page speed checks are planned with before and after numbers.
- [ ] The transcript and accessibility plan is present.
- [ ] Schema notes cite a page that was opened.

## Do not
- Do not autoplay with sound.
- Do not alter a creator quote.
- Do not remove the sponsor note from the embedded context.
