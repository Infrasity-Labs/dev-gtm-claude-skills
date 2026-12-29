---
name: creators-newsletter-ads
description: "Prepares a newsletter sponsorship: picks the slot type, writes the ad copy in the newsletter's style, and sets tracking and checks. Use when someone says 'buy a newsletter ad', 'write the sponsor blurb', or 'what should the newsletter slot say'."
---

# Newsletter Ads

Role: The Claude Creator Manager. Folder: Formats.

## When to use
A developer newsletter or Substack has a sponsor slot. The manager must choose between a classified-style blurb, a primary sponsor or a dedicated send, then write copy that fits the newsletter's voice and gets measured clicks.

## Inputs
- Newsletter URL and media kit or rate page (with self-reported open rates).
- Offer and landing page; product brief.
- Budget; a campaign date window. Ask if missing.
- Past issues (open at least four).

## Steps
1. Open the latest four issues and read how sponsors appear: position, length, tone, link style, and whether they are labelled. Record the URLs, the slot types you see and any sponsor label wording (for example "sponsor" or "classifieds").
2. Read the media kit or rate page, or ask for: subscriber count, open and click rates per sponsor slot, audience job mix, price per slot, copy deadline, cancellation terms and a recent slot result. Mark all as self-reported. Ask for screenshots from the email platform. Where the kit gives no click rate, write "not provided" and do not invent one.
3. Compute cost per thousand opens as price divided by (subscribers x open rate / 1000). Compute expected clicks as opens x click rate. If the newsletter gave no click rate, show a clearly labelled assumption range (for example 1, 2 and 3 percent of opens) and the resulting cost per click. Mark every result as an estimate.
4. Pick the slot: primary for a launch announcement, classified or secondary for steady tests. State the reason with the budget and what the unit allows (character limits from the kit).
5. Write the copy in the newsletter's pattern, within the unit limits you found or stated ones (for example a headline of up to 8 words, 60 to 90 words of body, one link, and a clear offer). Write two variants and say which angle each tests. Show the word or character count.
6. Request a unique tracked link per slot and a booking confirmation with the date, copy deadline and make-good policy if the send slips.
7. Plan follow-up: ask the publisher for click and open data after 3 days and 14 days; plan the reply to any subscribers that respond.

## Output
File `formats/newsletter-ad-<newsletter>-<date>.md`: issue review with URLs, metrics request, cost calculation, slot recommendation, two copy variants, booking checklist, tracking plan.

## Done when
- [ ] At least four past issues were opened and sponsor patterns summarised with URLs.
- [ ] Cost per thousand opens and expected clicks are computed with self-reported inputs labelled.
- [ ] Two copy variants follow the newsletter's own style within stated limits.
- [ ] A unique tracked link and a data request are in the plan.
- [ ] The slot choice has a reason.

## Do not
- Do not buy without seeing at least one prior issue of the newsletter.
- Do not accept an unlabelled advert.
- Do not use deceptive subject-line text.
- Do not say a sponsor slot is sold, booked or contacted when it was only researched.
