---
name: docs-gap-finder
description: "Produces a ranked docs gap report by comparing what developers need to do (jobs, errors, integrations) with the pages that exist. Use when someone says 'what is missing from our docs', 'audit our docs' or 'why do people stall before hello world'."
---

# Gap Finder

Role: The Claude Docs Lead. Folder: Docs Audit.

## When to use
A docs lead or founder suspects the docs miss whole topics, not just typos. They have a docs site or repo plus some signals (tickets, search queries, competitor docs). The goal is a prioritised list of missing or weak pages, each with evidence.

## Inputs
- Docs source: repo path, sitemap URL or a pasted page list. If missing, ask for the docs URL and read its sitemap or navigation.
- Product brief: what the product does, who uses it, supported platforms.
- Demand signals, any of: support tickets, search queries, analytics, sales questions. If none exist, state that gaps are judged from the user journey and competitor docs only.
- Two or three competitor docs sites. If none given, take the competitors named in the brief.

## Steps
1. Inventory the docs: list every page with URL, title, type (quickstart, how-to, concept, reference, troubleshooting) and last-updated date if shown. Save as a table. If there is no live site, build the inventory from the page list in the analytics file, infer type from the URL, write 'not available' for dates, and say the inventory is partial.
2. Write the job list: 12 to 20 jobs a new user must do, in order (install, connect, first run, CI, rollback, upgrade, secure, scale, troubleshoot). Base it on the brief, not on the current nav.
3. Map each job to a page. Mark each job: covered, thin (page exists but missing steps, code or errors), contradicted (two pages disagree) or missing.
4. Open the docs of the named competitors with web search or fetch. Note which jobs they cover that you do not. Record the URL of every page opened.
5. Add demand evidence per gap: count tickets, search queries and feedback comments that mention it. Quote the raw wording, never paraphrase counts you did not compute.
6. Score each gap: impact (how many users hit it, 1-3) times severity (blocks first success = 3, slows = 2, cosmetic = 1). Sort descending.
7. For the top 5 gaps write a brief: page to create or fix, reader, the one task it must teach, evidence, effort (S, M, L).

## Output
Write `docs-audit/gap-finder-<date>.md` with: Scope and sources opened; Page inventory table; Job-to-page coverage table; Ranked gap table (gap, status, evidence, impact, severity, score); Top 5 gap briefs; Competitor URLs opened; Not verified list.

## Done when
- [ ] Every job in the list has a status of covered, thin, contradicted or missing, with a page URL or the word none.
- [ ] Every ranked gap cites at least one piece of evidence (ticket, query, feedback or competitor URL) or is labelled judgment only.
- [ ] Top 5 briefs each name the page, the reader and the single task it teaches.
- [ ] Competitor claims cite URLs that were opened during the run.

## Do not
- Do not list generic gaps such as 'improve clarity' with no page and no evidence.
- Do not describe competitor docs from memory.
- Do not invent traffic or ticket counts; compute them from the supplied files or write not available.
