---
name: ai-search-directory-listings
description: "Audits and drafts the product's listings on developer directories and \"awesome\" lists that models read, with consistent facts. Use when asked for \"directory listings\", \"where should we be listed\" or \"fix our profile on these sites\"."
---

# Directory Listings

Role: The Claude AI Search Lead. Folder: Third-Party Sites.

## When to use
Models repeat what directories, package registries, awesome lists and alternative-to sites say. The product has inconsistent or missing listings. The user wants a prioritised list of listings with ready-to-paste, factual copy.

## Inputs
- Brief with the canonical facts: name, one-line description, category, licence, repo URL, docs URL, supported platforms, pricing.
- Domain List output, if available, to prioritise sites. Otherwise search for the category and competitor names plus "directory", "awesome", "alternatives".
- Logo and screenshot availability. If unknown, mark as "needed".

## Steps
1. Write the canonical fact sheet first: 1-line (under 100 characters), 50-word and 150-word descriptions, category tags, links. Mark unknown facts "confirm".
2. Find candidate listing sites: package registries and the language's package index, GitHub topics, awesome lists in the category, software directories, "alternatives to" sites, cloud marketplace pages, and developer tool directories. Open at least 12 and record URLs.
3. For each, search for the brand's existing entry (by name, repo URL and domain; beware same-name products). Record: listed, listed with errors, not listed. For errors, copy the wrong text and the correct fact. If the brand is not listed, write "not listed" and "none" in the error column; never invent an error. If the product or domain is unreachable, record "not listed" and say the live check was not run. A page that bot protection blocks does not count as opened; note it and replace it.
4. Open the submission or edit process; record the URL, cost (free, paid, sponsored), editorial criteria and the date. Compare each criterion with the brief (age, releases, licence, tests, stars). If the product does not yet meet one, mark "not yet eligible" and name the blocking fact; do not draft a submission that hides it. Skip pay-to-play listings unless the user explicitly wants them, and label them.
5. Rank by influence (cited in AI data, domain authority signals visible, relevance) and effort.
6. For the top 8, write the exact submission text adapted to field limits, with the affiliation disclosed where the site requires.
7. Add a maintenance note: who owns each listing and how often to recheck.

## Output
Write `third-party-sites/directory-listings-<date>.md` with the fact sheet, a table `Site`, `URL`, `Status`, `Error found`, `Process URL`, `Cost`, `Priority`, then the submission copy per site and the maintenance note.

## Done when
- [ ] The fact sheet exists and is consistent with the brief.
- [ ] At least 12 sites were opened and their listing status recorded.
- [ ] Every error found is quoted with the correction.
- [ ] Submission copy exists for the top 8 and respects field limits where stated.
- [ ] Paid listings are labelled.

## Do not
- Submit for the user without confirmation, or create duplicate listings.
- Use inflated claims in listing copy.
- Pay for placement without flagging it.
