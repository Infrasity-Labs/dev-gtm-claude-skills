---
name: github-version-bumps
description: "Finds pinned versions in snippets, examples and docs, compares them with latest releases and produces a bump plan or patch. Use for \"update the versions in our examples\", \"our docs pin an old version\" or \"version drift check\"."
---

# Version Bumps

Role: The Claude GitHub Marketer. Folder: Code Samples.

## When to use
Examples pin an old product version, or dependencies in sample repos have drifted. After a release the team needs a precise list of what to update and what the breaking changes require.

## Inputs
- Release notes or changelog for the target version. Ask for the target version if missing; default to the latest release page.
- Package managers in use (go.mod, package.json, requirements.txt, Dockerfile, GitHub Actions `uses:`).

## Steps
1. Search for version pins with `rg` (or `grep -rn` if `rg` is missing) across files: `@v`, `@latest`, `==`, `FROM`, `uses:`, `go install`, `go-version`, `npm install`, and note file and line. Record counts.
2. Open the latest release page and the package registry page for the product and each dependency; record the version and date with URLs. If the product itself cannot be opened (private), write "latest not verified" for it, use the user-stated or changelog target, and still look up every real third-party dependency.
3. Build a table: location, current pin, latest, gap (patch, minor, major), and whether the changelog lists a breaking change that affects this usage.
4. Read the breaking-change notes and identify which snippets need more than a version change (renamed keys, deprecated commands). Cross reference each.
5. Order the bumps: safe patch and minor first, then majors with the code edit that must go with them.
6. Produce a patch (unified diff) or a list of exact line edits. If you apply them, run the snippet or example tests afterwards and record results.
7. Set up a recurring guard: Dependabot or Renovate config for the ecosystems found (open the tool docs and record the URL, or label the keys "not verified"), and a grep check in CI that flags version strings in docs. Run the grep once and report its result.

## Output
Write `code-samples/version-bumps-<date>.md`: Pin inventory table, Latest versions with URLs, Bump plan ordered, Breaking changes mapped to files, Patch or edit list, Guard config, Test results.

## Done when
- [ ] Every pin found has file, line, current and latest version.
- [ ] Latest versions come from opened pages with URLs.
- [ ] Major bumps list the required code changes alongside.
- [ ] A guard config and the test result (or "not run") are given.

## Do not
- Do not bump major versions without reading the changelog.
- Do not assume the latest version; read it.
- Do not touch lockfiles by hand.
