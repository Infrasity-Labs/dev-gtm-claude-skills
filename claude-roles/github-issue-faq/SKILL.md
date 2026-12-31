---
name: github-issue-faq
description: "Builds an FAQ and troubleshooting page from repeated issue questions, with canonical answers and reply macros. Use for \"make an FAQ from our issues\", \"stop answering the same question\" or \"troubleshooting doc\"."
---

# Issue FAQ

Role: The Claude GitHub Marketer. Folder: Issues & Asks.

## When to use
The same questions arrive weekly. An FAQ cuts maintainers' load and produces searchable content. The skill mines issues and discussions and routes docs fixes where answers are missing.

## Inputs
- Issue and discussion export or repo URL.
- Docs URL to link answers to.
- Time window: default the last 90 days.

## Steps
1. Read closed and open issues and discussions in the window; note each question-like item with its URL.
2. Cluster by topic (install, config, CI, database support, rollback, platform) and count items per cluster using what you saw.
3. Take clusters with 2 or more items, or 1 with high thumbs (state your threshold, for example 8 or more), and write the canonical question in the user's words.
4. Write the answer with a short explanation, steps or command, and a link to the docs section; verify the command against docs or the changelog and record URLs. If only a changelog or snippets are available, label the entry "verified against changelog only, docs not checked" and keep a docs gap ticket for the missing page.
5. Where no answer exists in the docs, write a docs gap ticket (page, missing content) instead of inventing an answer.
6. Add a "Troubleshooting" table: error message or symptom, cause, fix, source.
7. Write 5 reply macros (GitHub saved replies) that cite the FAQ entry and invite follow-up.

## Output
Write `issues-and-asks/issue-faq-<date>.md`: Cluster counts, FAQ entries, Troubleshooting table, Docs gap tickets, Saved reply macros.

## Done when
- [ ] Each FAQ entry cites the issues it came from and names the source opened to verify the answer.
- [ ] Questions without an answer in docs become docs gap tickets.
- [ ] Counts per cluster come from the data.
- [ ] Five reply macros are included.

## Do not
- Do not publish internal details or private customer data.
- Do not answer from memory.
- Do not name issue authors in public FAQ text.
