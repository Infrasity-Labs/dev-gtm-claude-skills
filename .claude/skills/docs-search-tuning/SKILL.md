---
name: docs-search-tuning
description: "Tunes docs search with synonyms, title and keyword fixes, ranking rules and a before and after query test. Use when asked 'improve docs search', 'search returns nothing' or 'add synonyms to Algolia'."
---

# Search Tuning

Role: The Claude Docs Lead. Folder: Structure.

## When to use
Search logs or tickets show that readers cannot find existing pages. The owner has a search provider config or can change titles and front matter.

## Inputs
- Search queries and results. If missing, ask for a 30-day export or test with queries from tickets.
- Provider and config (Algolia DocSearch, Pagefind, Typesense, Mintlify, Lunr). If unknown, state the generic changes and name the config fields needed.
- Page list with titles and descriptions.

## Steps
1. Build a test set of 30 queries: top volume, zero result and ticket phrases. Record the before result for each. On a live site, run the query and note the top 3 URLs. If the site cannot be reached, use the export columns (searches, clicks, zero_results) as the before result and write "top 3 not captured". Ticket phrases that are not in the export get "before: not recorded".
2. Diagnose each failure: no matching page, page exists but wording differs, ranking wrong, stale version result, error string not indexed.
3. Write synonym groups from user wording (for example dry run and plan) and abbreviations; list pages whose titles or descriptions should change.
4. Set ranking guidance: boost quickstart and reference titles, demote changelog and old versions, index error codes as exact strings, and add keywords front matter.
5. Write the exact config in the provider's format, or a clear change list if the format is not known.
6. Re-run the test set after changes where possible; otherwise define the expected result and the test procedure.
7. Define monitoring: weekly zero-result list and a threshold review.

## Output
Write `structure/search-tuning-<date>.md` with: test set table (query, before, diagnosis, change, after or expected); synonym list; title and front matter changes; ranking config; monitoring routine; verification status.

## Done when
- [ ] The test set has at least 30 queries or all available ones, with before results recorded.
- [ ] Each failure has a diagnosis and a specific change.
- [ ] Config or change list is complete for the named provider, or, if the provider is unknown, a generic change list names the config fields and one worked example format.
- [ ] After results are measured or labelled expected.

## Do not
- Do not add synonyms that merge distinct concepts.
- Do not promise rankings you did not test.
- Do not scrape private search consoles.
