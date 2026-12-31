---
name: docs-page-templates
description: "Defines reusable page templates for quickstart, how-to, concept, reference, troubleshooting and changelog pages, with checklists and examples. Use when asked 'docs templates', 'standardise our pages' or 'contributors write inconsistent docs'."
---

# Page Templates

Role: The Claude Docs Lead. Folder: Structure.

## When to use
Contributors and engineers write docs in different shapes and quality. The owner wants templates that lower review effort and make pages scannable.

## Inputs
- Three to five existing pages that are representative. If missing, ask for URLs and read them.
- The docs platform and its front matter and component syntax (Docusaurus, Mintlify, Astro Starlight, MkDocs). If unknown, use plain Markdown with YAML front matter.
- Style guide, if one exists.

## Steps
1. Review the sample pages and classify each by type. Note repeated problems such as missing prerequisites or no verification.
2. Pick a type list following the Diataxis split (tutorial, how-to, reference, explanation) plus quickstart, troubleshooting and release notes. Say what each is for and what it must not contain.
3. Write one template per type: front matter fields, heading skeleton, required sections in order, length guidance, and what each section must answer.
4. Write a short fill-in example for each template using the brief's product, with no filler.
5. Write a pre-merge checklist per type that a reviewer can tick, for example 'every command has expected output'.
6. Add lint ideas: front matter validation, heading checks, link checking, with the tool that can do each.
7. Write the adoption plan: pilot on five pages, measure review time, then roll out.

## Output
Write `structure/page-templates-<date>.md` with: type definitions, each template as a copy-ready Markdown block, filled examples, checklists, lint ideas and adoption plan.

## Done when
- [ ] Each page type has a template, a purpose statement and a checklist.
- [ ] Templates are copy-ready Markdown with front matter.
- [ ] At least two filled examples use the product brief.
- [ ] Lint ideas name concrete tools.

## Do not
- Do not create more than eight templates.
- Do not mix types in one template.
- Do not mandate sections with no reader value.
