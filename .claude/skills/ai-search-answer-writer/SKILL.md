---
name: ai-search-answer-writer
description: "Writes a developer-facing page that answers one target prompt in its first paragraph, with facts, a worked example and sources, so AI engines can quote it. Use when asked to \"write an answer page\", \"draft a page for this prompt\" or \"make a page AI can cite\"."
---

# Answer Writer

Role: The Claude AI Search Lead. Folder: Answer Pages.

## When to use
A gap report or cluster map names a question with no good page. Someone needs a complete draft, honest about the product, that a model can lift a clean answer from. One page serves one canonical question.

## Inputs
- Target prompt or canonical question. If missing, take the top gap from a Gap Report or ask for one.
- Product brief and any technical facts. If a fact is not in the brief, mark it "needs confirmation from the team".
- Pages currently cited for this prompt (to beat on directness and depth); find them by web search if absent and record URLs. If the logged URLs are do not load, say so and open real pages that answer the same question; never cite a URL you did not open.

## Steps
1. Open the 3 to 5 pages currently cited or ranking for the prompt. Note what they answer in the first 100 words and what they omit.
2. Write a title that is the question or a close paraphrase, and a URL slug.
3. Write a 40 to 70 word direct answer as the first paragraph. It must stand alone, name the product only if it is a fair answer, and give a concrete claim.
4. Add a "Short version" list of 3 to 5 bullets, then sections that follow the question's natural sub-questions, each with a heading phrased as a question.
5. Include one worked example a developer can run or read: a command, config snippet or schema (use only what the brief supports; flag anything unverified).
6. Add a "When this is not the right choice" section with honest limits, including where competitors fit better.
7. Add a sources section linking to external pages you opened, plus "Last updated" and author fields to fill in by the team.
8. Check readability: no sentence over 25 words, no unexplained jargon, headings that make sense when read alone.

## Output
Write `answer-pages/answer-<slug>-<date>.md` containing front matter (title, slug, target prompt, last updated), the page draft, then an "Editor notes" block listing unverified facts, links to confirm and internal pages to link from.

## Done when
- [ ] The first paragraph is 40 to 70 words and answers the question without preamble.
- [ ] The page includes a worked example and a limits section.
- [ ] Every outside claim has a source URL that was opened.
- [ ] Unverified product facts are flagged in Editor notes.
- [ ] No promotional superlatives without evidence.

## Do not
- Stuff the brand name or keywords.
- Invent benchmarks, customers or version numbers.
- Copy phrasing from competitor pages.
