---
name: docs-style-guide
description: "Creates a short developer docs style guide with voice, formatting, code, terminology and review rules, drawn from the team's real pages. Use when asked 'write our docs style guide', 'docs voice and tone' or 'make docs consistent'."
---

# Style Guide

Role: The Claude Docs Lead. Folder: Structure.

## When to use
Several people write docs and the voice, terms and formatting drift. The owner wants a guide small enough to be read and enforced.

## Inputs
- Sample pages from the docs, at least 5 (pages A to E). If missing, ask for URLs and read them.
- Brand voice notes if any. If none, default to direct, second person, active voice.
- Existing glossaries or product naming rules.

## Steps
1. Audit the samples: record sentence length, person, tense, heading case, list style, code block habits and term variations with page URLs as evidence.
2. Decide the voice in five rules with a before and after example for each, taken from real sentences in the samples.
3. Write formatting rules: heading case, link text, admonitions, tables, numbered versus bulleted lists, screenshots and alt text, code block language tags and file labels.
4. Write code and command rules: prompt style, placeholders, long commands, output separation, versioning.
5. Build the terminology table: preferred term, avoid terms, reason, and product name capitalisation. Keep it under 40 entries.
6. Write inclusive and accessible rules: plain language, no idioms that translate poorly, alt text, descriptive links.
7. Create the reviewer checklist of 12 items maximum and note which can be linted with a tool such as Vale, markdownlint or a link checker.

## Output
Write `structure/style-guide-<date>.md` with: voice rules with examples, formatting rules, code rules, terminology table, accessibility rules, review checklist and lint plan.

## Done when
- [ ] Each voice rule has a before and after example drawn from real sampled text.
- [ ] A terminology table lists preferred and avoided terms.
- [ ] The reviewer checklist has at most 12 items.
- [ ] Rules that can be linted name a tool.

## Do not
- Do not copy a large public style guide wholesale.
- Do not write rules the team will not follow.
- Do not exceed what a contributor will read in ten minutes.
