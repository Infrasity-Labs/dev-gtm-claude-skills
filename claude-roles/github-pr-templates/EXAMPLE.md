# Example run: PR Templates

A recorded run of `/github-pr-templates` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Triage is painful. People file 'plan hangs' issues without a version or database, and PRs never update docs. Write a PR template and issue forms for Lattice, and check they are valid.

## The result

# Templates for Lattice (contributors/pr-templates-2026-12-29.md)

Based on sample data. The Lattice repo is fictional: its `.github/` folder, labels and merged PR history were not read ("not executed"). Fields are justified by the 12 sample issues where noted; everything else is marked PROPOSAL.

## Docs read (pages opened)
- PR templates: file can be `pull_request_template.md` in root, `docs/` or `.github/`; a `PULL_REQUEST_TEMPLATE/` folder allows several templates; templates apply once merged into the default branch. https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository
- Issue forms: YAML files in `.github/ISSUE_TEMPLATE/`; top-level `name`, `description`, `body` are required; `labels` that do not exist in the repo are not added; forms are not supported for pull requests; marked "public preview" at read time. https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms
- Form schema: element types are `checkboxes`, `dropdown`, `input`, `markdown`, `textarea`, `upload`; `label` required for input elements, `value` required for `markdown`; `id` only alphanumerics, `-`, `_`, unique; `required` validation works only in public repos. https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema
- Template chooser: `.github/ISSUE_TEMPLATE/config.yml` with `blank_issues_enabled` and `contact_links` (name, url, about); with blank issues disabled, users with write access still see a "Maintainers only" blank option; template `name` must be more than 3 characters. https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository

## File: `.github/PULL_REQUEST_TEMPLATE.md` (15 lines)
```markdown
## What and why
<!-- One or two sentences. -->

Fixes #

## How I tested
<!-- Commands you ran and what you saw. -->

## Checklist
- [ ] Docs or example updated (or not needed)
- [ ] Breaking change (config key, flag, behavior). If checked, describe the upgrade path.
- [ ] Screenshot or terminal output attached if output changed

## Release note
<!-- One line for the changelog, or write "none". -->
```

## File: `.github/ISSUE_TEMPLATE/bug_report.yml`
```yaml
name: Bug report
description: Something in Lattice does not work as documented.
title: "bug: "
labels: ["bug", "needs-triage"]
body:
  - type: markdown
    attributes:
      value: |
        Thanks for the report. Please search existing issues first. For questions, use Discussions.
  - type: input
    id: version
    attributes:
      label: Lattice version
      description: Output of `lattice version`.
      placeholder: "v0.9.3"
    validations:
      required: true
  - type: dropdown
    id: database
    attributes:
      label: Database
      options:
        - PostgreSQL
        - MySQL
        - SQLite (beta)
        - Other
    validations:
      required: true
  - type: input
    id: database-version
    attributes:
      label: Database version
      placeholder: "PostgreSQL 15, MySQL 8"
  - type: input
    id: os
    attributes:
      label: Operating system
      placeholder: "macOS 14, Ubuntu 22.04, Windows 11"
  - type: textarea
    id: steps
    attributes:
      label: Steps to reproduce
      description: Include table size if it matters (for example "80M rows").
      placeholder: |
        1. lattice init ...
        2. lattice plan ...
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: Expected behavior
  - type: textarea
    id: actual
    attributes:
      label: Actual behavior
    validations:
      required: true
  - type: textarea
    id: logs
    attributes:
      label: Logs
      description: Paste output of the failing command. Remove passwords from database URLs.
      render: shell
```

## File: `.github/ISSUE_TEMPLATE/feature_request.yml`
```yaml
name: Feature request
description: Suggest something Lattice should do.
title: "feat: "
labels: ["enhancement", "needs-triage"]
body:
  - type: textarea
    id: problem
    attributes:
      label: Problem
      description: What are you trying to do that is hard or impossible today?
    validations:
      required: true
  - type: textarea
    id: affected
    attributes:
      label: Who is affected
      description: Your team size, database, and how often this comes up.
  - type: textarea
    id: workaround
    attributes:
      label: Current workaround
      description: What do you do today instead? "None" is a fine answer.
  - type: textarea
    id: proposal
    attributes:
      label: Idea (optional)
      description: Only if you already have one. We decide the design with you in the issue.
```

## File: `.github/ISSUE_TEMPLATE/config.yml`
```yaml
blank_issues_enabled: false
contact_links:
  - name: Ask a question
    url: https://github.com/lattice-sample/lattice/discussions
    about: How do I...? Questions and help go to Discussions.
  - name: Documentation
    url: https://lattice-sample.example/docs
    about: Quickstart and guides.
```

The question path is a `contact_links` entry to Discussions, not a form: [INFERENCE] an issue form has no redirect element in the documented schema, and a contact link sends the reporter away before an issue exists. Assumption: Discussions is enabled (not verified). Blank issues are disabled because sample issues #421 and #441 are the same question filed twice with no labels, and #418 gives no Lattice version; maintainers still keep the blank option.

## Validation result (run for real)
Tool: Python 3 with PyYAML 6.0.3 (`yaml.safe_load`). `yq` and `yamllint` were not installed, so they were not used. A small script (run from the repo root of the test copy at a temporary folder) also checked the docs rules: top-level name/description/body, name longer than 3 characters, valid element `type`, `label` present (or `value` for markdown), unique valid `id`, dropdown options non-empty and distinct, config.yml keys.
```
PyYAML 6.0.3
.github/ISSUE_TEMPLATE/bug_report.yml PARSE OK SCHEMA OK
.github/ISSUE_TEMPLATE/config.yml PARSE OK config keys OK
.github/ISSUE_TEMPLATE/feature_request.yml PARSE OK SCHEMA OK
negative control (a deliberately mis-indented YAML) rejected: ParserError
```
Limits: this checks syntax and the documented rules. It does not prove GitHub renders the form; that needs a push to a real repo ("not executed"). The labels `bug`, `enhancement` (GitHub defaults per https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels) and `needs-triage` (PROPOSAL, must be created) must exist or GitHub skips them.

## Rationale table
| Field | Why it exists | Evidence |
|---|---|---|
| Lattice version (required) | Triage and release notes need the exact version | #418 and #437 state no Lattice version; #445 names v0.9.3 only because it is about a release asset |
| Database (required) + version | Bugs differ by engine | #418 (Postgres 15) and #437 (MySQL 8) put engine and version in free text, so triage depends on it |
| Operating system | Platform bugs | #445 Windows asset; PROPOSAL, optional |
| Steps to reproduce (required) | Reproduce without back and forth | #418 gives table size but no commands or config |
| Expected / Actual | Separates bug from misuse | PROPOSAL; Actual required, Expected optional |
| Logs (render: shell) | Diagnose hangs | #418 "No log output" |
| Feature: Problem (required) | Design starts from the need, not the solution | #412, #433, #440 asked for features without context |
| Feature: Who is affected, Workaround | Prioritising by impact | #412 had 14 thumbs up but no detail; PROPOSAL |
| Contact link to Discussions | Cuts duplicate questions | #421 and #441 |
| PR: What and why, Fixes # | Links to issues for release notes | PROPOSAL (no PR history available) |
| PR: Docs/example updated | Keeps docs current | #425 and #430 show docs drift; the 1.0 list has renamed keys |
| PR: Breaking change | Release notes need breaking changes | Release list has two breaking items |
| PR: Release note line | Feeds the changelog | Skill default, maintainers not asked |

Required fields were kept to version, database, steps and actual for bugs, and problem for features, so a drive-by reporter can still file in two minutes.
