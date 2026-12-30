# Example run: Issue Links

A recorded run of `/docs-issue-links` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Connect our docs feedback to GitHub issues. I want an issue template, labels, a Report-an-issue link on each page, and a table that traces feedback to issues and PRs.

## The result

# Docs issue links for Lattice (FICTIONAL repo; nothing created in any tracker)

Date: 2026-12-29. Sources opened: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms, .../syntax-for-githubs-form-schema, https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue, https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue and https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository.

## 1. Current tracker findings
Opened https://github.com/lattice-sample/lattice: result HTTP 404 (the repository does not exist; it is a sample). Existing docs issues, templates and labels: not checked. Everything below is a proposal. No issue was created.

## 2. Issue form (save as `.github/ISSUE_TEMPLATE/docs-problem.yml`)
```yaml
name: Docs problem
description: Report a wrong, missing or unclear docs page.
title: "Docs: "
labels: ["src-feedback"]
body:
  - type: markdown
    attributes:
      value: |
        Thanks for helping us fix the docs. Do not paste secrets or customer data.
  - type: input
    id: page-url
    attributes:
      label: Page URL
      description: The docs page with the problem.
      placeholder: https://lattice-sample.example/docs/quickstart
    validations:
      required: true
  - type: input
    id: version
    attributes:
      label: Lattice version
      description: Output of `lattice version`, or the docs version selector.
      placeholder: 1.0.0-rc1
    validations:
      required: true
  - type: dropdown
    id: problem-type
    attributes:
      label: What kind of problem is it?
      options:
        - Wrong or outdated
        - Missing
        - Unclear
    validations:
      required: true
  - type: textarea
    id: tried
    attributes:
      label: What you tried
      description: The steps you followed on the page.
    validations:
      required: false
  - type: textarea
    id: expected
    attributes:
      label: Expected
      description: What the page led you to expect.
    validations:
      required: true
  - type: textarea
    id: actual
    attributes:
      label: Actual
      description: What happened, with the exact error text if any.
      render: text
    validations:
      required: true
  - type: input
    id: evidence
    attributes:
      label: Evidence link
      description: A link to a ticket, thread or screenshot, if you have one.
    validations:
      required: false
  - type: dropdown
    id: severity
    attributes:
      label: How much did it block you?
      options:
        - Blocked me completely
        - Slowed me down
        - Minor
    validations:
      required: true
```
Syntax check run: parsed with a YAML parser, then checked against the rules on GitHub's form schema page: top-level `name`, `description` and `body` present; every non-markdown element has a `label`; all `id` values are unique and use only letters, digits, `-` and `_`; element types are in the allowed list; dropdown options are distinct. Result: 0 problems. The form was not submitted to GitHub, so rendering is not verified. The `required` validation only works in public repositories, per the same page.

## 3. Label set (14 labels, under 15)
| Label | Group | Definition |
|-------|-------|------------|
| `docs-bug` | type | A page says something wrong or outdated. |
| `docs-missing` | type | A page or section that readers need does not exist. |
| `docs-unclear` | type | The content is present but readers cannot follow it. |
| `sev-blocks` | severity | Reader could not complete first success or a core task. |
| `sev-slows` | severity | Reader finished but lost significant time. |
| `sev-cosmetic` | severity | Typo, style or layout; no effect on success. |
| `src-feedback` | source | Came from a page rating or comment. |
| `src-ticket` | source | Came from a support ticket or chat. |
| `src-search` | source | Came from search misses (zero results or no clicks). |
| `src-ai-answer` | source | Came from a wrong AI assistant answer. |
| `area-start` | area | Quickstart, install, init, first migration. |
| `area-cloud` | area | Lattice Cloud pages and Cloud API. |
| `needs-product` | status | Blocked on a fact only product or engineering can give. |
| `needs-info` | status | Waiting for the reporter or for verification. |

The form sets `src-feedback` by default; triage changes it. If a label does not exist in the repo, GitHub does not add it (stated on the issue forms page), so create all 14 first.

## 4. Report-an-issue link on each page
Pattern (field ids from the form are the prefill keys; the form schema page says the `id` is the canonical identifier for URL prefills):
`https://github.com/ORG/REPO/issues/new?template=docs-problem.yml&title=Docs%3A%20PAGE_TITLE&page-url=PAGE_URL&version=PRODUCT_VERSION`
Values must be URL-encoded. Example for the quickstart:
`https://github.com/lattice-sample/lattice/issues/new?template=docs-problem.yml&title=Docs%3A%20Quickstart&page-url=https%3A%2F%2Flattice-sample.example%2Fdocs%2Fquickstart&version=1.0.0-rc1`
Do not add `labels=` to the public link: GitHub says a query parameter needs the same permission as the action, and an unauthorised parameter returns a 404 page. Labels come from the template. The link is not tested against GitHub (the repo is fictional).

