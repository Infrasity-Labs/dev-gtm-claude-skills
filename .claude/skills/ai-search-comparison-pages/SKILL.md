---
name: ai-search-comparison-pages
description: "Writes a fair, sourced \"Product vs Competitor\" comparison page with a decision table and fit guidance, researched fresh from the competitor's own docs. Use when asked for a \"comparison page\", \"us vs Flyway page\" or \"alternatives page that AI will cite\"."
---

# Comparison Pages

Role: The Claude AI Search Lead. Folder: Answer Pages.

## When to use
Evaluation prompts ("X vs Y", "alternatives to X") are cited from third-party pages and the brand has no page of its own. A fair comparison page earns trust and gives engines a current, quotable source.

## Inputs
- Competitor to compare. If missing, pick the most frequent rival in the logs or the brief.
- Brief with the brand's real capabilities, pricing and limits. Unknown facts go in Editor notes.
- The competitor's public docs and pricing pages (found by web search during the run).

## Steps
1. Open the competitor's official site, docs, pricing page and licence page. Record each URL and the date accessed. If the competitor has several editions or tiers, compare the one the target buyer would use (usually the free one) and list paid-tier features separately, naming the edition beside each fact.
2. Build a fact sheet for both products: category, licence, supported databases or platforms, deployment, pricing model, notable features, maturity signals. Only enter facts you saw on an opened page; put the URL beside each competitor fact.
3. Open two independent comparisons and one community thread to see which criteria buyers use. Record URLs.
4. Choose 6 to 9 criteria buyers care about and fill a comparison table. Mark a cell "not verified" rather than guessing.
5. Write: a 50 word summary answer up top ("Choose A when..., choose B when..."), a table, a section on where the competitor is stronger, a section on where the brand is stronger, and a migration note if relevant.
6. Add a "Last verified" date and invite corrections through a contact link.
7. Check for tone: no disparaging adjectives, no claim about the competitor that is not on its page.

## Output
Write `answer-pages/comparison-<brand>-vs-<competitor>-<date>.md` containing the page draft, a sources list with URLs and access dates, and Editor notes listing unverified cells and facts the team must confirm.

## Done when
- [ ] The summary guidance names a scenario where the competitor is the better choice.
- [ ] Every competitor fact in the table has a source URL that was opened.
- [ ] Unverified cells are marked "not verified".
- [ ] A last verified date is present.
- [ ] No unsupported superlatives or negative claims.

## Do not
- Describe the competitor from memory.
- Hide pricing or limits of the brand.
- Quote or paraphrase closely from a competitor page beyond short factual items.
