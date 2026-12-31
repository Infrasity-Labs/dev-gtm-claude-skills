---
name: github-demo-gif-plan
description: "Plans a short demo GIF or video for a README: the story, the exact commands, the recording setup and the file budget. Use when asked \"make a demo for the README\", \"plan a terminal GIF\" or \"what should our demo show\"."
---

# Demo GIF Plan

Role: The Claude GitHub Marketer. Folder: READMEs.

## When to use
The README has no visual, or the visual is long and unfocused. The plan lets a developer or Claude record a 10 to 20 second demo showing the product's key moment.

## Inputs
- Product brief and the single feature to show. Ask which feature if not stated.
- Commands and sample project that really work. If the demo project does not exist, include building it as step zero. If the product cannot be run (private), plan from the brief and docs only, mark every output frame "capture from a real run", and say that nothing was executed.
- Placement: README top or docs page.

## Steps
1. Identify the "aha" moment: the one terminal or UI frame where the user sees value (for example a lock risk report). Write it in a sentence.
2. Write a shot list of 3 to 6 beats, each with the exact command typed, the expected output frame and its duration in seconds. Total under 20 seconds.
3. Specify a clean demo environment: terminal size (for example 100 columns by 28 rows; VHS has `Set Columns` and `Set Rows`), font size at least 16, light or dark theme, a neutral prompt, no personal paths or secrets. Hide setup lines (cd, prompt, clear) from the recording.
4. Pick the recording tool after reading its docs (for example asciinema with agg, VHS by Charm, or a screen recorder) and record the URL. Provide a script file (such as a VHS tape) when the tool supports it.
5. Set a file budget: GIF under 5 MB or use an MP4 or SVG alternative, and give the commands for optimisation. Add alt text for accessibility.
6. Write the README embed Markdown and a fallback text block showing the same output for readers who cannot play it.
7. Add a refresh rule: re-record when the command names or output format change, tied to the release checklist.

## Output
Write `readmes/demo-gif-plan-<date>.md`: Aha moment, Shot list table (beat, command, expected output, seconds), Environment spec, Tool and script, File budget, README embed with alt text and fallback, Refresh rule.

## Done when
- [ ] The aha moment is one sentence and the shot list totals 20 seconds or less.
- [ ] Commands are exact and match the product brief.
- [ ] Environment, tool script and file size budget are specified.
- [ ] Embed Markdown includes alt text and a text fallback.

## Do not
- Do not script output the real tool does not produce; mark unknown output as "capture from a real run".
- Do not show credentials or local usernames.
- Do not plan a demo longer than 30 seconds.
