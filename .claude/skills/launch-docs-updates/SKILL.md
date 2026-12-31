---
name: launch-docs-updates
description: "Audits the docs against the launch and produces a prioritized docs change list: quickstart, install, new-feature pages, migration notes and broken links. Use when the user says \"get the docs ready for launch\", \"docs audit before release\" or \"update the quickstart\"."
---

# Docs Updates

Role: The Claude Launch Lead. Folder: Assets.

## When to use
Launch traffic lands on the docs, and the first 15 minutes decide activation. The docs must match the release, and the quickstart must work on a clean machine. The user has a docs site and a feature list but nobody has walked the path as a stranger.

## Inputs
- The docs site URL or folder, and the release notes (where the quickstart takes 25 minutes today). If missing, ask for the docs URL. If the site is not live yet, audit the draft folder; only with the user's agreement, audit a real public stand-in quickstart and label every finding "stand-in, not our docs".
- Support questions, GitHub issues or Discord threads about setup. If none, state that the audit is based on the walkthrough only.
- Launch call to action: the path the launch sends people down.

## Steps
1. Write the launch path as a list of pages a visitor will pass through: landing, install, quickstart, first success, new feature page, pricing, support. Open each, record its URL and time how long each step takes you.
2. Walk the quickstart literally as a new user on a clean environment or container if tools allow. Note every error, ambiguous step, missing prerequisite and time. State the environment used (clean or not), and for each step whether it was run, failed or not run with the reason. Where you cannot run it, review it by reading and mark findings "unverified".
3. Check for staleness: version numbers, command names and flags against the release notes, screenshots that show old UI, links that 404 (request every link on the launch path pages and record the status codes; ignore non-navigable resource hints), and search for the old product terms. Compare the sample output on the page with the real output where you ran it.
4. Identify missing pages for what ships: new feature reference, upgrade or migration guide, a troubleshooting page for the top three support questions, a changelog entry, an FAQ link.
5. Prioritize changes P0 (blocks a first run), P1 (confusing), P2 (polish). Each item has page URL, problem, exact fix text or instruction, owner and effort in hours.
6. Propose a goal for time to first success (the user decides the number) and the two cuts that would reduce it most, such as a one-line install and a pre-filled sample project.
7. Add a freeze rule: no P0 or P1 open at launch minus 3 days, and a pre-launch re-walk checklist.

## Output
One file `assets/docs-updates-<date>.md` with: Launch path with URLs and timings, Walkthrough log, Findings table (priority, page, problem, fix, owner, effort), Missing pages list, Time-to-first-success proposal, Freeze rule and re-walk checklist.

## Done when
- [ ] Each page on the launch path was opened and its URL and a time or note recorded.
- [ ] The quickstart walkthrough log lists each step with a result or states it was reviewed by reading only.
- [ ] The findings table has priorities, exact fixes and owners.
- [ ] Missing pages for the new release are listed.
- [ ] A freeze rule and a re-walk checklist are present.

## Do not
- Do not report a bug you did not observe or reproduce.
- Do not rewrite the whole docs; scope to the launch path.
- Do not propose changes without exact text or instruction.
- Do not touch the live docs unless the user asks.
