---
name: content-outline-drafts
description: "Turns a topic or brief into a detailed outline with headings, key points per section, planned code blocks and evidence to gather. Use when asked \"outline this post\", \"draft headings for the tutorial\" or \"give me a skeleton to write from\"."
---

# Outline Drafts

Role: The Claude Content Engineer. Folder: Briefs.

## When to use
A brief or topic exists and the writer or editor wants an outline that can be approved before drafting. The outline should expose weak spots early, such as missing evidence or untested code.

## Inputs
- Brief or topic (for example the output of the brief builder). If only a topic is given, state the assumed reader and task.
- Product brief for facts about the product.
- Format: tutorial, comparison, explainer, troubleshooting or opinion. If missing, infer from search intent and say which.
- Approx length. Assume 1,500 to 2,500 words.

## Steps
1. Restate reader, task and promise of the post in a single sentence. That sentence becomes the post subtitle.
2. Open the top 3 ranking pages for the target query and record URLs. Note their heading structure only to find gaps; do not mirror them.
3. Draft the H1 plus 5 to 9 H2s. Each H2 is a claim or action, not a label ("Run the migration in a shadow copy" not "Step 3").
4. Under each H2 write 2 to 4 bullets of what the section must say, one "Evidence:" line (command output, doc link, benchmark that must be run) and one "Budget:" line in words. Budgets should add up to the target length.
5. Mark every planned code block with language, purpose and one status: "verified" (you ran it, with the tool version and date), "written, not run", or "to write". If a tool is available locally (for example a database), run the short snippets now and record the real version; if not, or if the product itself cannot be run, say "not run" and why.
6. Add the opening hook (the failure or cost the reader recognises), the transition to the product (where it appears and why), and the closing next step.
7. Add a risk list: sections that depend on unverified facts, sections that need an SME, and sections that may overrun.

## Output
Write `briefs/outline-drafts-<date>.md` with: working title and subtitle, outline as nested headings with bullets, code block plan table (block, language, purpose, status), evidence to collect, risk list, and sources opened.

## Done when
- [ ] The outline has an H1 and between 5 and 9 H2s phrased as actions or claims.
- [ ] Every H2 has bullets, an evidence need and a word budget.
- [ ] Planned code blocks are listed with language, purpose and verification status.
- [ ] Product mention is located in specific sections with a reason.
- [ ] A risk list names at least two sections that depend on unverified facts or an SME.

## Do not
- Do not copy the heading structure of a ranking competitor.
- Do not write the full draft; keep bullets as notes.
- Do not include sections that serve a keyword but not the reader task.
- Do not mark code as verified unless it was run.
