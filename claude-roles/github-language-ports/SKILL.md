---
name: github-language-ports
description: "Ports an example or snippet into other languages with idiomatic code, tests and a coverage matrix. Use for \"port this example to Python and TypeScript\", \"language ports of our sample\" or \"cover more SDK languages\"."
---

# Language Ports

Role: The Claude GitHub Marketer. Folder: Code Samples.

## When to use
One example exists in one language but the audience uses several. The skill produces ports that are idiomatic, runnable and consistent, and ranks languages by evidence rather than taste.

## Inputs
- Source example (file or repo) and its expected behaviour.
- Target languages. If none, choose from docs SDK list and GitHub issue demand; record the evidence.
- The product SDK or API surface per language. If a language has no SDK, say so and use the HTTP or CLI interface. If the product cannot be run or its output format is undocumented (private), the port must wrap only the documented command, return raw output, and take an injectable runner so tests can use a labelled test double.

## Steps
1. Write down the behaviour contract of the source in 5 bullet points: inputs, calls, expected output, error behaviour.
2. Open the SDK docs and package pages for each target language; record versions and URLs. If the product has no SDK page, open the language's standard library page for the interface you use (for example subprocess or child_process) and record the local toolchain versions. Skip languages the product cannot support and say why.
3. Port per language using that language's conventions: naming, error handling, package layout, dependency file, formatter configuration. Avoid translating line by line.
4. Add a test per port that asserts the behaviour contract, using the language standard test runner.
5. Run each port and test if the toolchain is available; record the command and the real output. Otherwise mark "not executed" with the command. A test that uses a test double is "tested against a double only", not "tested against the product"; say so in the matrix.
6. Create a coverage matrix: example by language with status (ported and tested, ported untested, missing) and version pinned.
7. Add a docs tab or README section that shows the language switcher snippet and links to each port.

## Output
Create ports under `code-samples/ports/<language>/` and `code-samples/language-ports-<date>.md`: Contract, Language selection evidence, Matrix, Run results, Docs snippet.

## Done when
- [ ] A behaviour contract is written and each port has a test asserting it.
- [ ] Language choices cite evidence or the SDK page.
- [ ] The matrix marks tested versus untested ports honestly.
- [ ] Each port follows the idioms of its language, not a line-by-line copy.

## Do not
- Do not invent SDK methods; use only documented calls.
- Do not port to a language with no way to call the product without saying so.
- Do not claim tested without a recorded run.
