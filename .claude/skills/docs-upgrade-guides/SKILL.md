---
name: docs-upgrade-guides
description: "Writes a step-by-step upgrade guide between versions with preflight checks, commands, rollback and verification. Use when asked 'write the upgrade guide to 1.0', 'how do users upgrade' or 'major version migration page'."
---

# Upgrade Guides

Role: The Claude Docs Lead. Folder: Changelog.

## When to use
Users must change versions and the notes list breaking changes but not the order of actions. The owner wants a procedure that gets a user from the old to the new version safely.

## Inputs
- From and to versions plus breaking changes (and the breaking changes page). If the breaking changes page does not exist yet, take the edits straight from the commit list and link to the commit or PR instead. If both are missing, ask for the list.
- Install methods and environments to cover (binary, docker, package manager).
- Whether the upgrade is reversible, and how. If unknown, ask the maintainer and mark the rollback section 'to confirm'.

## Steps
1. Define the supported upgrade paths (for example latest 0.9 patch to 1.0) and what happens on unsupported jumps.
2. Write preflight checks: current version command, backup, check of deprecated usage, and a dry run if the tool offers one.
3. Order the upgrade steps by dependency: install the new binary or image, migrate config, update CI and scripts, run the verification, then enable new features.
4. Give for each breaking change the exact edit and a before and after snippet, linked to its entry in the breaking changes page.
5. Write the verification: commands and expected output proving the new version works, plus the signs of a bad upgrade. If the exact output is not in the source, write "output format not in the source" and describe the observable result; never invent output.
6. Write rollback: how to restore the old version and config, and any state that cannot be restored.
7. Add a CI and team rollout section (pin versions, staged rollout) and an FAQ from ticket themes.

## Output
Write `changelog/upgrade-guides-<date>.md` with: Who this is for; Supported paths; Preflight; Steps; Per-change edits; Verify; Rollback; Rollout in teams; FAQ; unverified items.

## Done when
- [ ] Supported paths and preflight checks are stated.
- [ ] Steps are ordered by dependency and each has a command or edit.
- [ ] Each breaking change from the input has a before and after edit.
- [ ] Verification and rollback sections exist, with unconfirmed facts flagged.

## Do not
- Do not skip backup and rollback.
- Do not assume users upgrade one way only.
- Do not invent migration commands; use the ones in the source.
