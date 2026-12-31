---
name: content-brief-builder
description: "Produces a short writer brief for a single technical post: reader, intent, SERP analysis, required sections, code to include, sources and acceptance criteria. Use when asked \"write a brief for this post\", \"brief a freelancer\" or \"give the writer a plan\"."
---

# Brief Builder

Role: The Claude Content Engineer. Folder: Briefs.

## When to use
A topic and target keyword are chosen and a writer, internal or freelance, needs everything to start without a call. The brief is the contract for review as well.

## Inputs
- Topic and target keyword. If missing, ask for the one query the post should rank for.
- Product brief.
- Reader level and goal. If missing, assume a mid-level backend engineer who wants to finish one task today, and state it.
- Publish date, word range, and who is the subject matter expert. If missing, leave the field as "to be assigned by the editor" and keep going.

## Steps
1. Search the target keyword and open the top 5 results (the search tool's order is fine; say so). Record URL, title, format, word count estimate, headings and date for each. Label word counts "est." because they come from page text including code. If a page will not open, say so and take the next result.
2. Name what the top results all do (table stakes) and what each misses (outdated version, no running code, no failure cases). Describe only what the pages themselves say or show; do not repeat claims they make about other products. That gap is the reason this post can win. If a page already ranks for the same keyword on our site, say whether this post replaces it or must target a different query, to avoid cannibalisation.
3. Define the reader, the one task they will complete, and the search intent in one sentence each.
4. List required sections with a one-line purpose, in order. Include prerequisites, the working path, a failure and fix section, and a next step.
5. Specify code: language, version pins to verify, where the repo lives, and that every snippet must be run before submission with the output pasted.
6. List facts to verify and sources the writer must open: official docs URLs, changelog and release pages. Add three SME questions the writer should send.
7. Write acceptance criteria a reviewer can tick: target keyword in title and first 100 words, runnable code, no unsupported claims, disclosure of affiliation where relevant, and a bounded pitch: name the one section and the closing where the product may appear, and where it must not.
8. State on-page metadata: working title options (3), slug, meta description under 160 characters, internal links to include.

## Output
Write `briefs/brief-builder-<date>.md` containing: header block (keyword, intent, reader, task, length, deadline), SERP analysis table, section plan, code requirements, sources and facts to verify, SME questions, acceptance checklist, pitch boundary, metadata. Keep it readable in five minutes (about 1,300 words including the table); cut anything the writer does not need.

## Done when
- [ ] The SERP table covers at least 5 opened URLs and states the gap this post fills.
- [ ] The brief names one reader, one task and one intent.
- [ ] Each required section has a purpose line and the order is explicit.
- [ ] Code requirements include version pinning and a run-before-submit rule.
- [ ] The acceptance checklist has at least 6 tickable criteria.

## Do not
- Do not specify a word count without reason; a range tied to SERP depth is enough.
- Do not tell writers to hit keyword density targets.
- Do not assert facts about competitors in the brief; require the writer to verify them.
- Do not leave the product pitch unbounded; say where it may appear.
