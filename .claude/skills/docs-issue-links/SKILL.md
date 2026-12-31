---
name: docs-issue-links
description: "Links docs problems to GitHub issues, tickets and PRs and produces templates, labels and a traceability table. Use when asked 'connect docs feedback to issues', 'docs issue template' or 'track docs bugs in GitHub'."
---

# Issue Links

Role: The Claude Docs Lead. Folder: Feedback.

## When to use
Docs problems live in chat, comments and tickets, and fixes are not traceable. The owner wants every problem tied to an issue and every issue to the page and the change.

## Inputs
- Docs repo and issue tracker. If missing, ask which tracker holds docs work.
- Open feedback and tickets.
- Existing labels and templates. If none, propose them.

## Steps
1. Check the tracker for existing docs issues and templates; record their URLs and any labelling convention. Open the repo URL. If it does not exist or cannot be reached, write the URL and the result (for example HTTP 404), mark existing issues and templates "not checked", and continue with proposals.
2. Design the issue template: page URL, what you tried, expected, actual, version, evidence link, severity. Provide it as the YAML issue form for GitHub or Markdown for others.
3. Define labels: type (docs-bug, docs-missing, docs-unclear), area, severity, source (feedback, ticket, search, ai-answer) and status labels. Keep it under 15.
4. Add a 'Report an issue' link to each page that pre-fills page URL and title, and give the URL pattern. Open the tracker's documentation on prefill parameters. On GitHub, form fields are prefilled by their `id` and some parameters need write permission, so keep labels in the template, not in the public link. Show one example link with the values URL-encoded.
5. Create the traceability table: feedback item, issue, page, PR, version shipped, closed date. Seed it from the input.
6. Write the PR template line that requires 'Fixes #issue' and a docs-impact checklist for product PRs.
7. Define the weekly review: stale issues, items without a page link, and the close-the-loop reply.

## Output
Write `feedback/issue-links-<date>.md` with: current tracker findings; issue form code; label set; page-link URL pattern; traceability table seeded from input; PR template snippet; weekly routine.

## Done when
- [ ] The issue form has page URL, version, expected and actual fields and is valid syntax.
- [ ] The label set is under 15 labels with definitions.
- [ ] The traceability table is seeded with every input item.
- [ ] A pre-filled report link pattern is given.

## Do not
- Do not create issues in a real tracker without permission.
- Do not copy customer data into public issues.
- Do not use labels no one will maintain.
