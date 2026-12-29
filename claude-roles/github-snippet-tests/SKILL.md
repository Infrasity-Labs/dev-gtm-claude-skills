---
name: github-snippet-tests
description: "Extracts code snippets from README and docs and builds a test harness that runs them in CI, reporting which are broken. Use when someone says \"test our docs snippets\", \"do our examples still work\" or \"set up snippet CI\"."
---

# Snippet Tests

Role: The Claude GitHub Marketer. Folder: Code Samples.

## When to use
Docs and READMEs rot as the product changes. Users copy a broken snippet and leave. The skill finds every snippet, runs what can be run and produces a repeatable check.

## Inputs
- README and docs files or repo URL.
- Product install method and current version. Ask for the version if you cannot find it in releases.
- Which snippets need services (database, API key). If none stated, assume Docker for databases and skip those needing secrets, marking them "needs credentials".

## Steps
1. Find every fenced code block in README and docs (use `rg` or `grep -n` on triple backticks) and list them in an inventory with file, line, language and purpose. Record the product version they pin.
2. Classify each snippet: runnable as is, runnable with setup, needs secrets, illustrative only. Do not skip illustrative ones; mark them so reviewers know.
3. For runnable ones create a harness: a script per language (`bash -n` plus execution in a container for shell, compile and run for Go or Python, `yamllint` plus schema check for YAML) in a `snippets-test/` folder with one case per snippet.
4. Run the harness against the latest released version and record pass, fail and error text per snippet with the real command output. If the product or repo cannot be installed, still run every check that needs only the local toolchain (`bash -n`, `gofmt -e`, YAML parse), record the install failure as a failure with its error text, mark the rest "not run", and state that the latest version is not verified. Never stub the product and report a pass.
5. For each failure diagnose the cause (renamed command, removed flag, wrong version pin, typo) and propose a one-line fix; confirm against the changelog or docs and record the URL.
6. Write a GitHub Actions workflow that runs the harness on pull requests and weekly on a schedule, and opens an issue on failure.
7. Summarise coverage: snippets tested over total, with the untested ones named.

## Output
Write `code-samples/snippet-tests-<date>.md`: Inventory table, Classification, Harness description with files created, Results per snippet, Proposed fixes, CI workflow YAML, Coverage line.

## Done when
- [ ] The inventory lists every fenced snippet with file and line.
- [ ] Each tested snippet has a recorded pass or fail with error text.
- [ ] Each failure has a diagnosed cause and a fix.
- [ ] A CI workflow runs on pull requests and weekly.

## Do not
- Do not mark a snippet as passing without running it.
- Do not store secrets in the harness.
- Do not edit docs prose; fix only the code.
