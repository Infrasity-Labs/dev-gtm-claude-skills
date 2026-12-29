---
name: docs-ai-answer-check
description: "Tests what AI assistants say about the product against the docs and produces an accuracy table with fixes to the docs. Use when asked 'what does ChatGPT say about us', 'are AI answers about our product correct' or 'check AI answers against docs'."
---

# AI Answer Check

Role: The Claude Docs Lead. Folder: Docs for AI.

## When to use
Developers increasingly ask assistants how to use the product. The owner wants to find wrong or missing answers and trace them to docs gaps.

## Inputs
- A list of 15 to 25 realistic developer questions (from tickets or search). If missing, write them from the brief and label them synthetic.
- Access to at least two assistants or AI search tools. Record the tool, model name if shown, and date. If none can be queried (for example the product is you have no access), do not answer for them: do steps 1, 5 and 7, write step 4 as predicted risks labelled "prediction, not tested", and mark steps 2, 3 and 6 "not run" with the reason.
- Source of truth: the current docs and release notes.

## Steps
1. Write the question set in the user's words, with the true answer and the docs page URL that holds it (or "no page yet"). Include 5 version-sensitive questions and 3 comparison questions. For competitor facts, open the competitor page and record its URL; if a competitor fact is not verified, the true answer says so.
2. Ask each question in a fresh session on each tool. Save the answer text verbatim with tool and date. Do not coach the assistant.
3. Grade each answer against the truth: correct, partly correct, wrong, outdated, no answer. Note whether the product docs were cited.
4. Find the root cause of each failure: page missing, page buried, outdated version, ambiguous wording, assistant relying on a third-party post.
5. Write the doc fixes: title and first-paragraph rewrites, a direct-answer block, version labels, llms.txt entries, and a canonical page for the topic.
6. Compute accuracy per tool and per question type from the table.
7. Set the retest schedule: rerun the set after fixes and on each release.

## Output
Write `docs-for-ai/ai-answer-check-<date>.md` with: method; question table; verbatim answers appendix; grading table; root causes; fix list; accuracy summary; retest plan.

## Done when
- [ ] Each question has a truth statement and docs URL (or "no page yet"), and an answer and grade, or the answer and grade are marked "not run" with the reason.
- [ ] Tool names and dates are recorded for every answer, or the output states that no assistant was queried.
- [ ] Each wrong or outdated answer has a root cause and a docs fix; if no answers exist, each question has a predicted risk and a docs fix, labelled as predictions.
- [ ] Accuracy figures are computed from the table, or marked "not computed" because no answers exist.

## Do not
- Do not invent answers or paraphrase them as verbatim.
- Do not coach assistants with leading prompts.
- Do not extrapolate from small samples.
