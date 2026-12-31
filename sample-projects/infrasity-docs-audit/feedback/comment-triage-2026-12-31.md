# Docs comment triage: procedure, tags and reply templates (2026-12-31)

Run on: the public Infrasity Content Hub docs (https://app.infrasity.com/docs) on 2026-12-31, using the 75 Markdown pages in docs/ and a check of the live site.

## 1. Status: no comments to triage

No comment export was provided and the request says none are available. So there are 0 comments, 0 classes to count, 0 verified items and 0 fix tickets. Nothing below is a result about real readers. Section 2 is a check of how feedback can arrive today. Sections 3 to 9 are the procedure to run when comments exist. Section 10 says what to export or connect.

Counts by class (all zero, shown so the weekly file keeps one shape):

| Class | Count |
| --- | --- |
| error in docs | 0 |
| missing content | 0 |
| confusing content | 0 |
| product bug | 0 |
| feature request | 0 |
| support question | 0 |
| spam or noise | 0 |
| ratings with no text (ignored) | 0 |

## 2. How a reader can leave feedback today (checked)

Sources opened: https://app.infrasity.com/docs/guides/faq (HTML, status 200, and its .md version, status 200), https://app.infrasity.com/docs/llms.txt, and the local copy of https://app.infrasity.com/docs/guides/when-the-docs-dont-have-the-answer (docs/guides/when-the-docs-dont-have-the-answer.md). The FAQ page was fetched as raw HTML once; I did not run the page in a browser.

| Channel | Finding | Evidence |
| --- | --- | --- |
| Page rating or "was this helpful" | None found in the page HTML | No matching text on the FAQ page; its buttons are theme toggle, sidebar, search, table-of-contents, and "Copy page" / "Open" |
| Comment box (Disqus, Giscus, similar) | None found | No such script or text in the HTML |
| "Edit this page" or "Report an issue" link | None found | Only link targets in the HTML were the home page, the logo and the .md version |
| Contact email, support link, GitHub link | None found in the 75 docs pages | Search of docs/ for contact, support, email and GitHub shows only product features (Slack alerts, GitHub deliverables), not a way to reach the team |
| Docs-gap endpoint | Exists, built for AI agents | `POST https://app.infrasity.com/docs/api/docs-gap`, linked from llms.txt ("When the docs do not have the answer") and described in docs/guides/when-the-docs-dont-have-the-answer.md |

What the docs-gap endpoint does, per the docs page (not tested, because posting to it is out of bounds for this audit):
- Fields: `question` (required, 8 to 500 characters), `searched`, `agent`, `source_page`, `notes` (all optional, with limits).
- Statuses: `202` accepted (`created`, `duplicate` or `notified`); `400`, `413`, `429`, `502`, `503` not delivered.
- Each distinct question becomes one GitHub issue labelled `docs-gap` (default repo `Infrasity-Labs/content-hub-docs`); a repeat adds a comment to the open issue, so the comment count is the frequency; a new issue is posted to the docs team's Slack channel; closing the issue closes the loop.
- Reports must not contain personal data, credentials or customer data.

Findings:
1. F1. A human reader has no visible way to comment, rate or report a problem on a docs page. The only documented feedback path is the docs-gap endpoint, and the docs describe it as an agent action. Nothing on the FAQ page points a person to it. (Not verified: other pages, or widgets that load only after sign-in or after JavaScript runs.)
2. F2. The docs-gap channel captures only "docs do not answer this" (missing content). It has no field for "this page is wrong", "this is confusing" or "the app disagrees with the page", and no rating. Those classes would have to arrive another way.
3. F3. The docs do not state who answers the docs-gap issues, in what order, or whether the asker is told when an issue closes. The `reference` link in a `202` reply is the only loop-closing hint ("when available" per llms.txt).
4. F4. The docs say llms.txt tells an agent to answer only from the docs; the second half (report) depends on the agent actually posting. The `duplicate` and `notified` statuses mean repeats are counted, which is useful for triage weighting.

## 3. Intake and weekly routine

Run once a week on a fixed day, one hour.

1. Pull every source into one list: docs-gap GitHub issues labelled `docs-gap` (new, plus new comments on open ones), any page widget export, email or Slack feedback. Record id, date, page URL, source.
2. Strip personal data (names, emails, company names, account ids). Number comments `C-YYYYMMDD-01`, and keep the page URL. Docs-gap issues already ban personal data; still check `notes`.
3. Count ratings with no text and list them under ignored; do not triage them.
4. Classify (section 4), verify (section 5), decide (section 6), group duplicates, draft replies (section 7), write the weekly file `feedback/comment-triage-<date>.md` with this structure: counts by class; triage table (id, page, class, verified, action, owner); reply drafts; fix tickets; ignored items with reasons.

## 4. Tags

Use one class tag per comment. Add `dup:<id>` for a duplicate of a comment already in the week's list.

| Tag | Use when | Typical first action |
| --- | --- | --- |
| `docs-error` | The page states something false against the app, another page or the changelog | Fix now or queue |
| `docs-missing` | The topic is not covered (includes every docs-gap report) | Queue a page or section |
| `docs-confusing` | The content is there but the reader could not use it | Fix now if wording; queue if structure |
| `product-bug` | The page is right and the app misbehaves | Route to product |
| `feature-request` | Asks for something the product does not do | Route to product, reply only |
| `support-question` | Account or data question needing a person | Route to support |
| `noise` | Spam, empty, off-topic, test text | Ignore |

Verification tags: `verified` (page checked, claim holds), `not-reproduced` (page checked, claim does not hold), `page-unavailable` (source used is named), `unclear` (comment too short to check; ask in reply if a reply channel exists).

Urgency tags: `U1` wrong text that could cause data loss, a wrong step in setup or auth, or a claim that gives the wrong limit or tool name; `U2` wrong or missing text that blocks a task; `U3` polish.

## 5. Verification rules

For each comment, open the page (live URL, or its `.md` version, or the saved file in docs/) and check the exact sentence the reader means. Record the evidence as `file:line` and quote the text. If the page cannot be opened, name the substitute source (changelog at docs/changelog.md, docs/documentation-updates.md, ticket). The docs themselves say the changelog should be checked when a page and the app disagree, so check the changelog before calling a page wrong. Never mark a comment true without this check. For `product-bug`, the docs can only show what the page promises; the app behaviour must be confirmed by product.

## 6. Decision rules

| Action | Rule | Owner (role names; no ownership map was provided) |
| --- | --- | --- |
| Fix now | Under 15 minutes, evidence in hand, `docs-error` or wording fix | Docs owner |
| Queue | New page or section, or larger rewrite | Docs owner |
| Route to product | `product-bug`, `feature-request` | Product owner |
| Route to support | `support-question` | Support owner |
| Reply only | Answer already on a page, or a request we will not act on | Docs owner |
| Ignore | `noise`, or rating without text | Docs owner |

Sort the table by action (fix now, queue, route, reply only, ignore), then by `U1` to `U3`, then by duplicate count (docs-gap comment counts on an open issue are the duplicate count).

Duplicates: one fix ticket lists every comment id it closes. For docs-gap, the open issue and its comment count is the group; do not create a second ticket.

Closing the loop for docs-gap: write the page or section, add it to llms.txt if it is a new page (check that the index lists it), close the issue. Per the docs, if agents ask again after closing, a new issue opens, which is the signal that the fix missed.

## 7. Reply templates

Rules: thank, state what will change or give the answer, link the page. Never give a date or promise. Never defensive. Never name the commenter. Replies are drafts until a reply channel and its visibility are known. Docs-gap reports have no documented route back to the asker, so these templates apply to channels that allow replies.

`docs-error`, verified:
> Thanks for flagging this. You are right: [page title]([URL]) said [wrong claim]. We are correcting it to say [correct claim].

`docs-error`, not reproduced:
> Thanks for reporting this. We checked [page title]([URL]) and it says [exact text]. Could you tell us what you saw in the app, and which screen? That helps us find where the page and the product differ.

`docs-missing`:
> Thanks for telling us this was not covered. We have added it to the docs list as a gap. For now, [nearest page]([URL]) covers [related part].

`docs-confusing`:
> Thanks for the feedback. We are rewriting [section] on [page title]([URL]) to make [step] clearer. In short: [one-sentence answer].

`product-bug`:
> Thanks for the report. The docs describe [expected behaviour] on [page title]([URL]), so this looks like the product not matching. We have passed it to the product team.

`feature-request`:
> Thanks for the idea. Content Hub does not do this today, and [page title]([URL]) describes what it does. We have shared your request with the product team.

`support-question` (account or data):
> Thanks for asking. This needs a look at your account, which we cannot do from the docs. We have passed it to support. Please do not post account details here.

`noise`: no reply.

Banned words in replies: "as stated", "obviously", "you should have", dates, "soon", "next release".

## 8. Fix-ticket template

```
Title: [docs-error|docs-missing|docs-confusing] <page slug>: <what is wrong>
Comments closed: <ids> (count: N)
Page: <URL>   File: docs/<path>.md   Line: <n>
Evidence: <quote of current text> / <source of the correct fact>
Expected change: <one or two sentences>
Urgency: U1|U2|U3   Owner: <role>
Done when: page updated, comment ids replied to or closed, docs-gap issue closed if any
```

## 9. Ignored items

None this week (no comments, no ratings).

## 10. Limits and what to export or connect

- No comments, ratings or tickets exist in this project, so nothing was classified or verified.
- The live check was one fetched page plus llms.txt; a widget that loads only after JavaScript or sign-in would not show in raw HTML. Confirm in a browser.
- The docs-gap endpoint was not called (POST is out of bounds here), so its real response and the GitHub and Slack steps are as documented, not tested. The docs repository was not provided, so the `docs-gap` issues cannot be read.
- Export or connect for next run: (1) export open and closed issues labelled `docs-gap` from the docs repository with their comment counts; (2) any feedback widget, rating or email inbox export with page URL and date; (3) the ownership map for docs, product and support; (4) whether replies are public and through which channel.
- Decision for the owner: add a visible way for readers to report a wrong or confusing page, with a page URL field, since today only missing content has a documented route.
