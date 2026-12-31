---
name: docs-breaking-changes
description: "Audits a release for breaking changes and writes a precise breaking-changes page with who is affected, how to detect it, and the fix. Use when asked 'what breaks in 1.0', 'list breaking changes' or 'is this a major version'."
---

# Breaking Changes

Role: The Claude Docs Lead. Folder: Changelog.

## When to use
A release changes flags, config, output, defaults, schema or API behaviour. The owner needs to find every break, including subtle ones, and tell users how to cope.

## Inputs
- Diff, PR list and changelog. If missing, ask for the tags and diff the CLI help, config schema and API spec between versions.
- Versioning policy (semver or other). If unknown, state the assumption.
- Telemetry or customer info on usage of affected features, if any.

## Steps
1. Compare the two versions on six surfaces: CLI flags and commands, config format, environment variables, API requests and responses, output formats, and default values. Note each difference with source evidence. For a surface with no evidence write "not evidenced" or "not verified"; do not guess. If other evidence (tickets, current docs) contradicts the diff, record the contradiction as a question.
2. Classify each difference: removed, renamed, changed meaning, changed default, stricter validation, behaviour change. Look specifically for silent changes where nothing errors.
3. For each break write: who is affected, how to detect it (a command, grep or error message), the fix, and whether an automated migration exists.
4. Rate each by blast radius: blocks upgrade, breaks some setups, cosmetic.
5. Check semver: if a break exists in a minor release, say so and recommend a version bump or a compat flag.
6. Write the page in an order of severity, with before and after code for each. Where the source gives no exact syntax, use an annotated text block and say "not in the source"; never invent code.
7. List what you could not verify and the question for the maintainer.

## Output
Write `changelog/breaking-changes-<date>.md` with: summary table (change, surface, affected, detect, fix, severity); detailed sections with before and after; semver assessment; unverified items.

## Done when
- [ ] Each break has an affected audience, detection method, fix and severity.
- [ ] Silent behaviour changes are explicitly searched for and reported or ruled out.
- [ ] The semver assessment is stated with reasons.
- [ ] Before and after code is included for each break.

## Do not
- Do not classify breaking changes as improvements.
- Do not invent detection commands.
- Do not omit a break because it is small.
