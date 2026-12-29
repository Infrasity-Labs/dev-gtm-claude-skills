---
name: github-reply-drafts
description: "Drafts helpful, honest replies to GitHub issues and discussions in the maintainer's voice, with a next step on every reply. Use for \"reply to these issues\", \"draft answers for the backlog\" or \"respond to this bug report\"."
---

# Reply Drafts

Role: The Claude GitHub Marketer. Folder: Issues & Asks.

## When to use
Fast, kind, accurate replies create users and contributors. Drafts must be checked against docs and code before sending, and never promise features or dates.

## Inputs
- Issues to answer.
- Docs, code and FAQ to ground answers; ask for the docs URL if missing.
- Voice notes and what the team may promise. Default: no dates, no commitments.

## Steps
1. For each issue read the full thread and the relevant docs or code to find the true answer. Record URLs. If docs or code cannot be opened (private), use the changelog, release notes or snippets you were given, name that file as the source, and mark the draft "needs maintainer check". Never fill the gap from memory.
2. Choose the reply type: answer, ask for info (version, OS, database, logs, minimal repro), acknowledge a bug, acknowledge a feature ask, point to a duplicate, or decline politely.
3. Write the reply in this order: thanks in a specific way, the answer or the exact missing info needed, a link to docs or the fix, and a clear next step.
4. For feature asks say what is known, ask for the use case, and avoid promises. Offer that the ask is tracked and link the tracker.
5. For suspected bugs ask for a minimal repro and the version, and say what will be checked. For possible data loss say it is being looked at with priority only if the maintainer confirms.
6. Keep each reply under 150 words, no jargon, no sarcasm, no corporate boilerplate.
7. Mark each draft with a confidence note: grounded in docs, needs maintainer check, or unknown.

## Output
Write `issues-and-asks/reply-drafts-<date>.md`: per issue the type, the draft reply, sources opened and the confidence note, plus a list of questions that only a maintainer can answer.

## Done when
- [ ] Each issue has a draft with a next step and under 150 words.
- [ ] Answers cite the docs, code or changelog sources that were actually opened, or state that no source was available.
- [ ] No promises of dates or features.
- [ ] Drafts needing a maintainer are flagged.

## Do not
- Do not answer from memory about the product.
- Do not blame the reporter.
- Do not post replies; produce drafts for approval.
