---
name: ai-search-domain-list
description: "Rolls cited pages up into a ranked list of domains AI engines lean on in the category, with an access route for each (pitch, listing, community, owned). Use when asked for \"a list of domains AI trusts\", \"where should we get mentioned\" or \"target domain list\"."
---

# Domain List

Role: The Claude AI Search Lead. Folder: Citation Gaps.

## When to use
Source Finder or a citation log shows many URLs. Instead of chasing pages, the team wants to know which domains recur, so outreach and listings go to the places models read most. It feeds Folders 5, 6 and 7 of this role.

## Inputs
- Cited URL inventory with prompts and engines (Source Finder output or a pasted log). If missing, ask for it or run Source Finder. Rows from a web search proxy (not AI citations) may be present; keep them tagged.
- The brand's owned domains, from the brief.

## Steps
1. Extract the registrable domain of every URL and count distinct prompts, engines and URLs per domain. Keep real citations and proxy rows in separate counts.
2. Merge subdomains and obvious variants, but keep sections separate when they differ: specific subreddits or forum categories, and shared hosting domains where each project is its own site (for example `<project>.readthedocs.io`). A code host such as github.com stays one domain; list the repos in Notes.
3. Rank real-citation domains first by prompts, then engines, then URLs. Then rank proxy-only domains by prompts, then URLs, then best search position, then newest visible date. Keep the top 25. Label proxy rows "proxy: search results, not AI citations". Only real rows may be called influential.
4. Open the homepage or an example page of each of the top 15 and record: site type (vendor, publisher, community, directory, review site, reference), who writes content, and whether outside contributions, listings or submissions are accepted (find the submission, contribution, editorial policy or contact page; open it and record the URL). If a site cannot be opened, record the error and write "not opened"; never infer an access route from the domain name.
5. Assign one access route: Owned, Listing or submission form, Editorial pitch, Community participation, Partnership, Not accessible. The brand's own domains are Owned. In the top 15, competitor-owned sites, sites that state they take no submissions or paid placement, and sites that were not opened are "Not accessible" with the reason. For ranks 16 to 25 you may give a provisional route from the page type seen in Source Finder, marked "provisional, policy not opened". Include the rule or policy page URL where one exists.
6. Mark each domain in the top 15: brand already present (yes, partial, no, unknown) by searching the site for the brand name via web search. Use "unknown" for sites that could not be opened or searched, and say how weak the search evidence is. Ranks 16 to 25 may stay "not searched".
7. Choose a first wave of five domains with the best mix of influence and access, using only domains whose access route was verified on an opened page. If fewer than five qualify among real citations, fill from proxy domains marked "proxy candidate, influence unconfirmed", and list unverified high-influence real domains as "open next".

## Output
Write `citation-gaps/domain-list-<date>.md` with a table `Rank`, `Domain`, `Prompts`, `Engines`, `Type`, `Access route`, `Policy or contact URL`, `Brand present`, `Notes` (ranks 16 to 25 may use a shorter table), then the first-wave five with reasons, an "Open next" list, and a method note on data origin (real versus proxy, merging choices, search evidence strength).

## Done when
- [ ] Domains are ranked with counts of prompts and engines from the input data.
- [ ] The top 15 each have an opened URL for type and access route, or are labelled "not opened" with the error seen.
- [ ] Each domain has one of the defined access routes.
- [ ] A first wave of five is chosen with reasons.

## Do not
- Include a domain as influential without a citation that supports it.
- Suggest paid placement disguised as editorial.
- Propose contacting a site that states it does not accept submissions.
