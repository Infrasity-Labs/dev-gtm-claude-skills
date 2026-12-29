---
name: docs-env-setup
description: "Writes the environment setup section for developer docs: prerequisites, OS-specific install, config and variables, and verification, with a troubleshooting table. Use when asked 'document installation', 'env var docs are confusing' or 'prerequisites page'."
---

# Env Setup

Role: The Claude Docs Lead. Folder: Quickstarts.

## When to use
Readers fail before the first command because install, versions, PATH or environment variables are unclear or scattered. The owner needs one authoritative setup page.

## Inputs
- Brief and install facts: supported OS, architectures, runtimes, install channels, config file and variables (shows real confusion). If missing, ask for the install and config sources.
- Existing setup pages. If scattered, list every page that mentions installing or env vars.
- Known failures from tickets or issues. If none, derive likely ones from the platform list and label them predicted.

## Steps
1. Inventory every place the product says how to install or configure it, and list contradictions (for example two pages giving different variable names).
2. Pick the single source of truth per fact (version, flag, variable, file name) from the code, release notes or --help output. Record where it came from.
3. Write the prerequisites table: requirement, minimum version, how to check, where to get it.
4. Write install per supported platform with one recommended method first; include architecture notes, checksums if offered, and uninstall. Document only the platforms and methods the sources confirm; list the rest as 'to confirm' instead of writing steps for them.
5. Document configuration: file name and location, precedence (flag, env var, file, default), each variable with type, default and example. Put variables in a table. Where a source does not state the precedence, a default or a type, write 'unknown, to confirm' and do not infer it.
6. Write the verification step: a command that prints version and a connection or health check with expected output.
7. Add a troubleshooting table of the top failures (symptom, cause, fix), noting which are from tickets and which are predicted, and list pages that should now link here.

## Output
Write `quickstarts/env-setup-<date>.md` holding the ready-to-publish setup page, plus a 'Source of truth and contradictions' section and a list of pages to update or redirect.

## Done when
- [ ] Prerequisites, install per platform, config precedence, verification and troubleshooting are all present.
- [ ] Every variable and flag lists its default (or the word unknown) and where the fact was verified (or the word unverified).
- [ ] Contradictions between existing pages are listed with the chosen resolution.
- [ ] Predicted failures are labelled as such.

## Do not
- Do not guess default values or versions.
- Do not document more install methods than you can support.
- Do not leave variable names unconsolidated across pages.
