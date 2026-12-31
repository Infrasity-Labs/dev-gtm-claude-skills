---
name: launch-screenshot-list
description: "Produces a shot list of the screenshots, gifs and graphics a developer launch needs, with exact captures, sizes and alt text per platform. Use when the user asks \"what screenshots do we need\", \"gallery for Product Hunt\" or \"asset checklist for images\"."
---

# Screenshot List

Role: The Claude Launch Lead. Folder: Assets.

## When to use
The team needs images for the Product Hunt gallery, README, blog, social cards and press kit, and wants to capture them once. The output is a checklist a designer or founder can execute in an afternoon, each item reproducible.

## Inputs
- Product, new feature and demo story. If the UI or CLI is not available, write the capture instructions with "to be captured" status rather than fake images.
- Channels in the launch plan, to know which sizes are needed. If missing, assume Product Hunt, GitHub README, blog, X and LinkedIn.
- Brand assets: logo, colors, fonts. If missing, ask once or use plain dark and light themes.

## Steps
1. Open the current image specification pages for each channel (Product Hunt gallery, GitHub social preview, Open Graph, X and LinkedIn images). Record each URL and the dimensions, file size limits and formats you read. If a help page is blocked (some return HTTP 403), try the platform's developer docs; if no opened page states a value, write "not verified" for it.
2. List the required images: a thumbnail and logo, a hero shot of the new feature, 4 to 6 gallery images telling the story in order (problem, command, output, result, config, pricing or deploy), one architecture or flow diagram, one comparison table graphic only if every row can be sourced, and the social card.
3. For each image write: filename, channel, size, exactly what to capture (command, file, window, data), the caption or headline text of 8 words or fewer, alt text of 125 characters or fewer, and status. Take the size from step 1; if step 1 has none, write "not verified" or label it "own design choice", never a remembered spec.
4. Write capture standards: terminal theme and font size, window size, no personal data, no real customer names or secrets, consistent frame and device mockup rules, light and dark variants.
5. Add a redaction check: one checklist applied to every image (tokens, emails, hostnames, internal URLs, other people), plus a note for any image with a specific risk, such as real output, config files or recordings.
6. Sequence the gallery so the first image carries the message alone, since many viewers see only one.
7. Give due dates relative to launch (all captured at launch minus 10, reviewed at minus 7) and an owner per image.

## Output
One file `assets/screenshot-list-<date>.md` with: Channel specs with URLs, Image table (filename, channel, size, capture instructions, caption, alt text, owner, due, status), Capture standards, Redaction checklist, Gallery order.

## Done when
- [ ] Channel specs were read from opened pages and listed with URLs, or marked not verified.
- [ ] Every image row has size, exact capture instructions, caption and alt text of 125 characters or fewer.
- [ ] The Product Hunt gallery has an explicit order and the first image works alone.
- [ ] A redaction checklist exists and each image has an owner and due date.

## Do not
- Do not generate or describe fake product UI as if it were real.
- Do not include customer logos without written permission.
- Do not omit alt text.
- Do not specify a size from memory without checking the page.
