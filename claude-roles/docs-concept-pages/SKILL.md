---
name: docs-concept-pages
description: "Writes concept pages that explain how the product thinks (mental model, vocabulary, diagrams, trade-offs) and link to tasks. Use when asked 'explain shadow runs in the docs', 'concepts section' or 'users do not understand how it works'."
---

# Concept Pages

Role: The Claude Docs Lead. Folder: Guides.

## When to use
Users make mistakes because they lack a mental model, and tickets ask what something means. The owner wants short explanation pages that stay separate from procedures.

## Inputs
- Concepts to explain, ranked by confusion. If missing, extract them from tickets and the nav.
- Facts from maintainers about internals and limits. If missing, write only what the brief and sources support.
- Existing diagrams or descriptions.

## Steps
1. Choose one concept per page and write the reader's question it answers, such as 'What is a shadow copy and why does it matter?'.
2. Write a two-sentence definition without jargon, then a concrete example using real product objects.
3. Describe the lifecycle or flow as a numbered list, then draw a diagram description (boxes and arrows in text or Mermaid code).
4. Add a vocabulary table of terms used on the page and exactly how the product uses them; flag where it differs from common usage.
5. State trade-offs and limits: when this behaviour helps, when it surprises, what it cannot do.
6. Link out to the how-to, reference and troubleshooting pages that use the concept; list any that must be created.
7. Check the terms against the rest of the docs by search, and list inconsistent uses.

## Output
Write `guides/concept-pages-<date>.md` with one page draft per concept (Question, Definition, Example, How it works, Diagram, Vocabulary, Limits, Related) plus a terminology inconsistency list.

## Done when
- [ ] Each page opens with a plain-language definition and a concrete example.
- [ ] Each has a diagram or flow description and a limits section.
- [ ] Terms are consistent with a listed vocabulary table.
- [ ] Links to tasks and reference are named, with missing targets flagged.

## Do not
- Do not mix procedures into concept pages.
- Do not state internals that the sources do not confirm.
- Do not coin new vocabulary without flagging it.
