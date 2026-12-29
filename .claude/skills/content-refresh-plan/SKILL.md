---
name: content-refresh-plan
description: "Turns one decaying or outdated post into a specific refresh plan with the exact sections to update, add or cut, and a before and after metric target. Use when asked \"how do we refresh this post\", \"plan an update for the old article\" or \"what should change in this post\"."
---

# Refresh Plan

Role: The Claude Content Engineer. Folder: Refresh.

## When to use
A post is chosen for refresh, for example from the decay finder, and an editor needs a concrete work order. A refresh is not a date change; it changes the substance to match what now ranks and what is now true.

## Inputs
- The post and its metrics if available.
- The target query. If missing, infer from the title and Search Console data.
- Product changes since publishing: changelog or release notes URL. For a unreleased product use the provided release-notes file, cite its path, and label it planned. If none exists, write "product changes not verified".

## Steps
1. Read the post and list every fact, version, command, claim and link. Mark each as likely stale and why. Unsourced superlatives ("fastest") count as facts to source or cut.
2. Search the target query and open the top 5 results. Record URL, date, format, and what they cover that the post does not.
3. Open the product changelog and official docs, plus the primary source for every third-party fact in the post (for example the official page of the database or language version it names). List changes that affect the post: renamed flags, new features, deprecated steps. If a change is planned but not released, mark it "planned" and schedule the publish after release.
4. Decide the refresh type: light (facts and links), medium (sections added and restructured), or heavy (new angle, new code). Justify using the gap.
5. Write the work order: sections to keep, rewrite, add or delete; new code to run; images to retake; title and meta changes; internal links to add.
6. Set measurable targets for 30 and 90 days using the current baseline (clicks, position, signups attributed). Targets are goals, not forecasts.
7. Add the publish rules: change the visible updated date only after substantive edits, keep the URL, add an update note at the top that says what changed.

## Output
Write `refresh/refresh-plan-<date>.md` with baseline metrics, staleness inventory, SERP comparison with URLs, the refresh type, a section-by-section work order, targets and a publish checklist.

## Done when
- [ ] Every stale fact is listed with a reason and a source URL for the correct version.
- [ ] The work order lists keep, rewrite, add and delete for specific sections.
- [ ] The SERP comparison has at least 5 opened URLs.
- [ ] Targets are tied to a stated baseline and labelled as goals.
- [ ] Publish rules cover URL preservation and the update note.

## Do not
- Do not just change the published date.
- Do not change the URL without a redirect plan.
- Do not add sections the query does not need.
- Do not promise ranking gains.
