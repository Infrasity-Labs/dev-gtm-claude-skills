---
name: github-readme-rewrite
description: "Rewrites a repo README so the first screen states the problem, the proof and the first command. Use when someone asks to \"rewrite our README\", \"fix the top of our README\" or \"make the repo convert\"."
---

# README Rewrite

Role: The Claude GitHub Marketer. Folder: READMEs.

## When to use
A README is vague, feature-listed or buried, and the repo gets visits but few clones or stars. The rewrite keeps true facts and restructures for a developer deciding in 10 seconds.

## Inputs
- Current README (file or URL)..
- Product brief with audience, differentiator and real commands. Ask for the install command if not verifiable.
- Optional: one real terminal output or screenshot. If none exists, specify what to capture and leave the slot as a clearly marked capture instruction, never fake output.

## Steps
1. Read the README and the repo (root files, docs links, examples) so every claim you keep is true. Record URLs. If the repo cannot be opened (a private repo), say so, label every fact "based on supplied data" or "based on the brief", and list the repo, docs links and release assets as "not verified" in the output.
2. Read the READMEs of two well-regarded, comparable repos (researched fresh, URLs recorded) and note structural patterns, not wording.
3. Write the first screen: name, a one-line promise naming the user and the pain, 3 to 4 badge slots, a proof line (real number or capability, sourced from the brief), and a visual slot.
4. Add a "Quickstart" with at most 5 copy-pasteable lines that reach a visible success, and say what the user should see at the end.
5. Add "Why" with three concrete differentiators, "How it works" in 4 lines or a diagram description, links to docs, examples and community, then Contributing and License.
6. Check every command and link against the repo or docs. Where you cannot verify, flag in a review list rather than guess. If sources disagree on command names or versions (for example a release diff renames a command), write the README for the release it will ship with, say which release in the output, and list the disagreement.
7. Produce a before and after note explaining each structural change in one sentence.

## Output
Write `readmes/readme-rewrite-<date>.md` containing the full new README in a code fence, then: Change log (what and why), Unverified claims list, Assets to capture.

## Done when
- [ ] The first 15 lines hold the promise, install or run command and a proof element.
- [ ] The Quickstart is 5 lines or fewer and ends with the expected result (real output, or a marked capture instruction when no real run exists).
- [ ] No claim exists that is not in the source material; unverified items are listed.
- [ ] A change log explains each structural change and two comparison READMEs are cited.

## Do not
- Do not invent benchmarks, customers or star numbers.
- Do not copy sentences from other READMEs.
- Do not delete licence, security or contribution sections.
