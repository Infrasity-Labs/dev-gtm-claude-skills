# Example run: Issue Links

A recorded run of `/docs-issue-links` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Link our docs feedback and tickets to GitHub issues. signals/github-issues.csv is the open tracker, feedback is data/page-feedback.csv, tickets data/support-tickets.csv. Do not create real issues; draft them.

## The result

# Docs issue links, 2026-12-30

Lattice and all its data (docs, feedback, tickets, issues, PR numbers, URLs) are made up. Nothing here was created in a real tracker; issue drafts are text only.

## 1. Current tracker findings

- Repo URL: none given in the inputs. I tried the guess `https://github.com/lattice-demo/docs`, which returned **HTTP 404**. So existing issues and templates on GitHub are **not checked**.
- Stand-in tracker: `signals/github-issues.csv` (10 issues: 9 open, 1 closed: #441). Labels there: `docs` (#409, #417, #425, #444, #447), `enhancement` (#433), `bug` (#441), and none on #402, #421, #430. That is 3 of 10 with no label and 1 (#433) about docs with a non-docs label.
- Issue templates in the repo: none (`.github/` holds only `workflows/docs.yml`). No PR template either.
- Open question for the owner: which real repo holds docs work. Below, `OWNER/REPO` is a placeholder.
- GitHub docs opened (https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue): query parameters can prefill issue-form fields, and if the user lacks the permission the parameter is ignored. Fields are prefilled by field `id`. I read only the search snippet of the prefill text, not the full page; confirm the permission details there before launch.

## 2. Issue form (`.github/ISSUE_TEMPLATE/docs-issue.yml`)

```yaml
name: Docs problem
description: Report a wrong, missing or unclear docs page
title: "[docs] "
labels: ["status:triage"]
body:
  - type: input
    id: page-url
    attributes:
      label: Page URL
      placeholder: https://docs.lattice-demo.example/docs/quickstart
    validations:
      required: true
  - type: input
    id: page-title
    attributes:
      label: Page title
  - type: input
    id: version
    attributes:
      label: Lattice version
      description: Output of `lattice --version`
      placeholder: 0.9.2
    validations:
      required: true
  - type: textarea
    id: tried
    attributes:
      label: What you tried
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: Expected (what the page says or should say)
    validations:
      required: true
  - type: textarea
    id: actual
    attributes:
      label: Actual (what happened)
    validations:
      required: true
  - type: input
    id: evidence
    attributes:
      label: Evidence link
      description: Screenshot, log or ticket link. Do not paste customer names, connection strings or data.
  - type: dropdown
    id: severity
    attributes:
      label: Severity
      options:
        - blocks first success
        - wrong information
        - confusing or incomplete
        - cosmetic
    validations:
      required: true
```

## 3. Label set (14)

| Label | Meaning | Group |
| --- | --- | --- |
| `docs-bug` | Page says something wrong | type |
| `docs-missing` | No page or section covers it | type |
| `docs-unclear` | Page exists, readers cannot follow it | type |
| `area:getting-started` | Install, quickstart, init | area |
| `area:reference` | Config, CLI, exit codes, API | area |
| `area:cloud` | Lattice Cloud pages | area |
| `sev:blocker` | Blocks first success or causes wrong action | severity |
| `sev:minor` | Annoying, has a workaround | severity |
| `source:feedback` | From page votes/comments | source |
| `source:ticket` | From support tickets | source |
| `source:search` | From search misses | source |
| `source:ai-answer` | From wrong AI answers | source |
| `status:triage` | New, not reviewed (added by the form) | status |
| `status:blocked-on-product` | Waiting for a product answer or release | status |

Closing an issue is the "done" status, so no label is needed. The three area labels cover the pages in the samples; add more only when someone will own them.

## 4. "Report an issue" link on each page

Pattern (add to the page footer template):

```
https://github.com/OWNER/REPO/issues/new?template=docs-issue.yml&page-url={url-encoded full page URL}&page-title={url-encoded title}
```

Example for the Quickstart page:

```
https://github.com/OWNER/REPO/issues/new?template=docs-issue.yml&page-url=https%3A%2F%2Fdocs.lattice-demo.example%2Fdocs%2Fquickstart&page-title=Quickstart
```

`page-url` and `page-title` match the form field `id`s. Labels are not in the link (some parameters need write permission); the form adds `status:triage`, and the weekly review adds the rest.

## 5. Traceability table

Sources: 12 feedback rows (F1..F12, row order in `data/page-feedback.csv`), 18 tickets (T1..T18, `id`), 10 issues. "PR" is the product PR from `release/commits.md` that fixes the cause; no docs PR exists in the inputs. "Version shipped" is `1.0.0-rc1` for PRs in that commit list (range v0.9.2 to v1.0.0-rc1), which is the best the input says. Closed date is not in the input (the CSV has only state).

| Item | Page | Issue | PR | Version shipped | Closed |
| --- | --- | --- | --- | --- | --- |
| F1 quickstart "step 2 flag does not exist" | /docs/quickstart | #402 | #491 (product) | 1.0.0-rc1 | open |
| T1 `--driver` flag on 0.9.2 | /docs/quickstart | #402 | #491 | 1.0.0-rc1 | open |
| F2 "lattice.toml never created, made a yaml" | /docs/quickstart | #409 | #490 | 1.0.0-rc1 | open |
| T7 init created lattice.yaml, quickstart shows toml | /docs/quickstart | #409 | #490 | 1.0.0-rc1 | open |
| T15 RC ignores lattice.toml, upgrade guide? | /docs/changelog | #409 (related; upgrade guide itself needs its own issue) | #490 | 1.0.0-rc1 | open |
| F11 "is 8.0 supported? says 5.7" | /docs/mysql | #417 | #498 | 1.0.0-rc1 | open |
| T3 shadow copy with MySQL 8.0 on RDS | /docs/mysql | #417 | #498 | 1.0.0-rc1 | open |
| T18 MySQL 8 supported? page says 5.7 | /docs/mysql | #417 | #498 | 1.0.0-rc1 | open |
| F6 "timeout not documented" | /docs/reference/config | #421 | #509 | 1.0.0-rc1 | open |
| T4 migration timed out after 30s | /docs/reference/config | #421 | #509 | 1.0.0-rc1 | open |
| T5 error E1042 meaning | /docs/reference/exit-codes | #425 | none | n/a | open |
| T17 E1042 again, nothing in docs | /docs/reference/exit-codes | #425 | none | n/a | open |
| F4 "no arm64 mac instructions" | /docs/install | #430 | none | n/a | open |
| T11 Apple silicon wrong binary | /docs/install | #430 | none | n/a | open |
| T2 GitHub Actions, no page found | (none found) | #433 (label is `enhancement`, should be `docs-missing`) | none | n/a | open |
| T16 GitHub Actions example please | (none found) | #433 | none | n/a | open |
| F5 "left an index behind" | /docs/rollback | #441 | #505 | 1.0.0-rc1 | closed (date not in input) |
| T10 rollback left partial index | /docs/rollback | #441 | #505 | 1.0.0-rc1 | closed (date not in input) |
| T8 docker image? docs say binary only | /docs/install | #444 | #515 | 1.0.0-rc1 | open |
| F8 "how are approvers notified" | /docs/cloud/approvals | #447 | #520 | 1.0.0-rc1 | open |
| T13 how approvers get notified | /docs/cloud/approvals | #447 | #520 | 1.0.0-rc1 | open |
| F7 lock risk "what number is too high?" | /docs/lock-risk | **none: draft D1** | none | n/a | no issue |
| F9 quickstart "took 30 minutes, lost at connection string" | /docs/quickstart | **none: draft D2** | none | n/a | no issue |
| F12 sqlite "what does beta mean for production?" | /docs/sqlite | **none: draft D3** | none | n/a | no issue |
| T14 SQLite in production, beta unclear | /docs/sqlite | **D3** | none | n/a | no issue |
| T6 baseline 200 Flyway migrations | /docs/faq | **none: draft D4** | none | n/a | no issue |
| T9 export audit log for SOC 2 | /docs/cloud/audit-log | **none: draft D5** | #518 (product) | 1.0.0-rc1 | no issue |
| T12 where to set DATABASE_URL, three pages differ | /docs/postgres | **none: draft D6** | #507 (product) | 1.0.0-rc1 | no issue |
| F3 up vote | /docs/quickstart | n/a (positive) | n/a | n/a | n/a |
| F10 up vote, "great diagram" | /docs/concepts/shadow-copy | n/a (positive) | n/a | n/a | n/a |

Counts (30 items = 12 feedback + 18 tickets, all in the table): 21 link to an existing issue (feedback F1, F2, F4, F5, F6, F8, F11 = 7; tickets T1, T2, T3, T4, T5, T7, T8, T10, T11, T13, T15, T16, T17, T18 = 14). 7 have no issue (feedback F7, F9, F12; tickets T6, T9, T12, T14) and get drafts. 2 are up votes (F3, F10) and need none. T15 also gets draft D7.

Issues in the CSV with no feedback or ticket: none; all 10 have at least one. Issues with no label: #402, #421, #430. #433 and #441 carry non-docs labels.

### Draft issues (not created)

Written without customer data; evidence is the page and the count of reports.

| Draft | Title | Page | Labels | Version | Expected / Actual |
| --- | --- | --- | --- | --- | --- |
| D1 | Lock risk page gives no threshold | /docs/lock-risk | docs-unclear, area:reference, source:feedback, sev:minor | 1.0.0-rc1 | A number or rule for "too high" / page has none (1 feedback) |
| D2 | Quickstart: connection string step loses readers | /docs/quickstart | docs-unclear, area:getting-started, source:feedback, sev:blocker | 0.9.2 | Finish in minutes / one reader reported 30 minutes |
| D3 | SQLite beta: say what it means for production | /docs/sqlite | docs-unclear, area:getting-started, source:feedback, source:ticket, sev:minor | 0.9.2 | Clear support statement / "beta" unexplained (1 feedback, 1 ticket) |
| D4 | Baselining an existing Flyway history | /docs/faq, /docs/migrating | docs-missing, area:getting-started, source:ticket, sev:minor | 0.9.2 | Steps for baseline / FAQ has none (1 ticket) |
| D5 | Audit log export for SOC 2 | /docs/cloud/audit-log | docs-missing, area:cloud, source:ticket, sev:minor | 1.0.0-rc1 | Export steps (CSV/JSON, #518) / page lacks them (1 ticket) |
| D6 | DATABASE_URL set differently on three pages | /docs/postgres | docs-bug, area:reference, source:ticket, sev:blocker | 1.0.0-rc1 | One consistent instruction (#507) / pages disagree (1 ticket) |
| D7 | Upgrade guide 0.9 to 1.0 (toml to yaml, `--driver`) | /docs/changelog | docs-missing, area:getting-started, source:ticket, sev:blocker | 1.0.0-rc1 | Guide covering `lattice config migrate` / none (T15) |

D7 covers T15, which asks for a guide that #409 does not cover. D1 to D7 are 7 drafts for 8 items (D3 serves F12 and T14).

## 6. PR template snippet (`.github/pull_request_template.md`)

```markdown
Fixes #<issue number>   <!-- required: the docs issue this closes. For product PRs: the docs issue that tracks the docs change -->

## Docs impact (product PRs)
- [ ] No docs change needed (say why): 
- [ ] Docs issue opened/linked above
- [ ] Changes a flag, config key, default, error code or supported version
- [ ] Changes behaviour a page describes (name the page): 
- [ ] Is BREAKING: upgrade-guide issue linked
- [ ] Changelog entry added
```

Example from the inputs: BREAKING PRs #490 and #491 would have needed linked docs issues (#409, #402 exist only after users hit the problem).

## 7. Weekly review (15 minutes, Monday)

1. Filter `is:open label:status:triage`: assign type, area, severity, source labels; no issue stays in triage past one review.
2. Stale: open docs issues with no activity for 14 days. Ping owner or close with a reason. In the sample data, 9 are open.
3. No page link: issues whose "Page URL" is empty or not a docs URL (the sample #402, #421, #430, #433 titles do not name a page). Add one.
4. Unlinked feedback: new "down" votes and tickets with no issue number in the traceability table. Add rows; open a draft if two or more people report the same thing.
5. Merged product PRs this week with no docs-impact box ticked: ask the author.
6. Close the loop: when the fix ships, reply on the issue and to the ticket (generic wording, no customer data):
   > Fixed in <version>: <page URL> now <what changed>. PR #<n>. Thanks for flagging it.
   Then fill "Version shipped" and "Closed" in the traceability table.

## Not verified

- Real repo URL, real issues and templates (404 on the guess).
- Which product PRs have already merged into which release, beyond the commit list; docs PRs do not exist in the inputs.
- Closed dates (not in the CSV).
- Full GitHub prefill/permission wording (only a snippet was read).
