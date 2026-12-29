---
name: github-release-notes
description: "Turns merged PRs and commits into GitHub release notes that lead with user benefit, flag breaking changes and credit contributors. Use for \"write release notes\", \"draft the GitHub release for v1.0\" or \"summarise this release\"."
---

# Release Notes

Role: The Claude GitHub Marketer. Folder: Releases.

## When to use
A tag is ready and the release body is empty or is an auto-generated commit list. The audience is users deciding whether to upgrade, so notes lead with what changes for them.

## Inputs
- Version range or tags to compare, and PR list or changelog. Ask for the previous tag if missing.
- Real measurements behind any performance claim: workload, hardware or command, and result. A bare number such as "about 3x faster" with no method is not a measurement; leave it out and list it.
- Previous release notes for tone. Read the last two if the repo can be opened; otherwise say "tone reference not opened" and use plain Markdown.

## Steps
1. Open the previous two releases and the compare view (`compare/<old>...<new>`) if the repo is reachable, and record the URLs. If the repo cannot be opened, write "not executed: <page>" in the Verification list and work only from the provided change list.
2. Check whether the repo has `.github/release.yml` or whether GitHub's "Generate release notes" output exists (it lists merged PRs, contributors and a full changelog link: https://docs.github.com/en/repositories/releasing-projects-on-github/automatically-generated-release-notes). Use it as raw material only, never as the final text.
3. Group changes: Highlights (max 3), Breaking changes, Deprecations, Features, Fixes, Docs and chores. Drop pure internal chores. If the version is a pre-release or release candidate, say so in the first line.
4. Write each highlight as benefit first, then how to use it, with a 1 to 3 line command or code example copied from the change list. Never invent flags or output.
5. Put breaking changes above Features with the old and new form and a link to the upgrade guide (or the line "Upgrade guide: needed, not yet written"). Put deprecations next, with the removal version.
6. Link each item to its PR or issue and credit the author by GitHub handle. If the input gives a number but the repo cannot be opened, write the number and "link not opened". If an item has no PR or issue in the input, write "no PR in input" and add it to Open questions. Mark first-time contributors only when the input says so. Per GitHub docs, @mentioning people in the body adds a Contributors avatar list to the published release (https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).
7. Add install or upgrade commands, supported platforms and checksum notes only from the release assets list. If the assets list was not opened, write "assets not opened" and include only commands named in the input.
8. Check every claim: numbers need a source line in the input and commands must match the change list. Move anything unverified out of the body into a "Left out" list.

## Output
Write `releases/release-notes-<version>-<date>.md`: the full Markdown body ready to paste, then a Verification list (claim, source, or "not executed"), a Left out list and Open questions for maintainers.

## Done when
- [ ] Highlights are three or fewer and lead with a user benefit plus a working example.
- [ ] Breaking changes and deprecations are clearly separated with old and new forms.
- [ ] Every item links a PR or issue, or is marked "no PR in input" and listed in Open questions, and contributors are credited.
- [ ] No claim without a source in the input; omissions are listed.

## Do not
- Do not paste raw commit messages.
- Do not invent performance numbers or asset names.
- Do not hide breaking changes below the fold.
- Do not treat the auto-generated notes as finished.
