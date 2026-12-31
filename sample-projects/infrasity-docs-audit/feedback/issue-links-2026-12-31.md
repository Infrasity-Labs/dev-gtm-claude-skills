# Issue links for the Infrasity Content Hub docs

Run date: 2026-12-31. Run on: the public docs at https://app.infrasity.com/docs (75 pages saved as Markdown in docs/).
Role: Docs Lead, folder Feedback. No real issues were created. Everything below is a proposal or a draft.

## 1. Current tracker findings

| Item | Result |
|---|---|
| Docs repo URL | Not provided (docs-site.md: "Repo: not provided"). |
| Issue tracker | Not provided. The skill says to ask which tracker holds docs work. In this run I could not ask, so I assumed GitHub for the form and the link pattern. Replace `OWNER/REPO` once the tracker is known. |
| Existing docs issues | Not checked (no tracker). |
| Existing issue templates | Not checked. |
| Existing label convention | Not checked. |
| Feedback input (tickets, comments, chat) | None provided. The traceability table in section 6 is seeded with the defects I found in docs/ instead. |
| Report link on live pages | Not seen in the Markdown. docs-site.md says the feedback widget is "not known". |
| Docs-gap channel | The site documents a machine endpoint for AI agents (`POST /docs/api/docs-gap`, page guides/when-the-docs-dont-have-the-answer). I did not call it. Its issues should reach the same tracker with the `source: ai-answer` label (see section 3), but I could not check where it lands. |

GitHub documentation I opened for the prefill rules: https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue (section "Creating an issue from a URL query"). What it says: the `title`, `body`, `labels` and other parameters go in the query string; issue form fields can be filled through query parameters; a parameter that needs a permission you lack, or an invalid URL, returns 404; a URL over the server limit returns 414.

## 2. Issue form (GitHub YAML)

Save as `.github/ISSUE_TEMPLATE/docs-problem.yml`. Labels live here, not in the public link.

```yaml
name: Docs problem
description: Report a wrong, missing or unclear page in the Content Hub docs
title: "[docs] "
labels: ["status: triage"]
body:
  - type: markdown
    attributes:
      value: |
        Thanks for reporting. Do not paste customer data, API keys or screenshots of private workspaces.
  - type: input
    id: page_url
    attributes:
      label: Page URL
      description: Use the https://app.infrasity.com/docs/... URL of the page.
      placeholder: https://app.infrasity.com/docs/content-planning/sprints
    validations:
      required: true
  - type: input
    id: page_title
    attributes:
      label: Page title
    validations:
      required: false
  - type: textarea
    id: tried
    attributes:
      label: What you tried
      description: The steps you followed or the question you asked.
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: Expected
      description: What the docs led you to expect.
    validations:
      required: true
  - type: textarea
    id: actual
    attributes:
      label: Actual
      description: What happened, or what the page says that is wrong, missing or unclear.
    validations:
      required: true
  - type: input
    id: version
    attributes:
      label: Version
      description: Month of the changelog entry you are on, or the date you read the page (for example "December 2026").
    validations:
      required: true
  - type: input
    id: evidence
    attributes:
      label: Evidence link
      description: A public link, a quoted line from the page, or a support ticket ID. No private data.
    validations:
      required: false
  - type: dropdown
    id: severity
    attributes:
      label: Severity
      options:
        - "S1: wrong or dangerous instruction, blocks a task"
        - "S2: wrong or missing, workaround exists"
        - "S3: unclear, typo, cosmetic"
    validations:
      required: true
  - type: dropdown
    id: source
    attributes:
      label: Where did you find this?
      options:
        - Feedback on the page
        - Support ticket
        - Search found nothing
        - AI answer was wrong
        - Docs team audit
    validations:
      required: true
```

Also add `.github/ISSUE_TEMPLATE/config.yml` with `blank_issues_enabled: false` so every report arrives through the form.

Triage rule: an issue is not "ready" until the maintainer has added one type, one area, one severity and one source label. The form's severity and source dropdowns are the reporter's view; the maintainer's labels are the record.

## 3. Label set (14 labels)

