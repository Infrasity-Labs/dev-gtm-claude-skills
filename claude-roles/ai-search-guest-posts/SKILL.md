---
name: ai-search-guest-posts
description: "Finds publications that accept developer guest posts and drafts three pitched article angles with outlines and disclosure. Use when asked for \"guest post ideas\", \"where can we publish\" or \"pitch an article to a dev publication\"."
---

# Guest Posts

Role: The Claude AI Search Lead. Folder: Third-Party Sites.

## When to use
Third-party articles are among the pages models cite. The team has real technical knowledge to share and wants to place educational pieces on publications that accept contributor posts. The goal is useful content, not a link scheme.

## Inputs
- Brief, plus the technical expertise the team genuinely has (for example lock behaviour in schema changes). If missing, ask for two topics they know deeply.
- Target publications from Domain List, or find them: search "write for us" with the category and the language.
- Author name and bio. If missing, mark as to-fill.

## Steps
1. Search the web for "write for us" and "contribute" pages in the category (engineering blogs, newsletters, community publications such as language or database ecosystem sites). Open at least 8 and record URLs.
2. For each, record: audience, status (open, paused or closed, as the page says), article types accepted, submission process, payment or sponsorship status, disclosure and link policy, typical length, and a recent article URL for style (or "not opened"). Reject pay-to-publish sites unless labelled sponsored. Use the page's own words for policy and do not pitch outlets that are paused or closed.
3. Pick the best 3 outlets by audience fit and evidence that their pages are cited by AI engines (use available data or mark unknown).
4. For each outlet, propose one article angle that stands without the product: a problem, a method, data the team owns (only if real), a postmortem. Write a working title, a 3-sentence thesis, and a 6 to 8 point outline.
5. Specify where the product may be mentioned: at most a neutral mention with disclosure where policy allows; list the outlet's link policy.
6. Draft a 90 to 130 word pitch email per outlet that follows its stated process, with disclosure and a sample of prior writing if provided.
7. Provide an editing checklist: facts verified, code tested, claims sourced, and an update plan.

## Output
Write `third-party-sites/guest-posts-<date>.md` with the outlet table `Outlet`, `URL`, `Audience`, `Process URL`, `Policy`, `Fit`, the three article proposals (title, thesis, outline, product mention rule), the three pitches, and the checklist.

## Done when
- [ ] At least 8 outlets were opened and recorded with policy URLs.
- [ ] Three proposals each have a title, thesis and outline that stand without the product.
- [ ] Pitches follow the outlet's stated process and disclose affiliation.
- [ ] Pay-to-publish options are rejected or labelled sponsored.
- [ ] Outline facts requiring evidence are marked for confirmation.

## Do not
- Plan link-swap or private blog network posts.
- Invent author credentials or data.
- Disguise a sponsored placement as editorial.
