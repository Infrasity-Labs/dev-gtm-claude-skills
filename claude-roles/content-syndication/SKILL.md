---
name: content-syndication
description: "Plans where and how to republish or adapt a post on third-party platforms without hurting search rankings, with canonical tags and platform rules. Use when asked \"should we syndicate this on dev.to\", \"cross-post to Medium or Hashnode\" or \"set canonical URLs\"."
---

# Syndication

Role: The Claude Content Engineer. Folder: Distribution.

## When to use
A post is published on the main site and the team wants more reach through developer platforms. Done wrong, syndication can outrank the original or breach platform rules. This skill plans and drafts; it never publishes.

## Inputs
- The post URL and its publish date.
- Candidate platforms. If missing, check DEV, Hashnode, Medium, and relevant community blogs.
- Whether the site supports canonical tags and RSS. If unknown, open the page source and check. If the page cannot be opened (draft, staging), say so and mark indexing and canonical status "not verified".

## Steps
1. Confirm the original is indexed: search for the exact title in quotes and note whether the original page appears. If it does not, or the URL is not reachable, write "not verified" and make every syndication date conditional on a human confirming indexing (for example in Search Console URL inspection).
2. For each platform open its current guidelines, terms or help pages. Record the URL, its canonical or import feature, the promotion or content policy (quote the key line), and any publisher rules. If the official page cannot be opened, use the platform's own blog and label it so.
3. Decide per platform: republish in full with canonical, publish a modified version with a link back, or skip. Prefer a shorter rewrite where the platform has the same audience as the site. Check Google's canonical guidance (https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and say that a canonical is a signal, not a command.
4. Write platform-specific adaptations: title, intro, tag choices, and an opening note with the original source link and the author's affiliation. Keep code and links intact and remove site-only widgets.
5. Set the canonical URL to the original wherever the platform supports it. Write the exact field or menu path, and a verification step per platform (view page source and find `rel="canonical"`). Mark these "not run" because nothing is published.
6. Plan timing: original first, copies after the original is indexed, staggered by platform. Add a log template with platform, URL, date, canonical set and verified.
7. Define a check at 30 days: whether any copy outranks the original for the target query, and the action if it does (fix canonical, shorten the copy, or unpublish it).

## Output
Write `distribution/syndication-<date>.md` with the platform table (name, policy URL, canonical support, decision), adaptation drafts, timing schedule, the log template and the 30-day check.

## Done when
- [ ] Each platform decision cites an opened guidelines URL.
- [ ] Canonical handling is stated and verification steps are given per platform.
- [ ] The schedule places the original before copies and after indexing.
- [ ] Adapted versions disclose the original source and affiliation.
- [ ] A 30-day ranking check with an action is defined.

## Do not
- Do not publish identical copies without canonical links.
- Do not break platform rules on promotion.
- Do not assume canonical works on a platform without reading its docs.
- Do not syndicate before the original is live and indexed.
- Do not report a canonical as verified when you only planned the check.