| Label | Meaning |
|---|---|
| `docs-bug` | Type. The page states something that is wrong or contradicts another page. |
| `docs-missing` | Type. A task, field or behavior is not documented. |
| `docs-unclear` | Type. Correct but confusing, or hard to find. |
| `area: geo-dashboard` | Pages under /docs/geo-dashboard (including AEO audit). |
| `area: content-planning` | Pages under /docs/content-planning and performance-reporting. |
| `area: platform` | Getting started, guides, settings, integrations, dev-intelligence, mcp-integrations, site and export issues. |
| `sev: 1` | Wrong or dangerous instruction, or blocks a task. Fix within 3 working days. |
| `sev: 2` | Wrong or missing, a workaround exists. Fix within 2 weeks. |
| `sev: 3` | Unclear, typo, cosmetic. Batch into the next docs release. |
| `source: feedback` | Came from the page feedback widget or a link on the page. |
| `source: ticket` | Came from a support ticket. Link the ticket ID only, never the customer. |
| `source: ai-answer` | An AI assistant or the docs-gap endpoint reported a miss or a wrong answer. |
| `status: triage` | New, no owner yet. Added by the form. |
| `status: needs-product` | The docs are right and the product is wrong (for example a stale UI string). Hand to the product team. |

Not included on purpose: `source: search` (add it only once a search-log export exists), and any `wontfix`/`duplicate` labels (use GitHub's close reasons). Closing an issue is the "done" status.

Area labels follow the docs sidebar sections so one person can own each.

## 4. Page-link pattern ("Report an issue")

Add one link at the foot of every page. Page URL and title are the only prefilled values. Form fields are filled by their `id` (`page_url`, `page_title`). Do not put `labels` in the link: GitHub ignores or rejects it for readers without write access (the docs above say such URLs can return 404), and the form already applies `status: triage`.

Pattern:

```
https://github.com/OWNER/REPO/issues/new?template=docs-problem.yml&title=%5Bdocs%5D+{URL-ENCODED PAGE TITLE}&page_url={URL-ENCODED PAGE URL}&page_title={URL-ENCODED PAGE TITLE}
```

Example for the Sprints page (https://app.infrasity.com/docs/content-planning/sprints, title "Sprints"):

```
https://github.com/OWNER/REPO/issues/new?template=docs-problem.yml&title=%5Bdocs%5D+Sprints&page_url=https%3A%2F%2Fapp.infrasity.com%2Fdocs%2Fcontent-planning%2Fsprints&page_title=Sprints
```

Notes:
- Build the link from each page's front matter `url:` and `title:`; the docs already carry both.
- A title with `&`, such as "Filters & Date Ranges", must be encoded (`Filters+%26+Date+Ranges`).
- Not verified: whether the docs site template can inject these per page. That is a question for whoever owns the docs site code.
- Plain-text fallback for pages that cannot hold links: "To report a problem, open a docs issue and paste this page's URL."

## 5. Drafted issues

Drafts only. Nothing was posted. Each is written to paste into the form above. Evidence comes from docs/ files and, where noted, from fetching the live page on 2026-12-31. Version for all: December 2026 changelog.

### D-01 Markdown export links lack the /docs prefix (sev 1, docs-bug, area: platform, source: docs team audit)
- Page URL: all pages; example https://app.infrasity.com/docs/content-planning/sprints.md
- What I tried: counted internal links in the 75 saved Markdown files and requested one target.
- Expected: internal links in the Markdown versions resolve (the docs-site notes say agents are meant to read the .md versions).
- Actual: 524 links in 70 files are written as root paths such as `/content-planning/dashboard` with no `/docs`. https://app.infrasity.com/content-planning/sprints returns 404, and https://app.infrasity.com/docs/content-planning/sprints returns 200. The rendered HTML is correct (`href="/docs/content-planning/dashboard"`). So people and agents who follow a link from the .md files literally land on 404 pages.
- Evidence: files in docs/ (for example content-planning/sprints.md line 16); HTTP result above.
- Suggested fix: emit absolute `https://app.infrasity.com/docs/...` links in the Markdown export, or prefix `/docs`.
- Labels: `docs-bug`, `area: platform`, `sev: 1` (agent readers are a stated audience). No source label fits a docs-team audit; the maintainer picks one.

### D-02 llms.txt link on "When the docs don't have the answer" breaks in the Markdown version (sev 2, docs-bug, area: platform)
- Page URL: https://app.infrasity.com/docs/guides/when-the-docs-dont-have-the-answer
- Tried: followed the "llms.txt" link in the Markdown (line 16).
- Expected: the llms.txt index.
- Actual: the Markdown link is `/llms.txt`, which is https://app.infrasity.com/llms.txt and returns 404. The file is served at https://app.infrasity.com/docs/llms.txt (200). The rendered HTML link is correct (`/docs/llms.txt`), so this is the same cause as D-01, but this page tells AI agents to follow the link, so the impact is higher. It is the only link in docs/ that does not resolve to any page even after adding `/docs`.
- Suggested fix: use the absolute URL https://app.infrasity.com/docs/llms.txt in the source.

### D-03 Sprint status names in the counters and "+ Next Sprint" are not in the status list (sev 2, docs-bug, area: content-planning)
- Page URL: https://app.infrasity.com/docs/content-planning/sprints
- Tried: compared the card counter table with the status list.
- Expected: statuses named in one section exist in the other.
- Actual: the counter table says In Review counts "In Review, or In Review By <Company>" and In Progress counts "In Progress, or Writing Stage By Infrasity". The status list under "Topic Statuses & Stages" has nine values and contains neither "In Review" nor "In Progress". The "+ Next Sprint" description says it "resets its status to Draft", and "Draft" is also not in the nine values (it exists only on the Topics page, which the page says uses a different shorter list). A reader cannot tell which topics count as In Progress.
- Suggested fix: say which of the nine statuses feed each counter, and name the status "+ Next Sprint" sets in terms of the nine, or explain that it comes from the other list.

### D-04 Priority values differ between the form and the filter (sev 3, docs-unclear, area: content-planning)
- Page URL: https://app.infrasity.com/docs/content-planning/sprints
- Actual: the Add Topic table says Priority is High, Medium or Low (default Medium). The Topics table filter says "All Priority (Low, Med, High, Critical)". Critical cannot be set from the form as documented.
- Expected: one list, or a note that Critical exists and where it is set.
- Needs product check: the docs do not say which is right.

### D-05 Engine count and naming differ across GEO pages (sev 3, docs-unclear, area: geo-dashboard)
- Page URL: https://app.infrasity.com/docs/geo-dashboard/engines
- Actual: the page shows the header "4 of 5 tracked" with a fifth chip, **Google AI Mode** ("Coming soon", cannot be added). The same page, geo-dashboard/overview and filters-and-date-ranges say three more engines can be switched on per company: Google AI Overview, Copilot and Grok. The changelog (November 2026) says "Seven AI engines". So the documented fifth engine is not one of the three extra engines, and the "of 5" example would read "of 7" or "of 8" for a company with all of them. It is also unclear whether "Google AI Mode" and "Google AI Overview" are one engine.
- Suggested fix: state the full engine list once (tracked by default, optional, coming soon) and use that list in all examples.

### D-06 Product string and button problems already described in the docs (sev 3, needs-product, area: content-planning and geo-dashboard)
- Two places where the docs say the product is wrong and the docs only work around it:
  1. Docs Audit: helper text under the URL field says "7-section docs quality audit" and the loading message is out of date; the audit has 9 sections (geo-dashboard/aeo-audit/docs-audit.md callout "The helper text says 7 sections; there are 9").
  2. Sprint detail header: the **Insights** button points to an address with no page (content-planning/sprints.md and content-planning/sprint-insights.md both say so). The sprint's Insights tab only shows "coming soon". The real page is at `/content-hub/<company>/sprints/insights`.
- Action: file as product bugs (`status: needs-product`), link back to these pages, and remove the two workaround notes when fixed.

### D-07 Domain-Wide check count is stated three ways (sev 3, docs-unclear, area: geo-dashboard)
- Pages: https://app.infrasity.com/docs/geo-dashboard/aeo-audit and https://app.infrasity.com/docs/geo-dashboard/aeo-audit/domain-wide-audit
- Actual: the overview page says "about 60 scored checks", the Domain-Wide page says "61 checks" and the result reads `N/61`. The changelog still says 36 checks for the first release (history, fine). Not a contradiction in logic but "about 60" will go stale and the exact number is already printed in the app.
- Suggested fix: use the exact current number in one place and link to it.

Checked and found fine (so nobody re-checks): all 75 page URLs referenced by internal links exist; all heading anchors used in links resolve (anchors are explicit `[#id]` in each heading); onboarding "nine steps", Settings "seven tabs", Dev Intelligence "five tabs", MCP "seven confirm tools", Docs Audit "9 sections" match the section lists in the files.

## 6. Traceability table

Seeded with the drafted defects because no feedback, ticket or search input was supplied. "Issue" is empty on purpose: none was created.

| Feedback item | Issue | Page | PR | Version shipped | Closed date |
|---|---|---|---|---|---|
| D-01 Markdown links lack /docs (524 links, 70 files) | not created | all pages, e.g. /docs/content-planning/sprints | | | |
| D-02 llms.txt link 404 in Markdown | not created | /docs/guides/when-the-docs-dont-have-the-answer | | | |
| D-03 Sprint counter statuses not in status list | not created | /docs/content-planning/sprints | | | |
| D-04 Priority values differ | not created | /docs/content-planning/sprints | | | |
| D-05 Engine count and naming | not created | /docs/geo-dashboard/engines | | | |
| D-06 Docs Audit helper text; sprint Insights button (product) | not created | /docs/geo-dashboard/aeo-audit/docs-audit, /docs/content-planning/sprint-insights | | | |
| D-07 Check count "about 60" vs 61 | not created | /docs/geo-dashboard/aeo-audit, .../domain-wide-audit | | | |

Columns to keep once real: PR link, the changelog month in which the fix shipped (docs/changelog.md and docs/documentation-updates.md are the public record), closed date, and the date the reporter was told.

## 7. PR template snippet

Add to `.github/pull_request_template.md` in the product repo and, for docs-only PRs, in the docs repo.

```markdown
## Linked issue
Fixes #<issue number>   <!-- required for docs PRs; use "Refs #" if the issue stays open -->

## Docs impact (product PRs)
- [ ] No user-visible change. Docs not affected.
- [ ] A docs issue exists and is linked above (label `area: ...`).
- [ ] Page URLs updated or to be updated: https://app.infrasity.com/docs/...
- [ ] New or changed UI text, defaults, limits or statuses are listed in the PR description.
- [ ] Changelog entry drafted (month: ____).
- [ ] Any workaround callout in the docs ("the app does this wrongly") is removed or re-checked.
```

CI suggestion (not built here): fail docs PRs whose body has no `Fixes #` or `Refs #`.

## 8. Weekly routine (30 minutes, same day each week)

1. Untriaged (10 min): open issues with `status: triage`. Give each one type, area, severity and source label. Close duplicates with a link to the original.
2. No page link (5 min): search for issues where the Page URL field is empty or not an https://app.infrasity.com/docs/ URL. Ask the reporter for it, or add it from the issue text.
3. Stale (5 min): `sev: 1` older than 3 working days, `sev: 2` older than 14 days, and anything with no activity for 30 days. Reassign, downgrade with a reason, or close with a note.
4. Product hand-offs (3 min): review `status: needs-product`; check whether the product fix shipped (look at the changelog) and whether the workaround callout can come out.
5. Close the loop (5 min): for each issue closed this week, post the reply below, fill the PR, version shipped and closed date columns in the traceability table, and add the change to docs/documentation-updates.md.
6. Counts (2 min): note opened, closed and median age by `source:` label. The `source: ai-answer` and search counts need their exports connected first.

Close-the-loop reply:

```
Fixed in <PR link>. The page now says: <one-line summary>.
Live at: https://app.infrasity.com/docs/<path>
Shipped: <changelog month>. Thanks for the report; reopen this issue if it still looks wrong.
```

## Limits and not verified

- Tracker, repo, existing issues, templates and labels: not provided, so not checked. All GitHub names here are proposals.
- No feedback items, tickets, search logs or AI-answer reports were available.
- Defects D-03, D-04, D-05 and D-07 come from reading the docs text only; I did not open the app, so the docs-versus-product question is open for the product team.
- Only the pages named in section 5 were fetched live (sprints page and .md, llms.txt, the root-path 404 test, the guide page HTML, and the GitHub docs page). Everything else was read from docs/.
- The /docs/api/docs-gap endpoint was not called.
