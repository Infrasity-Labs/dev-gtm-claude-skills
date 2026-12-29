---
name: creators-demo-access
description: "Prepares everything a creator needs to try the product before filming: test account, sample project, quickstart path, known issues and a support contact. Use when someone says 'set up access for the creator', 'creator onboarding for the demo', or 'make sure they can run it'."
---

# Demo Access

Role: The Claude Creator Manager. Folder: Briefs.

## When to use
A creator is booked and will use the product on camera. A broken install or a 25 minute first run ruins a video, so the manager prepares a fast, tested path and a human to ask.

## Inputs
- Product brief and quickstart steps (where first run takes 25 minutes today).
- Access options: free licence, cloud workspace, sandbox database. Ask the user what can be granted.
- Support contact with response time.
- Creator's setup, if known (operating system, editor, database). Ask the creator in the access message if not known.

## Steps
1. Run the quickstart yourself, or ask the user for the latest run time and blockers. If you cannot run it, say so in the file and list what is untested.
2. Define the fastest honest path to a visible result: minimal steps, a sample project and a demo script of the first 5 minutes. Use exact commands only if the inputs give them; otherwise write the action with a placeholder marked 'confirm syntax with the team'. Set a target of under 10 minutes, label it as a target (never as measured), and list what to cut from the current path.
3. Write the access package: account or licence details (as placeholders that the user fills at send time, never real credentials in the file), repo link, sample data and a preloaded demo where possible.
4. Add environment notes: supported versions, operating systems, ports and the commands to verify the install.
5. List known issues and workarounds, with a note of what is beta and should not be demoed as stable.
6. Write the message to the creator: what is included, how long setup takes, a named human to contact, a response time, and a 'send me a screen recording if it fails' line.
7. Add a readiness checklist for the team: test the package from a clean machine, test with each supported database, and check the creator received it 7 days before the filming date.

## Output
File `briefs/demo-access-<creator>-<date>.md`: fastest path with commands, access package list, environment notes, known issues, creator message, team readiness checklist.

## Done when
- [ ] The fastest path lists concrete steps or commands with an expected time, labelled target or measured.
- [ ] Known issues and beta features are listed.
- [ ] The creator message names a contact and a response time.
- [ ] No real credentials appear in the file.
- [ ] A team checklist with a lead time before filming is included.

## Do not
- Do not claim a run time that nobody measured.
- Do not share production data or shared admin credentials.
- Do not ask the creator to debug the product unpaid.
