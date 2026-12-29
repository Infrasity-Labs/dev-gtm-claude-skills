---
name: cmo-api-examples
description: "Writes a library of short, copy-paste API and CLI examples for common developer tasks, with expected output, languages and error cases, ready for docs or an examples repo. Use when someone says 'we need API examples', 'write examples for each endpoint' or 'add recipes to the docs'."
---

# API Examples

Role: The Claude Devtool CMO. Folder: Docs & Onboarding.

## When to use
The reference docs list commands or endpoints but people cannot see how to use them in real tasks. The user wants a set of examples that are runnable and consistent. Verified examples are the goal, not volume.

## Inputs
- API reference, OpenAPI file, CLI help text or docs URL. If missing, ask for the reference location.
- Target languages or shells. If missing, choose the two most common for the audience and state them.
- Top tasks users do. If missing, derive them from the docs gap log or the product brief.

## Steps
1. List the surface: every command or endpoint, with the required parameters. Pick the 10 that cover the most common tasks and note the 'job' for each as 'I want to ...'.
2. For each example, write: the job title, prerequisites, a minimal call using realistic but fake data, the expected output, and one common error with its fix. Use environment variables for secrets.
3. Add one multi-step recipe (for example plan, dry run, apply, verify) that chains at least 3 calls with shared variables.
4. Check parameter names, flags and response fields against the reference you opened (record the URL). Mark each example 'verified against reference' or 'unchecked'.
5. If you can run it, run it and paste the actual output; otherwise mark the output 'illustrative' in the file.
6. Write one consistent naming scheme and layout for examples so they can be dropped into docs or a repo directory (`examples/<job>/`).
7. Provide a short index page and a checklist for maintainers to re-verify on each release.

## Output
Write `docs-and-onboarding/api-examples-<date>.md` with an index, the 10 examples and the recipe in the layout above, a verification table (example, checked against, status) and a maintainer checklist.

## Done when
- [ ] At least 10 examples and 1 multi-step recipe are present.
- [ ] Each example has a job statement, prerequisites, a call, expected output and a common error.
- [ ] The verification table states what each was checked against with a URL.
- [ ] Secrets are in environment variables, never inline.
- [ ] Outputs not run are labelled illustrative.

## Do not
- Do not invent endpoints, flags or fields.
- Do not show real tokens, even sample-looking ones.
- Do not present illustrative output as real output.
- Do not publish examples without a re-verify plan.
