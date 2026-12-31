---
name: docs-support-themes
description: "Clusters support tickets, chat questions and community threads into docs themes with counts and the page that should have answered each. Use when asked 'what do users keep asking', 'turn tickets into docs fixes' or 'which questions repeat'."
---

# Support Themes

Role: The Claude Docs Lead. Folder: Docs Audit.

## When to use
A support or docs owner has a batch of tickets or Discord, Slack, GitHub discussion questions. They need to know which ones are docs problems versus product bugs, and what to write.

## Inputs
- Ticket text or export. If missing, ask for the last 30 to 90 days and say a smaller sample lowers confidence.
- Docs sitemap or page list, to check whether an answer exists. If missing, read the docs site navigation.
- Product version and release notes if available, to spot version mismatches.

## Steps
1. Number every ticket and strip personal data (names, emails, company, keys). Keep the original wording in a column.
2. Tag each ticket with exactly one primary cause: missing doc, wrong doc, hard-to-find doc, unclear doc, product bug, feature request, user error outside docs.
3. Merge tickets into themes. Name each theme as the user's problem, for example 'cannot run in CI', not the team's category.
4. For each theme check the docs: search the site and nav for the answer, record the URL found or none, and whether the page is correct for the current version. If there is no live site, check the supplied page text, analytics page list, search export and release notes, and name which of them you used.
5. Count tickets per theme and the share of the total. Use the real count; with fewer than 30 tickets show counts only.
6. Write the fix for each theme: new page, correction, link from where users start, error message improvement, or product ticket. Add an owner role and effort S, M or L.
7. Rank themes by count times severity and recommend the first five fixes.

## Output
Write `docs-audit/support-themes-<date>.md` with: sample summary; tagged ticket table; theme table (theme, count, share, answer page or none, cause tag); fix list with effort; items that are product bugs routed out; confidence notes.

## Done when
- [ ] Every ticket is tagged with one primary cause and belongs to a theme.
- [ ] Theme counts add up to the ticket total.
- [ ] Each theme records whether the docs answer exists, with a URL or none.
- [ ] Product bugs and feature requests are separated from docs fixes.
- [ ] Personal data is removed from the report.

## Do not
- Do not label everything a docs problem; some tickets are bugs.
- Do not report percentages for samples too small to support them.
- Do not paste customer identifiers into the report.
