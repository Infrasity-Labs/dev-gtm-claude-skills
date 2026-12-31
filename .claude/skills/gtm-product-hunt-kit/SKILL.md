---
name: gtm-product-hunt-kit
description: "Builds a complete Product Hunt launch kit: tagline options, description, maker comment, gallery plan, hunter and supporter outreach and a launch day runbook, checked against current rules. Use when a founder says \"prepare our Product Hunt launch\", \"write the PH listing\" or \"should we launch on Product Hunt\"."
---

# Product Hunt Kit

Role: The Claude GTM Co-founder. Folder: Launch.

## When to use
The founder has decided, or is deciding, to launch a release on Product Hunt. Developer tools do not always fit the audience, so the kit also helps decide whether to proceed.

## Inputs
- Product brief and launch story (and gtm-launch-plan output). If missing, ask for the headline feature and the audience.
- Existing network that will honestly support: users, customers, community. If missing, assume small and size expectations accordingly.
- Assets that exist: logo, screenshots, video. If missing, list what must be created.

## Steps
1. Open Product Hunt's current launch guide pages (producthunt.com/launch and its sub-pages such as preparing-for-launch and how-product-hunt-works) and record the URLs. If the site blocks you with a 403 or bot check, open the Wayback Machine copy (web.archive.org/web/2026/<url>) and record that URL and the capture date. Note the character limits for tagline and description, rules on asking for votes, and the gallery requirements.
2. Decide fit: open 5 recent launches of developer tools on Product Hunt (the feed at producthunt.com/feed?category=developer-tools works when product pages are blocked), record their URL, name, tagline and date, and any visibility signal you can actually see (comments, topic; otherwise say not visible). Then write a go or no-go with reasoning; for dev tools consider whether Product Hunt reaches your ICP or serves as brand and backlink value.
3. Write 5 tagline options (within the limit), a description, the topics and the pricing and links field values.
4. Write the maker comment (150 to 250 words): who you are, why you built it, what is new in this release, one question to the community, and the offer for the community (for example a free pilot or a discount code that you actually honour).
5. Plan the gallery: 5 to 6 images or a video with the order and the text on each (the problem, the first command, the shadow run output, the pricing, the proof), and a 60 to 90 second demo script.
6. Write the supporter outreach: personal messages to people who genuinely use or like the product, asking them to try it and leave an honest comment if they wish, never asking for upvotes in exchange or in mass; disclose any relationship.
7. Write the launch day runbook: posting time, hourly monitoring, response templates for comments (thanks, bug, feature request, comparison), and the cross-posting plan to your own channels.
8. Write the after-launch tasks: thank-you messages, converting commenters into design partner conversations, and the review metrics.

## Output
Write `launch/product-hunt-kit-<date>.md` with the rules and URLs, the fit decision, listing fields, maker comment, gallery plan, demo script, supporter outreach, runbook and after-launch tasks.

## Done when
- [ ] Rules and limits come from an opened Product Hunt page with its URL.
- [ ] The fit decision cites at least 5 opened launches and ends in go or no-go.
- [ ] Listing fields respect the stated limits.
- [ ] The maker comment includes a question and a real community offer.
- [ ] Supporter outreach discloses relationships and asks for no votes.

## Do not
- Buy votes, use vote rings or fake accounts.
- Mass message strangers asking for upvotes.
- Promise a discount that is not available.
- Copy another maker's listing.
