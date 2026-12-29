---
name: launch-lessons-doc
description: "Writes a blameless launch retrospective: what worked, what did not, evidence, decisions and a reusable playbook for the next launch. Use when the user says \"run the launch retro\", \"write up lessons learned\" or \"what do we do differently next time\"."
---

# Lessons Doc

Role: The Claude Launch Lead. Folder: Recap.

## When to use
The launch is over and the team will forget details within two weeks. A short, evidence-based retro preserves what happened while memory is fresh, and turns it into changes in the next plan. The input is the plan, the report, the thread logs and the team notes.

## Inputs
- The launch brief, targets and run sheet (see Launch Brief, Launch Targets, Hour-by-Hour). If missing, rebuild the plan from what the user tells you.
- The launch report and spike analysis, with numbers. If missing, ask for a data export or state that the retro is qualitative.
- Team notes, chat export, comment threads, support tickets. If none, prepare the retro questions for the team to answer first.

## Steps
1. Write the timeline of the launch from the notes: preparation, key events on the day, incidents and the response, with timestamps and sources. Mark each entry as observed (visible in data or logs), reported (stated in a note or by a teammate) or recalled (memory only).
2. Compare plan against actual for each channel: what was planned, what happened, the gap and the cause. Use numbers from the report only. If no numeric targets existed, write "target not set" and use actual versus baseline as the gap.
3. Separate outcomes from decisions. For each major decision (date, channels, pricing, copy) write what was known at the time and whether it was a good decision given that, regardless of the result.
4. Collect the team input by role with five questions: what surprised you, what took longer than expected, what would you cut, what would you repeat, what do you need before next time. If you cannot interview, list the questions and wait.
5. List the 5 things that worked with evidence and the 5 that did not, each with a cause identified by asking why until the cause is a process or decision, not a person. Keep the tone blameless.
6. Turn the lessons into a playbook: a checklist of changes for the next launch, with an owner (a role if no names are given) and an absolute due date for each, the assets to reuse and the assets to retire, and an updated risk list.
7. Publish a one-page summary for leadership and mark what is still unknown and what measure will show it.

## Output
One file `recap/lessons-doc-<date>.md` with: One-page summary, Timeline, Plan versus actual by channel, Decisions review, Team input, What worked and what did not with evidence, Playbook changes with owners and dates, Open unknowns.

## Done when
- [ ] The timeline entries are tagged observed, reported or recalled.
- [ ] Plan versus actual covers every planned channel with the gap and cause.
- [ ] At least five worked and five did not items each have evidence.
- [ ] Playbook changes have an owner and a date.
- [ ] The tone is blameless and no individual is named as a cause.

## Do not
- Do not blame individuals.
- Do not rewrite history to fit the result.
- Do not invent quotes from the team.
- Do not leave lessons without an owner.
