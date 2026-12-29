---
name: gtm-homepage-copy
description: "Writes homepage copy for a developer product with a hero, how it works, proof, pricing pointer and calls to action, plus a rationale for each block. Use when a founder says \"rewrite our homepage\", \"our site does not convert\" or \"write landing page copy\"."
---

# Homepage Copy

Role: The Claude GTM Co-founder. Folder: Positioning.

## When to use
The homepage is feature-first or vague, and signups are low relative to visits. The founder has positioning basics and needs copy that a developer can read in 30 seconds and act on.

## Inputs
- Product brief and the current homepage text or URL. If missing, ask for the page text.
- Winning one-liner and category if already chosen (gtm-one-liner-tester, gtm-category-pick). If not, derive them first and show them.
- Proof inventory if any. If none, use only claims that the brief supports and mark gaps.
- Primary conversion goal: install, star, signup or book a call. If missing, assume install.

## Steps
1. Read the current page. Open it if it is a URL and note the current hero, calls to action and above-the-fold content. Record the URL.
2. Open 3 competitor or adjacent homepages and note hero structure, proof placement and CTA wording. Record URLs; use them only to avoid sameness.
3. Write the hero: a headline of 12 words or fewer naming the outcome, a subhead of 25 words or fewer naming who it is for and how, one primary CTA and one secondary CTA. Include a code or terminal snippet showing the real first command. Use only commands that appear in the brief, the docs or the current page. If none exist, write a labelled placeholder and list it as a proof gap. Never invent flags or sample output.
4. Write the sections in order: problem in the buyer's words (paraphrase call language, never quote without permission, never reuse one customer's counts as general facts), how it works in 3 steps tied to real commands, a differentiator block, proof (only approved A or B items, empty slots tagged [NEEDS PROOF]), pricing pointer with the open source and paid split, security and trust links, final CTA. If the brief lists a feature as upcoming, do not present it as shipped and flag the assumption at the top.
5. Add the objection handlers: a short FAQ answering the top 5 questions buyers ask in calls or lead notes. Give direct answers only; if the brief cannot answer a common question, leave it out and list it as a proof gap.
6. Write meta title (under 60 characters) and description (under 155).
7. For each block write one line of rationale and one measurable test, for example click rate on the primary CTA, time to first run. Use the brief's funnel numbers as the baseline and do not invent targets.
8. Run a self review against the rubric: can a new reader state what it is, who for and what to do next within 10 seconds of the hero.

## Output
Write `positioning/homepage-copy-<date>.md` with the page in section order (copy in plain text), the meta tags, a rationale and test table, a claim trace table (each number or claim and its source), a proof gaps list and a before and after comparison of the hero.

## Done when
- [ ] Hero headline is 12 words or fewer and names an outcome, with subhead and two CTAs.
- [ ] Every number or claim on the page traces to an approved proof item or is marked as needing proof.
- [ ] Page includes a real command or snippet taken from the brief or docs.
- [ ] FAQ has 5 questions with direct answers.
- [ ] Each block has a rationale and a test.

## Do not
- Use buzzwords such as seamless, next-gen or powerful.
- Promise features not in the brief.
- Invent logos, testimonials or stats.
- Hide the pricing split for open source versus paid.
