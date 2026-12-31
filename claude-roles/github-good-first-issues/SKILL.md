---
name: github-good-first-issues
description: "Finds and writes good first issues: small, well-scoped tasks with context, acceptance criteria and mentoring offers. Use for \"create good first issues\", \"find beginner tasks\" or \"make our issues newcomer friendly\"."
---

# Good First Issues

Role: The Claude GitHub Marketer. Folder: Contributors.

## When to use
Newcomers need tasks they can finish in an evening. Many "good first issue" labels are vague or too big. The skill curates the real issue backlog and writes new ones from code and docs gaps.

## Inputs
- Repo URL and issue list.
- Code areas that are safe for newcomers. Ask a maintainer for areas to avoid; default to docs, examples and tests.
- Maintainer capacity for review (response time target). Default: 48 hours.

## Steps
1. Read the open issues and repo structure, then find candidates: typos, missing docs pages, example gaps, test gaps, simple error messages. Record issue URLs. If the repo cannot be opened (private repo), work from the supplied issue export, label every result "based on supplied data" and write "not verified" next to any file path, line or test command you could not see.
2. Check GitHub's documentation on `good first issue` label and community health to follow what the page says. Record URL.
3. Filter to tasks under 2 hours of work with a clear done state and no design decisions needed.
4. For each chosen issue write: context (why it matters), the exact files and lines (or "to confirm by a maintainer" when the repo was not opened), acceptance criteria as a checklist, how to run tests (or "not verified"), an estimate (30 min, 2 hours), and a line offering help and review time.
5. Write 5 new issues from gaps found (for example a Django example from issue 450, quickstart typo) and re-title or relabel 3 existing ones.
6. Add labels plan: `good first issue`, `help wanted`, `docs`, `tests`, area labels.
7. Provide a claim policy: ask to be assigned, release after 7 days of silence, one issue per person to start.

## Output
Write `contributors/good-first-issues-<date>.md`: Candidate table, Ready-to-paste issue bodies, Relabel list, Claim policy, Review commitment, Sources (URLs opened) and Not verified.

## Done when
- [ ] At least 5 ready-to-paste issues with context, files, acceptance criteria and estimate.
- [ ] Each task is doable in under 2 hours and avoids design decisions.
- [ ] A claim policy and a review response target are stated.
- [ ] The sources include the issues and docs opened.

## Do not
- Do not label vague or large issues as first issues.
- Do not assign tasks to named people without consent.
- Do not mention maintainers who did not agree to mentor.
