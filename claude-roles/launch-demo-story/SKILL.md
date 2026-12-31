---
name: launch-demo-story
description: "Writes the demo narrative for a developer launch: the scenario, the beat-by-beat sequence, the exact commands and the failure moment that proves the product. Use when the user asks \"what should the launch demo show\", \"script the demo\" or \"storyboard the product tour\"."
---

# Demo Story

Role: The Claude Launch Lead. Folder: Story.

## When to use
The product has a new feature and the team needs one demo that works in a 90 second video, a live call and a README gif. The demo story decides which pain is shown, which commands are typed and what the audience sees at the climax. Video and screenshot assets depend on it.

## Inputs
- The product and the new feature (the shadow run feature). Ask one question if the feature is unclear: "What can a user do today that they could not do last release?"
- A working install or a description of the real command output. If you cannot run the product, mark every output block "illustrative, replace with a real recording", and mark any command name or flag you are not sure exists as a placeholder to confirm with the owner.
- The audience persona from the launch brief. If missing, assume a backend engineer at a 20 to 300 engineer company.

## Steps
1. Choose the scenario: a concrete, relatable problem the persona has had (for example a migration that locked a hot table). Write it as one sentence in the second person.
2. Write the before state in numbers or visible pain from the user inputs only: what would normally happen, how long it takes, what breaks. If no numbers were supplied, describe behavior, not statistics.
3. Break the demo into 5 to 7 beats, each with: what is on screen, the exact command or click (typeable text or a named key or tab, never "show the dashboard"), what the viewer should notice, and a time budget summing to 90 seconds. Open with the pain, not the logo, and put the new feature before the 45 second mark.
4. Write the climax: the moment the tool prevents or catches something. Specify the failure to stage (for example a risky migration flagged before apply) and how to make it reproducible with a seed repo or script.
5. Specify the setup: repo state, sample data, terminal font size and theme, window size, environment variables, and a reset script so the demo can be replayed identically.
6. List what to cut if time runs short and the three questions a skeptic will ask while watching, with the beat that answers each.
7. Write the one-sentence closing action (the single command or URL the viewer should use next) and confirm it matches the goal in the launch brief. If there is no brief, state the goal you assumed. Flag any known friction on that path, such as a slow quickstart.

## Output
One file `story/demo-story-<date>.md` with: Scenario sentence, Before state, Beat table (beat, time, screen, exact command, notice), Climax and how to stage it, Setup and reset checklist, Cut list, Skeptic questions mapped to beats, Closing action.

## Done when
- [ ] The beat table has 5 to 7 beats whose times add up to 90 seconds or less.
- [ ] Every beat names an exact command or click, not a description of one.
- [ ] The new feature appears before the 45 second mark and the climax is reproducible via a setup list.
- [ ] Outputs not taken from a real run are labelled illustrative.
- [ ] The closing action is a single command or URL.

## Do not
- Do not invent benchmark numbers or customer results.
- Do not open with company history or logos.
- Do not show features that are not shipping on launch day.
- Do not leave setup undefined; a demo that cannot be reset is not done.
