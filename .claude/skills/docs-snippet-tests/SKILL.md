---
name: docs-snippet-tests
description: "Designs a test harness and CI job that run the code snippets in docs so broken examples fail the build. Use when asked 'test our docs code', 'stop snippets from rotting' or 'add CI for docs examples'."
---

# Snippet Tests

Role: The Claude Docs Lead. Folder: Code Samples.

## When to use
Samples have broken after releases and the team learned it from users. The owner wants an automated, minimal way to execute snippets on each release or pull request.

## Inputs
- Docs repo layout and snippet formats (fenced blocks, included files, notebooks). If missing, scan the repo and report the formats found.
- Languages and CI system (GitHub Actions or other). If unknown, default to GitHub Actions and state it.
- How to authenticate or mock the product in CI. If unknown, propose a sandbox or recorded-response approach and flag the choice for the owner.

## Steps
1. Inventory snippets with file, language and kind (command, program, config, output). Count them by language.
2. Classify each as runnable, runnable with sample data, illustrative only or destructive. Add an explicit marker syntax such as a code fence attribute or comment so authors declare intent.
3. Choose the extraction method: snippets live as real files included by the docs (preferred), or fenced blocks are extracted by a script. State trade-offs.
4. Write the runner design: one container per language, pinned versions, env vars from CI secrets, timeout, and output assertion (exact, regex or exit code only).
5. Write the CI workflow file (for example `.github/workflows/docs-snippets.yml`) and the runner script, using real syntax for the chosen system.
6. Define failure handling: who is notified, how flakiness is quarantined, and a nightly run against the latest release to catch drift.
7. Run the harness on three snippets locally if you can; report the result. Otherwise list the commands to verify.

## Output
Write `code-samples/snippet-tests-<date>.md` with: inventory table, marker syntax, design, the workflow and runner code in full, rollout plan in three stages, and verification status.

## Done when
- [ ] The inventory counts snippets by language and runnable class.
- [ ] A marker syntax is defined and shown in an example.
- [ ] The CI workflow and runner code are complete and use the stated CI system.
- [ ] Verification status states what was run and what was not.

## Do not
- Do not run destructive snippets in CI.
- Do not store real secrets in the repo.
- Do not assert on fragile output such as timestamps.
