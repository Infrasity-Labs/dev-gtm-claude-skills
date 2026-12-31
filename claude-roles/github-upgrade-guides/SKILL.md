---
name: github-upgrade-guides
description: "Writes an upgrade guide for a release with breaking changes: steps, before and after code, a codemod or checklist, and rollback advice. Use for \"write the migration guide\", \"upgrade guide for 1.0\" or \"document breaking changes\"."
---

# Upgrade Guides

Role: The Claude GitHub Marketer. Folder: Releases.

## When to use
A major or breaking release will fail users silently if the path is unclear. The guide lowers support load and trust loss. It is based on the real diff, not on memory.

## Inputs
- Change list with breaking and deprecated items.
- Compare view or PRs for each breaking change. If they cannot be opened, write "PR not opened" per item and use only the change list wording. Ask for access if the change list is vague.
- Supported upgrade paths (from which versions). Default: from the last minor of the previous major, here the "from" version in the change list title.
- Sample files that use the product to test the codemod on.

## Steps
1. List each breaking and deprecated item and open its PR or docs. Record URLs. Note exactly what was removed or renamed. For each runtime requirement (language version), open the language's own docs once, for example https://go.dev/doc/modules/gomod-ref for the Go `go` directive. Say if the target is a release candidate: https://go.dev/ref/mod#versions says a pre-release suffix means the version is unstable.
2. For each item write: what changed, who is affected, how to detect it (grep pattern, command, or error text), the before and after code, and the deadline for deprecations. If the exact error text is not in the input or docs, write "error text not verified" and give a grep or command instead. Never guess an error message.
3. Order the guide by the sequence a user should follow: prerequisites (runtime versions), install, config changes, command changes, code changes, verify. Check each sample file: say which items touch it and which do not. If the diff does not mention a change to an API or action you see in a sample, say "not changed in the change list; confirm against docs" and do not call it non-breaking.
4. Write a verification section: commands to run after upgrade and the success signal taken from the input, plus the 3 most likely failures (from the items above) and their fixes.
5. Write the rollback section: how to pin the old version and what state may need restoring (for example the backed up config). Warn about one-way data changes only if the source says so; otherwise say "none stated in the change list".
6. Where a change is mechanical, supply a script (portable `sed -E` or a small program; BSD sed has no `\b` or `-i` without an extension, so use `[[:space:]]` classes and write to a new file). Copy the sample files into a temp dir, run the script, show the real `diff`, run it a second time to prove it is idempotent, and test one edge case (a nested key or an already converted file). Keep `.bak` files. If you cannot run it, write "not executed".
7. Add a short TL;DR table at the top: item, effort in minutes, action. Say plainly that the minutes are estimates unless measured.
8. Add a Sources list: every page opened, plus "not opened" for the rest.

## Output
Write `releases/upgrade-guide-<from>-to-<to>-<date>.md`: TL;DR table, Prerequisites, Steps per breaking change with before and after and detection, Verify, Rollback, Codemod (script, command run, real diff output), Sources, and a Not executed / not verified list.

## Done when
- [ ] Every breaking and deprecated item appears with before and after code.
- [ ] Detection method (grep, command or error text) is given for each.
- [ ] There is a verification section and a rollback section.
- [ ] The TL;DR table lists effort per item and states if effort values are estimates.
- [ ] Any codemod was run on sample files and the real diff output is shown, or the guide says "not executed".

## Do not
- Do not describe a change you did not find in the diff or docs.
- Do not ship a codemod without testing it on a sample.
- Do not call a change non-breaking without checking.
- Do not invent error messages, upgrade deadlines or data-loss warnings.
