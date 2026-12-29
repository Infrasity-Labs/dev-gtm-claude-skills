---
name: ai-search-partner-pages
description: "Identifies partners, integrations and ecosystem pages where the product can be listed, and drafts the joint page or listing request. Use when asked for \"partner pages\", \"integration listings\", \"marketplace listings\" or \"get on our partners' sites\"."
---

# Partner Pages

Role: The Claude AI Search Lead. Folder: Third-Party Sites.

## When to use
Pages run by platforms, frameworks and complementary tools are trusted by models and often rank well. The product has real integrations or design partners who might list it. The user needs a prioritised list and ready-to-send requests.

## Inputs
- Brief with integrations, supported stacks and design partners. If missing, ask what the product integrates with.
- Complementary tools: for a migration CLI, CI systems, ORMs, cloud database providers, observability tools. If missing, derive the list from the brief and label it so.
- Contact paths known to the team.

## Steps
1. List the integration points of the product from the brief: CI, ORMs, hosting platforms, frameworks. For each, confirm the integration exists by opening your own docs page. If there is none, or your docs cannot be opened (offline), mark "not documented" and treat the partner only as a candidate; never call it an integration. If the brief names no integrations, say so and derive candidates from the category.
2. For each partner candidate, search the web for its integrations, marketplace, "works with" or ecosystem page. Open it and record URL, how listings are added (form, pull request to a public repo, partner programme) and any criteria. Record the date.
3. Check whether the brand is already listed. Note errors.
4. Rank partners by audience overlap, evidence the page is cited by AI, and effort. Pick the top 5.
5. For each, prepare the asset: listing text of the length they ask for, a docs link demonstrating the integration, a minimal example repository or snippet, and the contact route.
6. Draft a request message (80 to 120 words) with affiliation disclosed, the concrete integration, the proof link, and the action requested. If the integration is not documented, draft the docs outline first and make the message conditional: send it only after the docs page and example exist, and do not state that the integration exists.
7. Offer a reciprocal page on your own docs ("works with X") that is factual and dated.

## Output
Write `third-party-sites/partner-pages-<date>.md` with a table `Partner`, `Integration real?`, `Listing page URL`, `Method`, `Listed now?`, `Priority`, then asset text and request messages for the top 5, and the reciprocal docs outline.

## Done when
- [ ] Every integration claimed is confirmed by an opened docs page or marked not documented.
- [ ] At least 8 partner listing pages were opened and recorded.
- [ ] Top 5 partners have asset text and a request message with disclosure.
- [ ] A reciprocal page outline exists.

## Do not
- Claim integrations that do not exist.
- Name customers or partners not supplied by the user.
- Submit to programmes whose criteria the product does not meet.
