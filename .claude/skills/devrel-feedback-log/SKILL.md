---
name: devrel-feedback-log
description: "Builds a structured feedback log from calls, issues, community threads and emails: deduplicated items, tags, counts and routing. Use when asked to \"log developer feedback\", \"what are users saying\" or \"feedback register\"."
---

# Feedback Log

Role: The Claude Head of DevRel. Folder: Feedback Loop.

## When to use
Feedback is scattered across GitHub, Discord, support and sales calls and nobody can say what the top complaints are. The log becomes the single source for bug digests, feature asks and product notes.

## Inputs
- Raw items (plus community-export.md). If missing, ask for exports from each source or links; do not read private channels the user cannot share.
- Existing tag list or product areas. If none, create one from the items and show it.
- Period covered.

## Steps
1. Read all items. Assign each a stable id (source prefix plus number), keeping the original id where one exists. Record source, date, author type (external user, paying team, design partner, prospect, staff) and the verbatim text.
2. Classify each item: bug, feature request, docs problem, question, praise, pricing and packaging, or noise (introductions, off-topic chat, spam). One item can have a secondary class but only one primary. Noise items stay in the log but get no theme beyond a noise theme.
3. Tag product area (install, config, plan, shadow run, rollback, integrations, cloud dashboard, databases supported) and journey stage.
4. Deduplicate: group items that describe the same underlying thing into a theme with a theme id. Keep every original id linked and count distinct authors and sources per theme.
5. Mark impact signals per theme: blocks adoption, affects paying team, affects design partner, workaround exists. Record these only from what the item says.
6. Write the log table and a summary: top 5 themes by distinct authors, then by impact signal. Highlight items that appear in 3 or more sources, since these are strongest.
7. Route each theme to an owner function (product, engineering, docs, community, sales) with a suggested next step, and list data gaps such as missing version or reproduction.

## Output
One file `feedback-loop/feedback-log-<date>.md` with: Period and sources, Tag taxonomy, Item table (id, source, date, author type, class, area, theme, quote), Theme table (counts, impact signals, owner), Top 5 summary, Gaps.

## Done when
- [ ] Every input item appears once with an id and its original text.
- [ ] Themes link back to item ids and count distinct authors and sources.
- [ ] Each item has one primary class and a product area tag.
- [ ] Impact signals are drawn from the item text only.
- [ ] Themes have an owner and a next step.

## Do not
- Do not drop items that seem minor; they may support a theme.
- Do not count a person twice for the same issue.
- Do not infer revenue impact that no item states.
- Do not include personal contact data in the log.
