---
name: ai-search-faq-builder
description: "Builds a FAQ section of 8 to 12 self-contained question and answer pairs from real prompts, with optional FAQPage markup. Use when asked to \"write an FAQ for AI search\", \"add FAQs to the docs page\" or \"build Q and A for this product\"."
---

# FAQ Builder

Role: The Claude AI Search Lead. Folder: Answer Pages.

## When to use
A product, pricing or docs page needs a FAQ that answers the questions people actually ask AI assistants. Each answer must make sense when extracted alone, because engines quote fragments.

## Inputs
- Prompts or buyer questions (from Prompt Finder or Buyer Questions). If missing, derive questions from the brief and mark them "derived".
- Product brief, pricing and limits. If a fact is not provided, mark "confirm before publishing".
- The page the FAQ will live on. If unknown, assume the pricing or product page and say so.

## Steps
1. Choose 8 to 12 questions: favour Tier 3 prompts (pricing, compatibility, limits, switching), then evaluation questions. Drop questions the page cannot truthfully answer.
2. Rewrite each question as the user would type it, without the brand name unless the question is about the brand.
3. Write each answer in 30 to 80 words. Start with the direct answer (yes, no, a number, a name), then one line of condition or detail. Repeat the subject noun so the answer reads alone.
4. Include at least two honest limits or "not for you if" answers.
5. Search the web for 2 competitor FAQ or pricing pages, open them, and check that your answers cover what they cover. Record URLs. Use them only to check coverage; do not copy their wording or numbers.
6. Add FAQPage JSON-LD only if the questions and answers appear visibly on the page. Validate the JSON syntax by reading it back; do not claim rich result eligibility.
7. List which answers need a link to a deeper page, with the target path.

## Output
Write `answer-pages/faq-builder-<date>.md` with: page target, the Q and A list in publish-ready form, the JSON-LD block, a table `Question`, `Source prompt`, `Fact source`, `Confirm?`, and a short publishing note on where to place the FAQ.

## Done when
- [ ] There are 8 to 12 Q and A pairs, each answer between 30 and 80 words.
- [ ] Each answer makes sense with no surrounding text.
- [ ] At least two answers state limits honestly.
- [ ] Every fact is either from supplied material or marked confirm.
- [ ] JSON-LD, if included, matches the visible text exactly.

## Do not
- Add FAQ markup for text not on the page.
- State prices, limits or supported versions that were not provided.
- Write answers that start with "It depends" and stop.
