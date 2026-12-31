---
name: docs-nav-review
description: "Reviews docs navigation and information architecture and proposes a restructured sidebar with a page move map and redirects. Use when asked 'is our docs nav confusing', 'restructure the sidebar' or 'people cannot find pages'."
---

# Nav Review

Role: The Claude Docs Lead. Folder: Structure.

## When to use
The docs have grown by accretion. Readers use search because the sidebar does not match their tasks. The owner has the current nav and some usage data.

## Inputs
- Current navigation tree: sitemap, sidebar config or the site URL. If missing, crawl the public nav and record the URLs opened.
- Usage evidence: analytics and search. If missing, base the review on task analysis only and say so.
- Product areas and user types.

## Steps
1. Export the tree with depth, page count per section and page titles. Flag sections over 12 children, depth over 3, and orphan pages.
2. Run a task test: list 10 tasks users do, and for each trace the clicks from the docs home to the answer using the current nav. State the counting rule first (one click is one link or menu expand) and also record items scanned. A task whose page does not exist, or whose page lacks the answer, is a dead end: record it as such, not as a click count alone.
3. Check labels: are they in user words or internal jargon? Compare with search query wording.
4. Check balance: do reference, guides, concepts and quickstart each have a clear home? Are there duplicate or competing homes?
5. Design the new tree: top level by user journey (start, build, operate, reference, troubleshooting), at most 7 items per level, titles from search wording.
6. Write the move map: old URL, new URL, action (keep, move, merge, delete, create), redirect needed. Re-run the same 10 tasks on the new tree with the same counting rule and record clicks, items scanned and dead ends. If clicks rise for some tasks, say so.
7. List risks: broken inbound links, search ranking, translated pages, and a sequence for rollout.

## Output
Write `structure/nav-review-<date>.md` with: current tree summary; task test table before and after; findings; proposed tree; move and redirect map; rollout plan; evidence limits.

## Done when
- [ ] Ten tasks are traced with click counts before and after.
- [ ] The proposed tree has no level over 7 items, and labels use user wording with evidence.
- [ ] Every moved page appears in the map with a redirect decision.
- [ ] Evidence limits are stated if usage data was not available.

## Do not
- Do not reorganise by internal team structure.
- Do not delete pages without a redirect or merge plan.
- Do not claim improvement not backed by the task trace.
