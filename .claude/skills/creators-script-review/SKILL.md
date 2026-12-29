---
name: creators-script-review
description: "Reviews a creator's draft script or outline for accuracy, disclosure, clarity of the message and fit with the brief, and returns specific line-level comments. Use when someone says 'review this script', 'check the draft before they film', or 'give feedback on the sponsor segment'."
---

# Script Review

Role: The Claude Creator Manager. Folder: Scripts.

## When to use
A creator sent a script, outline or recorded rough cut before filming or publishing. The manager must give fast, kind and precise feedback, limited to what is agreed in the brief.

## Inputs
- The script or outline text. Required; ask for it if absent.
- The brief and talking points. If missing, use the product brief and note that it was used.
- Do and don't rules and the creator's reference video.
- Deadline for feedback.

## Steps
1. Read the script once for the viewer's experience, then once against the brief. Note the length of the sponsor segment and where it sits. If there is no sponsor segment or disclosure, record that as the first finding.
2. Mark each issue as Must fix (inaccurate claim, missing disclosure, wrong product name or link, safety or legal), Should fix (unclear message, no demo, no call to action) or Could improve (hook, pacing).
3. For every Must fix, quote the line, say what is wrong, cite the correct fact with its source and propose replacement wording in the creator's voice.
4. Check the five points: disclosure, key message appears, product shown working, honest limits not hidden, and a clear next step with the link.
5. Verify any technical statement by running the command or opening the docs page, and record the URL. If you cannot verify, write 'cannot confirm'. If the product cannot be run, write 'product not run' for the demo check.
6. Keep feedback short: at most five Must/Should items and three Could items. Praise two things that already work so the creator knows what to keep.
7. Write a reply message to the creator that thanks them, summarises the main change, and gives the turnaround for the next review.

## Output
File `scripts/script-review-<creator>-<date>.md`: summary verdict (approve, approve with changes, revise), issues table (priority, quote, problem, fix, source), what works, and the message to the creator.

## Done when
- [ ] Each issue has a priority, the quoted line and a proposed fix.
- [ ] Factual issues cite a docs page or a command result.
- [ ] The five-point check is completed.
- [ ] At most five Must or Should items are listed and the file includes two positive notes.
- [ ] A ready-to-send message accompanies the table.

## Do not
- Do not rewrite the whole script in your voice.
- Do not ask for opinion changes; limit edits to accuracy and rules.
- Do not approve a script with missing disclosure.
