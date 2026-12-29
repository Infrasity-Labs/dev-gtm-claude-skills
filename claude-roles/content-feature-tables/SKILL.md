---
name: content-feature-tables
description: "Builds an accurate feature comparison table for a product against competitors, with a source and date for every cell and unknowns marked. Use when asked \"make a comparison table\", \"feature matrix versus Flyway and Liquibase\" or \"what can we say we do better\"."
---

# Feature Tables

Role: The Claude Content Engineer. Folder: Comparisons.

## When to use
A page or sales asset needs a table. Tables are the part readers screenshot and competitors check, so every cell needs provenance and ambiguity must be visible.

## Inputs
- Product brief and docs.
- Competitors list (for example Flyway, Liquibase, Atlas, Alembic).
- Feature list to compare. If missing, derive it from competitor feature pages and the product docs.
- Edition or plan to compare (open source versus paid). If unspecified, compare the free edition and state it.

## Steps
1. Fix the feature list: 10 to 15 rows that a buyer cares about, defined in neutral words with a one-line definition each ("shadow run: executes migration on a copy before production").
2. Collect evidence for each competitor and each row from official docs, repo READMEs or pricing pages. Record the URL and quote. Note the edition that has the feature. If a plan page and a README disagree on what the free edition includes, mark the cell "not verified" and write the conflict in its note.
3. Fill the cell with one of: yes, no, partial (with a short note), paid-only (name the edition in the note), not documented (the pages you read do not mention it), not verified (the page that could answer was not opened or did not load). Never blank. Define these two "not" values once at the top of the output.
4. Do the same for the product from its own docs, applying the same strictness; no marketing language. If the product has no public docs, cite the brief as "brief" and use "not documented" for anything it does not state. Flag any feature the brief says is unreleased.
5. Check dates: record the version or access date per competitor column.
6. Sort rows by importance, not by where you win. Keep rows where you lose.
7. Produce the table in Markdown, a notes list for every partial, paid-only and caveated cell, and a source index with one line per cell, or one line per competitor column when a single quote covers several rows that you name. Add the row ordering rule in one sentence.

## Output
Write `comparisons/feature-table-<date>.md` with the table, row definitions, cell notes, source index (URL and quote per cell), versions and dates, and an unresolved cells list.

## Done when
- [ ] Every cell has a value from the allowed set and a source reference or "not verified".
- [ ] Row definitions are neutral and stated.
- [ ] The table includes at least two rows where the product is not ahead.
- [ ] Versions or access dates appear for each column.
- [ ] Partial and paid-only cells have explanatory notes.

## Do not
- Do not use tick marks to imply capabilities the docs do not state.
- Do not compare a competitor paid edition to your free one without saying so.
- Do not leave rows out because you lose them.
- Do not fill cells from memory.
