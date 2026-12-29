---
name: docs-language-ports
description: "Ports a verified code sample into other languages idiomatically and records the differences and a parity checklist. Use when asked 'add Python and Node versions', 'port this sample to Go' or 'ship samples in every language'."
---

# Language Ports

Role: The Claude Docs Lead. Folder: Code Samples.

## When to use
One reference sample exists and developers use several languages. The owner wants parity with correct, idiomatic ports, not line-by-line translation.

## Inputs
- The source sample and its expected output (for example a sample from the sample writer). If missing, ask for the canonical one.
- Target languages and versions, ranked by user share. If unknown, use the languages in the brief and check SDK docs for what is supported.
- Official SDK or HTTP library choice per language.

## Steps
1. Confirm the source behaviour in plain steps. The ports must do exactly the same things, in the same order, producing the same output.
2. Choose per language the standard HTTP client or official SDK and the standard way to read environment variables and handle errors.
3. Write each port idiomatically: naming, error handling, async style and formatting follow that language's norms. Do not copy the source structure.
4. Check each port by running or compiling it where possible; note the toolchain version. If the real service is unavailable, run against a labelled stand-in and say so; if you cannot run at all, mark not run and list the exact command.
5. Build a parity table: step, source behaviour, each language, differences such as retries, pagination or types.
6. Note per-language prerequisites, install commands and gotchas such as async, TLS, proxy or module setup.
7. Write the tabbed-snippet front matter or markup the docs site supports, and a naming convention for sample files.

## Output
Write `code-samples/language-ports-<date>.md` with: source summary, one section per language (install, code, run, expected output), a parity table and a run-status table.

## Done when
- [ ] Every target language has code, install notes and expected output.
- [ ] A parity table shows that each port performs the same steps.
- [ ] The run-status table separates run from not run.
- [ ] Ports use idiomatic error handling for their language.

## Do not
- Do not machine-translate line by line.
- Do not claim parity without checking each step.
- Do not use unofficial libraries without saying so.
