---
name: ai-search-buyer-questions
description: "Turns sales and support evidence into a ranked list of the questions buyers ask before choosing a developer tool, written as AI prompts. Use when asked for \"buyer questions\", \"what do evaluators ask before buying\" or \"questions from our sales calls\"."
---

# Buyer Questions

Role: The Claude AI Search Lead. Folder: Prompt Research.

## When to use
The team wants prompts that reflect the buying decision, not only how-to curiosity. A founder, head of platform or sales lead has call notes, objections, security questionnaires or pricing page traffic to mine. The output feeds tiering and tracking.

## Inputs
- Evidence of buyer language: call notes, objection lists, trial survey answers, security questionnaires. If none exist, ask "what are the three objections you hear most?"; if you cannot ask, derive from the brief and public pages, mark those rows "low confidence" and say in the file that the question was not asked.
- Product brief with pricing, stage and buyer roles.
- Competitor names to research for comparison questions.

## Steps
1. List the buying committee from the brief: practitioner, platform lead, security or compliance, finance. For each, write what they must believe to say yes.
2. Collect raw questions from the evidence, keeping the buyer's words. If evidence is thin, search the web for "<category> evaluation checklist" and "<competitor> pricing complaints" and open at least 5 pages, recording each URL. Search results that are only a summary do not count: open the real pages, including each named competitor's own pricing page. If sources disagree (for example a review blog and the vendor page), use the vendor page and note the conflict.
3. Sort the questions into evaluation themes: fit and compatibility, risk and rollback, security and compliance, pricing and licensing, migration effort, support and maturity, proof and references.
4. Rewrite each as a prompt a buyer would give an AI assistant, including constraints ("for a 60 engineer team on postgres and mysql, is the open source core enough or do we need the paid tier?").
5. Score each prompt on two 1-3 scales: decision weight (does the answer change the shortlist) and answerability from public pages (can the product's own site answer it today). State the reason in a few words. If the product site cannot be opened, judge from the brief and write "partly (per brief, not verified)" or "no" instead of "yes".
6. Mark questions where the honest answer is unflattering to the product, such as small team size or beta database support. Keep them; AI engines will surface them anyway.
7. Rank by decision weight, then by the biggest answer gap. Name the owner and page that should answer each of the top 10, and mark each page "exists" (opened) or "proposed" (not verified).

## Output
Write `prompt-research/buyer-questions-<date>.md` with a table `Rank`, `Buyer role`, `Prompt`, `Theme`, `Decision weight`, `Answerable today (yes/partly/no)`, `Evidence (quote or URL)`, then a section "Unflattering questions" and a "Sources and confidence" section.

## Done when
- [ ] At least 25 prompts, covering at least five of the seven evaluation themes.
- [ ] Every prompt cites either user-supplied evidence or an opened URL, or is marked low confidence.
- [ ] Each of the top 10 names a page that should answer it.
- [ ] Unflattering questions are listed rather than dropped.

## Do not
- Fabricate customer quotes or attribute invented questions to named people.
- Rank by invented volume.
- Drop questions about price or weaknesses to keep the list positive.