## 5. Traceability table (seeded with all 24 input items)
D-01 to D-15 are draft issues. None was created. "PR" is empty because no docs PR exists.
| Item | Source | Issue | Page | PR | Version shipped | Closed |
|------|--------|-------|------|----|-----------------|--------|
| F-1 | rating down, 2026-11-02: "step 2 flag does not exist" | D-01 | /docs/quickstart | none yet | not shipped | open |
| F-2 | rating down, 2026-11-05: "lattice.toml never created, it made a yaml" | D-01 | /docs/quickstart | none yet | not shipped | open |
| F-3 | rating up, 2026-11-09: "(rating only, no comment)" | none (no action) | /docs/quickstart | none yet | not shipped | open |
| F-4 | rating down, 2026-11-10: "no arm64 mac instructions" | D-03 | /docs/install | none yet | not shipped | open |
| F-5 | rating down, 2026-11-11: "left an index behind" | D-04 | /docs/rollback | none yet | not shipped | open |
| F-6 | rating down, 2026-11-13: "timeout not documented" | D-05 | /docs/reference/config | none yet | not shipped | open |
| F-7 | rating down, 2026-11-14: "what number is too high?" | D-06 | /docs/lock-risk | none yet | not shipped | open |
| F-8 | rating down, 2026-11-15: "how are approvers notified" | D-07 | /docs/cloud/approvals | none yet | not shipped | open |
| F-9 | rating down, 2026-11-18: "took 30 minutes, got lost at connection string" | D-02 | /docs/quickstart | none yet | not shipped | open |
| F-10 | rating up, 2026-11-20: "great diagram" | none (no action) | /docs/concepts/shadow-copy | none yet | not shipped | open |
| T-1 | ticket: "Quickstart: 'no such flag --driver' on 0.9.2" | D-01 | /docs/quickstart | none yet | not shipped | open |
| T-2 | ticket: "How to run in GitHub Actions, no page" | D-09 | (missing) /docs/ci/github-actions | none yet | not shipped | open |
| T-3 | ticket: "Shadow copy with MySQL 8.0 on RDS, docs mention only Postgres" | D-10 | /docs/mysql | none yet | not shipped | open |
| T-4 | ticket: "Timeout after 30s, where to change" | D-05 | /docs/reference/config | none yet | not shipped | open |
| T-5 | ticket: "Error E1042 meaning" | D-11 | (missing) /docs/reference/errors | none yet | not shipped | open |
| T-6 | ticket: "Baseline 200 Flyway migrations" | D-12 | /docs/migrating | none yet | not shipped | open |
| T-7 | ticket: "init created lattice.yaml but quickstart shows lattice.toml" | D-01 | /docs/quickstart | none yet | not shipped | open |
| T-8 | ticket: "Is there a Docker image? Docs say binary only" | D-13 | (missing) /docs/docker | none yet | not shipped | open |
| T-9 | ticket: "Export the audit log for SOC 2" | D-14 | /docs/cloud/audit-log | none yet | not shipped | open |
| T-10 | ticket: "Rollback left a partial index" | D-04 | /docs/rollback | none yet | not shipped | open |
| T-11 | ticket: "Quickstart step 3 fails on Apple silicon (wrong binary)" | D-03 | /docs/install | none yet | not shipped | open |
| T-12 | ticket: "Where to set DATABASE_URL, three pages disagree" | D-02 | /docs/quickstart, /docs/reference/env | none yet | not shipped | open |
| T-13 | ticket: "How approvers get notified" | D-07 | /docs/cloud/approvals | none yet | not shipped | open |
| T-14 | ticket: "SQLite in production, beta wording unclear" | D-15 | /docs/sqlite | none yet | not shipped | open |

Drafts, for reference: D-01 quickstart step 2 flag and file name; D-02 quickstart step 3 and one canonical DATABASE_URL page; D-03 Apple silicon install; D-04 rollback leftover index note (product fix is #505 in 1.0.0-rc1); D-05 document apply.timeout; D-06 lock risk reading; D-07 approvals notification; D-09 GitHub Actions page; D-10 MySQL 8.0 and RDS; D-11 error E1042; D-12 baseline existing database; D-13 Docker page; D-14 audit log export; D-15 SQLite beta wording. D-08 was not used (F-10 is praise).

## 6. PR template snippet (save as `.github/pull_request_template.md`)
GitHub documents this file name and location (creating a pull request template page).
```markdown
## What changed
<One or two sentences.>

## Linked issue
Fixes #<issue number>

## Docs impact (product PRs: tick one)
- [ ] No docs change needed, because: <reason>
- [ ] Docs change included in this PR
- [ ] Docs issue opened: #<number>
- [ ] Breaking or deprecated behaviour: release notes and breaking-changes page updated
```
The keyword `Fixes #N` closes the issue only when the PR targets the default branch (linking-a-pull-request page). Other closing keywords: close, closes, resolve, resolves and their past forms.

## 7. Weekly routine
1. List open `docs-*` issues older than 30 days and ask the owner for an update or a close reason.
2. Find issues with no `page-url` value or no source label and fix them.
3. For each issue closed this week, post the close-the-loop reply to the reporter: what changed and the page link, with no dates promised.
4. Update the traceability table: PR, version shipped, closed date.
5. Count open issues by label group and report any `sev-blocks` item older than 7 days.
