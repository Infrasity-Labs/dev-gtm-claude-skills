---
name: cmo-answer-pages
description: "Writes answer-first pages that directly resolve the buyer questions AI assistants and search engines receive, with structured headings, tables and sources. Use when someone says 'write a page chatbots will cite', 'create an X vs Y page' or 'answer this question on our site'."
---

# Answer Pages

Role: The Claude Devtool CMO. Folder: AI Search.

## When to use
A prompt baseline or citation gap list shows questions where the product has no page that answers. The user wants a draft that is genuinely useful, specific and verifiable, not keyword filler.

## Inputs
- The target question or prompt (for example 'how do I run a Postgres migration without locking the table'). If missing, take the top gap from `cmo-citation-gaps` or ask for one.
- Product facts and a working example or docs link. If the product CLI syntax is not documented in the inputs, do not invent commands: show the working example in plain SQL and mark any product command 'illustrative, untested'.
- Existing site structure or URL conventions. If missing, propose a slug.

## Steps
1. Search the exact question and open the top 5 results plus any page an assistant cites. Record URLs and note what each answers well, what it misses and its format.
2. Write the answer in two sentences first, in a form someone could quote. It must be correct without the product name, then add the role of the product honestly.
3. Outline the page: the direct answer, a decision table or steps, a minimal working example, trade-offs and when not to use the product, FAQ with 4 to 6 real follow-up questions (from 'people also ask' or the pages you opened), and links.
4. Draft the page at 700 to 1,200 words. Use descriptive H2 headings phrased as questions, one table, and one code block that is checked or marked 'untested'.
5. Add a facts box: what the page covers, date, version of the product, and sources opened. Date and version let readers and crawlers judge freshness. If no released version exists (for example a pre-release), write the version from the brief and label it 'pre-release, from brief'.
6. Propose metadata: title under 60 characters, description under 155, slug, FAQ schema candidates and 3 internal links to add.
7. Review against the competing pages: confirm the draft includes at least one concrete thing they lack, such as a runnable example or a decision table.

## Output
Write `ai-search/answer-page-<date>.md` with the page metadata, the full draft, the sources opened with URLs, and a short list of claims needing human verification.

## Done when
- [ ] The page opens with a quotable 2 sentence answer.
- [ ] It contains a decision table or steps, a code example and a when-not-to-use section.
- [ ] The FAQ has 4 to 6 questions grounded in pages that were opened.
- [ ] The sources list gives URLs and the output includes the date and product version.
- [ ] Claims not verified are flagged for human review.

## Do not
- Do not write a thin page of keywords; each section must add something.
- Do not present untested code as tested.
- Do not make unproven comparative claims about competitors.
- Do not hide that the author works for the product.
