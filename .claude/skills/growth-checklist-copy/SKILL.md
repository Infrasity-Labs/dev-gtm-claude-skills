---
name: growth-checklist-copy
description: "Writes in-product onboarding checklist copy for a developer tool: step titles, helper text, button labels, done states and completion message, ordered by time to value. Use when asked for \"checklist copy\", \"write our setup checklist\" or \"onboarding steps text\"."
---

# Checklist Copy

Role: The Claude Head of Growth. Folder: Activation.

## When to use
A team is adding or fixing an onboarding checklist in the app or docs. They know the activation moment and need the words, and the order, that move people to it.

## Inputs
- The activation moment and the steps needed to reach it (for example from `activation/aha-moment-finder-*.md`). Missing: infer from the brief and state it.
- The UI constraints: characters per label, tool used (docs, in-app, CLI output). Missing: assume 40 characters for titles, 90 for helper text.
- The tone and voice of the product (read the docs or site if public). Missing: plain, direct, second person.

## Steps
1. Define the checklist goal as one sentence: the user reaches the activation event. Everything that does not serve it is out or marked optional.
2. List the steps with the verb and the object, ordered by dependency then by effort. Keep it to 3 to 5 items. Put the easiest step first, or make step one already ticked (for example "Account created") to use progress momentum.
3. For each step write: title (verb first), helper text with the exact command or action, button or link label, time estimate in minutes if it can be defended (otherwise write "not estimated"), and what event ticks it done. If the exact command or doc link is not in the docs or brief, write it as a placeholder in angle brackets and list it under open questions; never invent syntax.
4. Write the done state for each step: a one-line confirmation that also points to the next step.
5. Write the stuck state: the message shown when a step is not done after a set time, with a link to the specific doc or a way to get help from a human. Name the trigger time.
6. Write the completion message that names what the user achieved and the next valuable action (invite a teammate, connect CI).
7. Check the copy: no step uses vague verbs ("explore", "get familiar"), commands are copy-pasteable or marked as placeholders, every step has an event for ticking, and titles and helper text fit the limits (count the characters with a tool, do not eyeball).
8. Return the copy as a table, plus a handoff note listing the events engineering must emit.

## Output
Write `activation/checklist-copy-<date>.md` with: Goal; Checklist table (title, helper text, button label, time, completes on event, done state, stuck state and trigger); Completion message; Events needed; Open questions for design.

## Done when
- [ ] The checklist has 3 to 5 steps and each begins with a verb.
- [ ] Every step has helper text with a concrete action or command, a done state and a stuck state.
- [ ] Each step names the event that completes it.
- [ ] The completion message points to the next valuable action.
- [ ] Character limits are respected or the assumed limits are stated.

## Do not
- Do not add steps that do not lead to the activation event.
- Do not use vague verbs or marketing language in helper text.
- Do not invent time estimates with no basis.
- Do not write commands you could not check against the docs or brief.
