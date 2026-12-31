---
name: ai-search-glossary-pages
description: "Drafts glossary entries for category terms developers ask AI to define, each with a quotable definition, example and related terms. Use when asked for \"glossary pages\", \"define these terms for AI search\" or \"what is X pages\"."
---

# Glossary Pages

Role: The Claude AI Search Lead. Folder: Answer Pages.

## When to use
Tier 1 prompts such as "what is a shadow migration" or "what is a lock-free schema change" are answered from thin or wrong pages. Short, accurate definition pages are cheap to write and are often cited because they are precise. The user wants entries ready to publish.

## Inputs
- A list of terms, or a prompt list to extract terms from. If missing, extract terms from the brief and the cited pages for the category and say so.
- Brief for how the product uses each term, with unknowns marked.
- Optional: existing docs pages that already define terms.

## Steps
1. Pull candidate terms: nouns and phrases from the prompt list that a newcomer would not know. Keep 8 to 15.
2. Search the web for each term; open at least one authoritative reference per term (official documentation, a standards body, or a language reference) and, where useful, one top search result to see how others define it. Record URLs.
3. Write the definition as one or two sentences of at most 45 words, in the pattern "X is a ... that ...". It must be correct regardless of the product.
4. Add: why it matters in one sentence, one concrete example (command, SQL or scenario), common confusions with a neighbouring term, and "Related terms".
5. Add a neutral "How this works in <product>" line only when the brief supports it; otherwise omit it.
6. Define a consistent entry template and URL pattern (`/glossary/<term>`), and list internal links between entries and to the answer pages.
7. Add attribution notes: sources listed, date reviewed, reviewer field for an engineer.

## Output
Write `answer-pages/glossary-pages-<date>.md` with the entry template, all entries in publish-ready form, a table of terms with slug, source URLs and internal links, and Editor notes for facts needing engineer review.

## Done when
- [ ] Between 8 and 15 entries, each with a definition of at most 45 words.
- [ ] Each entry has an example and a related-terms list.
- [ ] Each definition is backed by an opened source URL.
- [ ] Product-specific lines appear only where supported by the brief.
- [ ] Slugs and internal links are listed.

## Do not
- Copy definitions from sources.
- Turn every entry into a product pitch.
- Define a term differently from its standard meaning to flatter the product.
