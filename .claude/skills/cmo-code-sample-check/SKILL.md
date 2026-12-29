---
name: cmo-code-sample-check
description: "Audits every code sample in a tutorial, README or docs page for errors, outdated versions, missing imports and unverifiable claims, and returns a fix list with a pass or fail per sample. Use when someone says 'check our code samples', 'do these examples still work' or 'review this post before we publish'."
---

# Code Sample Check

Role: The Claude Devtool CMO. Folder: Technical Content.

## When to use
A tutorial or README is about to be published or has aged. Broken code is the fastest way to lose developer trust. The user has the content and, ideally, access to run it.

## Inputs
- The page or file to audit. If missing, ask for a URL or file.
- Current product version and docs. If missing, find the latest release on the product's repo or docs and record the URL.
- Environment to run samples. If you cannot run them, state that and perform static review only.

## Steps
1. Extract every code block, command and config snippet into a numbered inventory with its line location and stated purpose.
2. Find the current truth: open the latest docs, changelog and release notes for the product and each dependency. Record URLs and the version numbers you found. If the product is private, use the provided brief or quickstart as truth, say it is not externally verified, and verify only the generic dependencies (database, language) on their public docs.
3. Check each sample against that truth: command names and flags that exist, version numbers, install URLs, deprecated or removed features, missing imports or setup lines, secrets in plain text, and shell safety (for example piping curl to sh without a note).
4. If an environment is available, run each runnable sample in a clean directory and capture the real result. Generic samples (plain SQL on a scratch database) can be run even when the product cannot. Label the rest 'static review only'.
5. Check prose claims next to the samples: statements like 'fastest', 'zero downtime' or '10x' need a source. Mark each as supported, unsupported or contradicted by the docs.
6. Score each sample: pass, pass with changes, fail or not checked. Write the minimal fix for each failure as a diff-style before and after.
7. Summarise: counts per status, the highest risk issue, and what a human must still verify.

## Output
Write `technical-content/code-sample-check-<date>.md` with sections: Scope and versions checked (URLs), Sample inventory table (id, location, status, issue, fix), Prose claim check, Fix diffs, Summary and human to-do list.

## Done when
- [ ] Every code block in the source appears in the inventory.
- [ ] Each sample has a status and failures have a concrete fix.
- [ ] Version and command truth come from opened pages with URLs.
- [ ] Prose claims near samples are classified.
- [ ] The report separates samples that were actually run from static review.

## Do not
- Do not mark a sample as passing without running it or confirming each command in docs.
- Do not rewrite the whole article; return fixes only.
- Do not paste real credentials or tokens into output.
- Do not assume a flag exists because it seems logical.
