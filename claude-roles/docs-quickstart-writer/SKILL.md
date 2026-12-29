---
name: docs-quickstart-writer
description: "Writes or rewrites a quickstart that reaches a verified first success in about five minutes, with copy-paste steps and expected output. Use when asked 'write our quickstart', 'our quickstart takes 25 minutes' or 'rewrite getting started'."
---

# Quickstart Writer

Role: The Claude Docs Lead. Folder: Quickstarts.

## When to use
A product has a quickstart that is long, outdated or untested, or has none. The owner can run the product, or can supply the commands and the real output.

## Inputs
- Current quickstart if any. If none, write from the brief and the install docs.
- Product brief and the one thing a user should see working at the end. If unclear, ask: what is the smallest visible success?
- Working commands and real output. If the product cannot be run, mark every output block 'not verified' and list the commands to confirm.

## Steps
1. Define the target reader (language, OS, existing knowledge) and the finish line in one sentence, such as 'a migration planned and applied on a local Postgres'. Put the time promise last, only once steps are counted.
2. List prerequisites as a checklist with version and a command to check each. Remove anything not strictly needed.
3. Cut the path to the shortest one: one install method, defaults everywhere, a throwaway local database or sandbox, no choices before first success.
4. Write each step as one action, one command block, one expected output block and one fix line for the most common failure. Use real flags and file names from the product; check them against the --help text or source if available, otherwise against the release notes, and label anything still unconfirmed 'not verified'. Never write sample output text you cannot source: describe what to look for and label it.
5. Add a check step that proves success with an observable result the reader can compare.
6. Add a short 'what you just did' paragraph and 3 next links (first real use case, concepts, CI). Cut everything else.
7. Estimate time by counting commands and waits, label it an estimate, and list what a tester must run to measure it.

## Output
Write `quickstarts/quickstart-writer-<date>.md` containing the final quickstart page ready to paste, then a 'Changes and open verification' section listing removed content, assumptions and commands not run.

## Done when
- [ ] The page has prerequisites, numbered steps, expected output per step and a success check.
- [ ] Each step contains exactly one primary action and one copy-pasteable command block.
- [ ] Any command or output not verified is explicitly labelled.
- [ ] The time claim is labelled an estimate and justified by step count.

## Do not
- Do not invent flags, file names or output; wrong examples are worse than gaps.
- Do not offer three install options in the quickstart.
- Do not bury success behind configuration the reader does not need yet.
