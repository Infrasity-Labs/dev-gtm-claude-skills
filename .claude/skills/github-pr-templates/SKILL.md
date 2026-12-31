---
name: github-pr-templates
description: "Creates pull request and issue templates with checklists that raise quality and capture marketing-relevant info (docs, examples, changelog). Use for \"write a PR template\", \"issue forms for bugs and features\" or \"improve our templates\"."
---

# PR Templates

Role: The Claude GitHub Marketer. Folder: Contributors.

## When to use
Poor PRs and issues cost reviewer time. Good templates collect the needed info and nudge docs and example updates, which keeps examples and release notes current.

## Inputs
- Repo URL, existing templates if any, and CI jobs.
- Labels in use. If none, propose labels.
- Whether the repo wants a changelog fragment or release-note line per PR. Ask once; default to a "Release note" line.

## Steps
1. Read the repo's `.github/` folder, labels, last 15 merged PRs and 15 closed issues. Note what information reviewers repeatedly asked for. Record URLs. If the repo cannot be opened (private repo), use the supplied issue export, label results "based on supplied data", and mark every field that is not backed by repeated questions as a "proposal".
2. Read GitHub documentation for PR templates and issue forms (YAML) and record the URL; use current syntax.
3. Write `PULL_REQUEST_TEMPLATE.md` with: what and why, linked issue, how tested, docs or example updated (checkbox), release note line, breaking change checkbox, screenshots if UI.
4. Write issue forms: bug report (version, OS, database, steps, expected, actual, logs) and feature request (problem, who is affected, current workaround). Questions are not a form: send them to Discussions with a contact link in step 5.
5. Add `config.yml` with `contact_links` to docs and Discussions (assume Discussions is enabled only if you confirmed it; otherwise say so), and set `blank_issues_enabled: false` only if the repo history justifies it.
6. Validate every YAML file for real: parse it with `yq` or Python (`python3 -c "import yaml,sys; yaml.safe_load(open(sys.argv[1]))" file.yml`), and check against the docs that each form has top-level `name`, `description` and `body`, that every `body` element has a valid `type` and `attributes.label` (except `markdown`, which needs `attributes.value`), and that `id` values are unique. Record the tool, its version and the result per file.
7. Explain how each field supports triage and release notes in one line.

## Output
Write `contributors/pr-templates-<date>.md` containing each file path and full content in code fences, the validation result and the rationale table.

## Done when
- [ ] A PR template and bug and feature issue forms exist with valid YAML.
- [ ] Fields are justified by repeated questions seen in the repo history, or marked as proposals.
- [ ] The template asks for docs and release note updates.
- [ ] Validation result is recorded.

## Do not
- Do not make templates longer than a screen.
- Do not require fields that block drive-by contributors without reason.
- Do not use deprecated template syntax.
