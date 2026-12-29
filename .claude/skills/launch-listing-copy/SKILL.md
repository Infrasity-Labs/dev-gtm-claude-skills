---
name: launch-listing-copy
description: "Writes the Product Hunt listing: name, tagline, description, topics, first comment hook, gallery order and links, within current field limits. Use when the user says \"write our Product Hunt listing\", \"PH tagline options\" or \"prep the Product Hunt page\"."
---

# Listing Copy

Role: The Claude Launch Lead. Folder: Product Hunt.

## When to use
The team will launch on Product Hunt and needs the listing ready for scheduling. The listing is judged in seconds: tagline, thumbnail and first gallery image. Field limits and rules change, so they must be read from the current Product Hunt pages.

## Inputs
- Launch brief, headline options and product facts. If none, ask for the one-sentence news.
- Asset list: logo, gallery images, video (see Screenshot List and Video Script). If there is no list, propose file names and label every asset "planned, not yet made".
- Link targets: website, repo, docs, and whether a special offer exists. If an offer is mentioned, require terms in writing. If none is mentioned, state "no offer" and do not invent one.

## Steps
1. Open the Product Hunt Help Center launch guide articles on building the product page, promoting a launch and picking a date (collection `help.producthunt.com/en/collections/19793093-launch-guide`), and the page for a recent launch in a comparable developer category. The `producthunt.com` site itself often answers 403 to automated reads: use the help.producthunt.com pages, then an archive.org copy of the launch page, and record which method you used. Record URLs. Write down the current limits for name, tagline, description, first comment, logo, gallery images, tags and promo code, and any rule on asking for upvotes, offers or links.
2. Write the name field exactly as the product is known, and 10 tagline options within the tagline limit you recorded. Each states what it does for whom; none use "the best", "revolutionary" or "AI-powered" unless exact.
3. Choose the three best taglines using the clarity test: a developer outside your team should say what it is after reading only that line. Show which you recommend.
4. Write the description to the limit: sentence one is what it is, then the new thing, then who it is for, then one link-worthy proof, only if the user supplied it. No emojis in the description unless the user asks.
5. Pick up to 3 launch tags from the tags actually available. Read the Product Hunt topic pages (for example Database and Developer Tools) and two similar launches to see how they were tagged, with URLs. If an archive copy does not show a launch's tags, say "tags of that launch not verified" and justify yours from the topic pages only.
6. Order the gallery: first image carries the message alone, then problem, command, result, pricing or install. Reference file names from the screenshot list and write caption text for each.
7. Prepare the link and disclosure details: UTM-tagged URL for the launch (for example `utm_source=producthunt`), the makers named (each with a personal account, as company accounts cannot post), any offer and its terms stated plainly, and a check that nothing asks for votes in a manner the rules forbid.

## Output
One file `product-hunt/listing-copy-<date>.md` with: Rules and limits read (URLs), Name, Tagline options with test result and recommendation, Description, Topics, Gallery order with captions, Links and UTM, Makers, Compliance checklist.

## Done when
- [ ] Field limits were read from opened Product Hunt pages and are listed with URLs, or marked not verified.
- [ ] Ten tagline options are present with one clearly recommended and all fit the stated limit.
- [ ] The description fits its limit and starts with what the product is.
- [ ] The gallery has an order with captions mapped to named assets.
- [ ] The compliance checklist covers vote asking and offers per the current rules.

## Do not
- Do not recall limits from memory without checking.
- Do not claim "number one" or ranking before it happens.
- Do not offer fake testimonials or paid votes.
- Do not hide that the makers are the product team.
