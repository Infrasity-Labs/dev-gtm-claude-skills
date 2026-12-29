---
name: devrel-live-coding-plan
description: "Plans a live coding session with checkpoints, a safety net, audience interaction and a time budget. Use when asked for a \"live coding plan\", \"stream a build\" or \"workshop code-along\"."
---

# Live Coding Plan

Role: The Claude Head of DevRel. Folder: Demos.

## When to use
A developer will code in front of an audience (meetup, workshop, stream, onboarding session) and needs a plan that survives typos, bad wifi and time overruns. Use it with a demo repo.

## Inputs
- Topic, outcome and session length (for example "build a safe migration pipeline in 40 minutes"). If missing, ask for the one working result the audience should see.
- Repo or starter code, if any. If none, use the demo repos skill output or plan a starter.
- Format: stage, online stream, workshop with attendees coding along.

## Steps
1. State the outcome and split it into 5 to 7 checkpoints, each a runnable state (for example "migration plan printed"). Each checkpoint gets a git tag or branch name.
2. Write the time budget with 20 percent slack. Mark the checkpoints that can be skipped by jumping to the next tag, and the minimum viable ending.
3. For each checkpoint give: what you type (snippets prepared in a file for paste or an editor snippet), what you explain, what should print, and the common mistake.
4. Prepare the environment: font size, theme, terminal zoom, notifications off, dependencies cached offline, a second machine or recording as backup, and a pinned versions list.
5. Plan the safety net: the rule "if stuck more than 60 seconds, checkout the next tag", a prepared failure you can use on purpose, and what to say when something breaks.
6. Plan audience interaction: 3 questions or polls at checkpoints, a chat or helper to watch the Q&A, and for workshops a TA plan with a help signal and a prerequisites email sent 3 days before.
7. Write the post-session assets: repo with the tags, a recording and a short written recap with the pain-based follow-up links.

## Output
One file `demos/live-coding-plan-<date>.md` with: Outcome, Checkpoint table (tag, time, typed snippet, explanation, expected output, mistake), Time budget and skip rules, Environment checklist, Safety net, Interaction plan, Post-session assets.

## Done when
- [ ] There are 5 to 7 checkpoints, each with a named tag or branch.
- [ ] The time budget includes slack and a minimum viable ending.
- [ ] The safety net says exactly what to do when stuck and when offline.
- [ ] An environment checklist covers fonts, dependencies and notifications.
- [ ] Audience interaction and post-session assets are planned.

## Do not
- Do not plan to type long code blocks live without prepared snippets.
- Do not rely on live network access without an offline fallback.
- Do not skip a dry run on a clean machine.
- Do not invent versions; read them from the repo.
