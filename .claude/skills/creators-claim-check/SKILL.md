---
name: creators-claim-check
description: "Extracts every factual or comparative claim from a creator's script or video and checks each against product docs and public sources, marking supported, wrong, or unverifiable. Use when asked 'fact check this script', 'are these claims true', or 'check what they say about competitors'."
---

# Claim Check

Role: The Claude Creator Manager. Folder: Scripts.

## When to use
A script, transcript or published video contains statements about performance, features, pricing or competitors. A wrong claim creates legal and trust problems for both the creator and the company.

## Inputs
- Script, transcript or video URL. Required.
- Product docs and facts.
- Competitor names for comparison checks, researched fresh.
- Whether it is pre-publication or already live; the latter needs a correction plan.

## Steps
1. Read the text and extract every claim in a numbered list: feature statements, numbers, comparisons, superlatives ('fastest', 'only'), pricing, security and compliance statements.
2. Classify each claim as product fact, competitor fact, performance claim, opinion or demonstration. Leave opinions alone.
3. Check product facts against the docs and by running the command where possible. Record the doc URL or the command output. If the product or command cannot be run in this session, write 'not run' and cite the docs only.
4. For competitor claims, open the competitor's current documentation or pricing page, record the URL and date and compare. If the page does not confirm the claim, mark it unverified.
5. For performance claims, demand a source: a benchmark, test setup or customer data. Without one, mark it unsupported and propose safer wording such as 'in our test with X'.
6. Mark each claim as supported, wrong, outdated, unsupported, unverified or opinion. Give replacement wording for wrong, outdated or unsupported ones.
7. If the video is live, write the correction plan: a pinned comment, a description edit or a quick re-upload, and who asks the creator.

## Output
File `scripts/claim-check-<date>.md`: numbered claims table (claim, type, status, evidence URL, suggested wording), summary counts, high-risk list, correction plan if live.

## Done when
- [ ] Every factual claim in the text is listed and numbered.
- [ ] Each status is backed by a URL or command output, or marked unverified.
- [ ] Wrong and unsupported claims have replacement wording.
- [ ] Competitor checks cite pages with the date opened.
- [ ] Summary counts per status are shown.

## Do not
- Do not accept a claim because it sounds plausible.
- Do not check competitors from memory.
- Do not call a creator's opinion false.
