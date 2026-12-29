---
name: growth-ad-copy
description: "Writes paid ad copy sets for developer audiences: search ads, LinkedIn and Reddit or newsletter placements, with angles, character-limit checks and policy notes. Use when asked for \"ad copy\", \"write Google ads for us\" or \"LinkedIn ad variants\"."
---

# Ad Copy

Role: The Claude Head of Growth. Folder: Paid.

## When to use
A team is starting or refreshing paid acquisition for a developer tool. Developers distrust hype, so copy must be specific, and each platform has format limits and ad policies that need checking.

## Inputs
- Product brief, offer and landing page. Missing: ask for the landing page URL and the offer (open source install, trial, pilot).
- Target keywords or audience. Missing: derive keywords from the brief and competitors.
- Platforms planned and budget. Missing: assume Google Search and one social placement.

## Steps
1. Open the current advertiser policy and format specs for each platform you will write for (Google Ads responsive search ad limits, LinkedIn single image ad limits, Reddit ad format limits). Record URLs and the date; use the limits stated there, not memory. If a page will not render (some help centres need JavaScript), write the limit as not verified, keep the copy short of the usual limits and do not cite a search summary as the source. Also check competitor trademark rules for keyword use.
2. Look for 5 to 10 live ads or search results for the target keywords to see the competing angles. Record URLs, quote only what is visible, and note which angles are crowded. Live ads often cannot be opened without an ad platform session; then say no live ads were observed and use the competitors' own landing pages as the evidence, never ad text from memory.
3. Define 4 angles from the product and audience: the pain (locks and failed deploys), the proof (shadow run shows lock risk before applying), the cost of switching, the open source trust angle. Tie each angle to one verifiable product fact.
4. For Google Search write 15 headlines and 4 descriptions within the stated character limits; verify counts in a table. Include keyword inclusion, one proof headline, one CTA headline.
5. For social placements write 3 variants per angle: primary text, headline and CTA, within limits. Match the audience (platform leads versus engineers) and avoid job-title call-outs that break policy.
6. Add negative keywords and exclusions (jobs, free templates, unrelated tools) and a policy check list: no unverified claims, no competitor trademarks in ad text unless allowed.
7. Pair each ad with a landing page message match: the page headline must echo the angle. Flag mismatches.
8. Return the copy sets and the test plan (one variable at a time).

## Output
Write `paid/ad-copy-<date>.md` with: Sources opened (specs, policies, competitor ads); Angles with the product fact for each; Google headline and description table with counts; Social variants with counts; Negative keywords; Policy and message-match checks; Test plan.

## Done when
- [ ] Format limits come from opened platform pages with URLs (or are marked not verified), and every headline and description has a character count within the limit.
- [ ] Each angle is tied to a verifiable product fact from the inputs.
- [ ] Negative keywords and a policy checklist are included.
- [ ] Each ad set has a landing page message match note.
- [ ] Competitor messaging is cited by the URL of pages opened (live ad text where it could be seen, otherwise the landing pages), and none is described from memory.

## Do not
- Do not make performance, security or speed claims that are not in the inputs.
- Do not use competitor names in ad text without checking policy.
- Do not exceed platform limits.
- Do not write copy that targets by sensitive attributes.
