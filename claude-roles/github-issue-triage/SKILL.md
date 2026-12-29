---
name: github-issue-triage
description: "Triages a repo's open issues into bug, question, feature ask, docs gap and duplicate, with priority, labels and owner suggestions. Use for \"triage our issues\", \"sort the backlog\" or \"what needs an answer first\"."
---

# Issue Triage

Role: The Claude GitHub Marketer. Folder: Issues & Asks.

## When to use
Issues pile up and the people asking are potential users. Triage finds bugs that threaten trust, questions that signal docs gaps and feature asks that show demand.

## Inputs
- Open issues (URL or export)..
- Label set and severity rules. If none, use the default set in step 3.
- Response target (default: first response within 2 business days).

## Steps
1. Read all issues provided, plus comments on any with 5 or more comments. Record URLs for each issue you opened. If the input is only a summary table with no comment text, say "comments not read" and classify from title and body alone; never infer what comments said.
2. Classify each: bug, question, feature ask, docs gap, duplicate, support for unsupported setup, spam. One class only, with a one-line reason.
3. Assign priority: P0 data loss or security, P1 blocks a common path or release, P2 normal, P3 nice to have. Flag any suspected data bug (for example a rollback losing defaults) as P0 pending a maintainer check. If the changelog or release notes list "Fixes #N" for an issue, note "fix merged, verify before closing" but keep the P0 flag until a maintainer confirms.
4. Mark duplicates with the canonical issue and say which to close.
5. Compute age in days from the opened date to the run date (state the run date). Note who is waiting longest and whether the issue has a maintainer response; if the data does not show maintainer replies, write "not shown".
6. Produce a recommended label per issue and a suggested owner role (maintainer, DevRel, docs).
7. Summarise signals: top 3 docs gaps, top 3 feature asks by thumbs, and stale issues for a closing sweep with a polite message. Stale means no activity for 60 days (or the team's rule). If the export has no last-activity date, use the opened date and say so; if nothing qualifies, write "none stale".

## Output
Write `issues-and-asks/issue-triage-<date>.md`: Triage table (issue, class, priority, label, owner, age, action), Duplicates, Top signals, Needs answer in 24 hours list, Stale sweep proposal.

## Done when
- [ ] Every issue provided appears in the table with a class, priority and action.
- [ ] Duplicates point to a canonical issue.
- [ ] P0 candidates are flagged with the reason.
- [ ] Top signals list docs gaps and feature asks with counts taken from the data.

## Do not
- Do not close or label real issues without the maintainer's approval.
- Do not guess reproduction of bugs.
- Do not count thumbs not shown in the data.
