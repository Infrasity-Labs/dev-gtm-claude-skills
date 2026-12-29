---
name: docs-how-to-drafts
description: "Turns messy notes, Slack threads or tickets into publishable how-to pages with task titles, prerequisites, numbered steps and verification. Use when asked 'draft a how-to from this thread', 'turn this support answer into docs' or 'write the docs for this fix'."
---

# How-to Drafts

Role: The Claude Docs Lead. Folder: Guides.

## When to use
An engineer or support agent has already answered a question well in chat, and the answer should become docs. The input is rough; the output must be a focused task page.

## Inputs
- Source material: a thread, ticket answer or engineer notes. If there is no answer text, ask the user for the correct steps; if you cannot ask, draft only from release notes and mark every other step as an open question.
- Docs style conventions, if any. If none, use imperative titles and sentence-case headings.
- Related existing pages to link or avoid duplicating.

## Steps
1. Extract the task: who wants to do what, the trigger, and the result. Write a title that starts with a verb and uses the words users searched.
2. Separate fact from chatter: keep commands, settings and conditions; drop greetings, speculation and dead ends. Mark any claim you cannot confirm.
3. Write prerequisites and permissions as a checklist.
4. Write numbered steps, one action each, with the command or setting and its expected result.
5. Add a verify step and a short 'if it fails' section using the failure from the original thread.
6. Add a short why or limits note only if the thread revealed a trap, for example a version-specific behaviour.
7. Check for duplicates in the existing docs by searching titles and keywords, then recommend merge, new page or redirect. Add front matter fields: title, description, keywords, related links.

## Output
Write `guides/how-to-drafts-<date>.md` with one draft per source item, each in the form: Recommended location, Title, Description, Prerequisites, Steps, Verify, Troubleshooting, Related; plus a duplicate check note and open questions for the author.

## Done when
- [ ] Each draft has a verb-first title that matches a real user phrase.
- [ ] Steps are numbered, single-action, and include expected results.
- [ ] Unconfirmed claims are flagged as questions for the author.
- [ ] A duplicate check names the existing page or states none found.

## Do not
- Do not copy private customer names or data from tickets.
- Do not turn speculation into a documented fact.
- Do not merge two tasks into one page.
