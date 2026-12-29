---
name: cmo-demo-script
description: "Writes a timed demo script and shot list for a 2 to 5 minute product demo video, showing the problem, a real run, the result and a next step, with exact commands and narration. Use when someone says 'script our demo', 'write a demo video script' or 'what do we show in a product walkthrough'."
---

# Demo Script

Role: The Claude Devtool CMO. Folder: Creators & Video.

## When to use
The product needs a demo for the homepage, a launch or a creator. Developers trust real terminals over slides. The script must be runnable by the presenter, rehearsed and honest about what is shown.

## Inputs
- Feature to demo. If missing, ask for the single feature or flow.
- Audience and the platform (homepage, YouTube, conference). If missing, assume a homepage video for backend engineers.
- Working environment and sample project. If missing, define a minimal one and list the setup.
- The product binary and its documented commands. If the product cannot be run, label every product command unrun and describe the expected output in words; never write sample output for it.

## Steps
1. Write the one sentence promise: 'In 3 minutes you will see X'. The ending state must be visible on screen.
2. List the demo preconditions: versions, the sample database, seeded data, terminal font size, a clean shell and the exact starting state. Add a reset script or commands so every take starts the same.
3. Write the script as a table with columns: time, on screen action or command, status (run or unrun), narration. Structure: 0:00 to 0:15 the pain (a real failing or risky scenario), 0:15 to 1:30 the run, 1:30 to 2:30 the result and the safety net, 2:30 to 3:00 the next step with a single link. Scale proportionally for other lengths. Narration must not hard code a measured number; tell the presenter to read it from the screen.
4. Mark every command exactly as typed and the expected output. Run everything you can (the database setup, the reset script, the pain scenario) and paste real output with tool versions; label the rest 'unrun'. Re-run a timed step twice and report the spread.
5. Add the failure plan: what to say and do if a command fails, and a pre-recorded fallback clip.
6. Write a shot list: terminal, editor, dashboard, overlay text and zoom points. Add the caption and chapter titles.
7. Add a rehearsal checklist: two clean runs, timing within 10 percent, check that no secrets or private hostnames appear on screen.

## Output
Write `creators-and-video/demo-script-<date>.md` with sections: Promise, Preconditions and reset, Timed script table, Shot list, Failure plan, Captions and chapters, Rehearsal checklist.

## Done when
- [ ] The promise is a single sentence with a visible end state.
- [ ] The script table has times, commands and narration for the whole length.
- [ ] Commands are marked run or unrun.
- [ ] A reset procedure and a failure plan exist.
- [ ] The rehearsal checklist includes a check for secrets on screen.

## Do not
- Do not show mocked output as if it is real.
- Do not demo more than one main flow.
- Do not hide limits (beta features) when showing them.
- Do not include real credentials or customer data.
