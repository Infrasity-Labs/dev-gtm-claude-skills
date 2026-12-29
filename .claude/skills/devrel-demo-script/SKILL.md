---
name: devrel-demo-script
description: "Writes a timed product demo script with narration, exact commands, expected screens and recovery lines, for 3 or 10 minute versions. Use when asked for a \"demo script\", \"product demo flow\" or \"show it working in minutes\"."
---

# Demo Script

Role: The Claude Head of DevRel. Folder: Demos.

## When to use
Someone must show the product to developers (sales call, talk, video, booth) and wants a repeatable flow that lands the value fast. The script is rehearsed by the presenter and tested on a clean machine.

## Inputs
- Product brief and the key feature to show. If missing, ask which single moment should make the viewer say "I want that".
- Audience and length: 3 minute or 10 minute. Default both, with the short one a cut of the long one.
- Environment: local terminal, cloud dashboard, sample database. If unknown, assume terminal plus a local sample database.

## Steps
1. Write the value moment in one sentence from the viewer perspective, such as "see lock risk before touching production". Everything in the script leads to it.
2. Define the starting state: installed version, sample data, config, terminal font size and prompt. List a reset command or script so the demo can be rerun cleanly.
3. Write the 3 minute script as a table: time, what the viewer sees, exact command, narration (spoken language), expected output. The value moment must occur in the first 90 seconds.
4. Write the 10 minute version by adding: the problem setup (60 seconds), a failure and rollback sequence, one integration (for example CI) and a short close with the next step.
5. Add a "go wrong" table: for each risky step list the likely failure, the recovery line to say aloud and the fallback (pre-recorded clip, screenshot). Mark all commands from docs as needing a clean-machine check.
6. Add narration rules: say what you will do before doing it, pause on outputs, no scrolling, use zoom on terminal, never say "just" or "simply".
7. Write the closing call to action tied to one measurable next step (run the quickstart, open an issue, join Discord), and a rehearsal checklist with timing marks.

## Output
One file `demos/demo-script-<date>.md` with: Value moment, Starting state and reset, 3 minute table, 10 minute table, Go-wrong table, Narration rules, Close and rehearsal checklist.

## Done when
- [ ] The value moment appears within the first 90 seconds of the 3 minute version.
- [ ] Each row has an exact command and expected output, or is marked unverified.
- [ ] A reset procedure and starting state are defined.
- [ ] A go-wrong table has a recovery line and fallback per risky step.
- [ ] Both a 3 minute and a 10 minute version exist.

## Do not
- Do not invent commands, flags or outputs; take them from docs or mark them unverified.
- Do not show production data or real credentials.
- Do not tour every feature; keep one story.
- Do not claim speed or safety numbers without a source.
