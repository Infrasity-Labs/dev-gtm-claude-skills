---
name: devrel-example-fixes
description: "Audits code samples across docs, blog and the examples repo for breakage and drift, and writes tested replacements. Use when asked to \"fix our examples\", \"are the code samples still correct\" or \"example audit\"."
---

# Example Fixes

Role: The Claude Head of DevRel. Folder: Docs Partnership.

## When to use
Samples in docs and posts have drifted from the product version, and developers copy and fail. The result is a prioritised repair list with corrected snippets.

## Inputs
- List of pages or repos with examples. If missing, ask for URLs or crawl the docs navigation and the blog index. Any source that does not exist or cannot be opened goes in the inventory as "not provided or not opened"; to rehearse the method, a clearly labelled public stand-in is allowed and its findings are never claims about the real product.
- Current supported product version and changelog. If missing, read the repo releases page and record the URL.
- Ability to run code. If not, mark all findings static review only.

## Steps
1. Inventory the examples: URL, language, command or code, the product version it targets, and whether the page shows a last-updated date. Build a table.
2. Compare each example with the current docs, changelog and CLI help: check flags, config keys, file names, outputs and defaults. Record the evidence URL for every mismatch.
3. If you can run code, run the sample on a clean environment and keep the real output. Otherwise perform static review and label the result "not run".
4. Classify issues: broken (fails), deprecated (works but discouraged), misleading (works but wrong claim), stale output, unsafe (secrets, destructive default), and style only. Skip style only.
5. Prioritise by traffic or links where known and by position in the journey; samples in the quickstart come first. Where traffic is unknown say so.
6. Write the corrected snippet for each top issue with before and after, and the page to edit. Mark the ones you ran as tested.
7. Add a prevention plan: run examples in CI on each release, add a version stamp to each page, and an owner list.

## Output
One file `docs-partnership/example-fixes-<date>.md` with: Inventory table, Findings (URL, evidence, class, severity), Corrected snippets with tested or not-run flag, Priority order, Prevention plan.

## Done when
- [ ] The inventory covers the docs, blog and examples repo sources provided.
- [ ] Each finding cites the page URL and the evidence of the mismatch.
- [ ] Corrected snippets are marked tested or not run.
- [ ] Issues are classified and ordered by place in the user journey.
- [ ] A prevention plan includes CI and ownership.

## Do not
- Do not mark a snippet tested unless you ran it.
- Do not invent flags or config keys; take them from docs or help output.
- Do not report style preferences as breakage.
- Do not run destructive commands against anything but a throwaway database.
