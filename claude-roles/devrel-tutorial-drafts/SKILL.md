---
name: devrel-tutorial-drafts
description: "Drafts a hands-on developer tutorial with prerequisites, verified steps, expected output, troubleshooting and next steps. Use when asked to \"write a tutorial\", \"draft a getting-started guide\" or \"turn this use case into a how-to\"."
---

# Tutorial Drafts

Role: The Claude Head of DevRel. Folder: Content.

## When to use
A pain or use case is known (for example a common first task) and the team needs a tutorial a stranger can finish. The draft goes to an engineer for a run-through before publishing.

## Inputs
- Topic and target persona. If missing, ask the user for the one task the reader should complete.
- Docs URL, repo or install instructions. If unavailable, say commands are unverified and mark each one.
- Reader level and stack. If missing, assume a backend engineer who knows SQL and the terminal.
- Optional: top pains from a pain map to address in a troubleshooting section.

## Steps
1. Write the outcome in one sentence: "By the end you will have ...". Choose a concrete, finishable result that takes 15 minutes or less. If it takes longer, split into parts.
2. List prerequisites with a check command for each (for example `go version`) and the minimum version the docs state. If the docs state none, write "minimum version not verified". State what the reader does not need.
3. Open the product docs or repo and copy the real install and run commands. Record each URL opened. If you can run commands in the environment, run them and keep the real output; otherwise label commands "not run". If the docs or repo cannot be opened, use only commands the inputs state, label every command "unverified", and write "no source URL available" instead of a link.
4. Outline 5 to 9 numbered steps. Each step has: one action, the exact command or code block, the expected output, and one sentence on why it matters.
5. Add a "What can go wrong" section with the 3 most likely failures from the pain map, support threads or the docs, each with symptom, cause and fix.
6. Write a short intro (problem in 3 sentences, no history lesson) and a ending with the final working state, a link to related docs and one next tutorial.
7. Self-review: read the steps as a stranger and check that every file name, flag and path is introduced before use, that no step has two actions, and that the title includes the outcome and the product name. Put unresolved items in a review notes box for the engineer.

## Output
One file `content/tutorial-draft-<date>.md` with front matter (title, audience, time to complete, verified yes/no), the tutorial body, and a Review notes box listing unverified commands and open questions.

## Done when
- [ ] The tutorial states a concrete outcome and a time estimate.
- [ ] Every step has a command or code block and an expected output, or is explicitly marked unverified.
- [ ] Prerequisites include check commands and versions, or say "minimum version not verified".
- [ ] A troubleshooting section has at least 3 symptom, cause, fix entries.
- [ ] Source URLs for commands are listed, or the output says none is available, and unverified items are flagged.

## Do not
- Do not invent command flags, output text or file paths; copy from the docs or mark unverified.
- Do not pad with product history or marketing claims.
- Do not bundle several outcomes into one tutorial.
- Do not claim the tutorial was tested if no one ran it.
