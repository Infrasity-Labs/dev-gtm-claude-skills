---
name: devrel-bug-digest
description: "Compiles a weekly bug digest for engineering: reproducible bugs from issues, community and support with severity, repro steps and who is affected. Use when asked for a \"bug digest\", \"weekly bug report\" or \"what is broken for developers\"."
---

# Bug Digest

Role: The Claude Head of DevRel. Folder: Feedback Loop.

## When to use
Bug reports arrive in many places and engineers need a clean, deduplicated list with enough detail to act. DevRel sends it weekly and tracks whether bugs get responses.

## Inputs
- Bug-like items from the week. If missing, ask for the issue tracker link or an export.
- Product versions and platforms supported. If missing, record version as unknown.
- Severity rubric from engineering. If none, use the default below.

## Steps
1. Pull every bug-like item and decide whether it is a bug, expected behaviour or a docs problem (for example a wrong default config path is a docs problem unless the product claims otherwise). State the reasoning.
2. Deduplicate by symptom and root cause. Merge reports that share a cause, keeping every source id (for example a crash on CRLF files reported by an issue and by a paying team).
3. Write the repro for each bug: version, OS, database and version, steps, expected, actual, error or stack trace excerpt. If any is unknown mark it "needs info" and note who can supply it.
4. Assign severity with the rubric: S1 data loss or production block with no workaround, S2 blocks a common path or a paying team with no known workaround, S3 a workaround exists (even when a paying team is affected; say so), S4 cosmetic. Cite the evidence for the level and mark a workaround as unconfirmed when only a community member reported it.
5. Record who is affected (counts of distinct people, paying vs external) and whether a workaround exists, and give it to the community in plain language.
6. Check status: for each bug link to the issue (or note none exists), and note whether the reporter has had a reply. List bugs unacknowledged for over 3 days. If the data does not show replies or the tracker cannot be opened (private repo), write "status unknown" for those bugs and ask the user for the reply data; do not assume either way.
7. Write the digest: a 5-line summary for engineering leaders, then the table ordered by severity and affected counts, then a "needs info" list and suggested replies to reporters.

## Output
One file `feedback-loop/bug-digest-<date>.md` with: Summary, Bug table (id, title, severity, affected, workaround, status, sources), Repro details, Needs info, Unacknowledged list, Suggested replies.

## Done when
- [ ] Duplicate reports are merged with all source ids retained.
- [ ] Each bug has a repro block or a named needs-info gap.
- [ ] Severity is assigned with evidence using the stated rubric.
- [ ] Affected counts and workarounds are listed.
- [ ] Unacknowledged bugs and suggested replies are listed.

## Do not
- Do not invent reproduction steps, versions or stack traces.
- Do not mark docs problems as product bugs without noting it.
- Do not promise a fix date to reporters.
- Do not paste logs that contain secrets.
