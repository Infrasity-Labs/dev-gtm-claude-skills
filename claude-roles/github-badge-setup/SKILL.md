---
name: github-badge-setup
description: "Selects and writes working README badges (build, version, license, downloads, community) with verified URLs. Use when someone says \"add badges to our README\", \"which badges should we use\" or \"our badges are broken\"."
---

# Badge Setup

Role: The Claude GitHub Marketer. Folder: READMEs.

## When to use
A repo has no badges, a wall of decorative ones, or broken ones. Badges are trust signals only if they are live, relevant and few.

## Inputs
- Repo URL and its CI, package registry and licence facts. Ask which registry the package is published to if unclear. Badges need a live public repo: if the repo is private, run the skill on a real public repo of the same kind and say so, because a badge on a repo you cannot open cannot be verified.
- Existing README badge block, if any.
- Community links (Discord, Slack, discussions). If none exist, skip community badges.

## Steps
1. Open the repo and note: CI provider and workflow file names (Actions tab), registry listing URL, latest release tag, licence file, docs site. Record URLs.
2. Choose at most 6 badges in this order: build status, latest version, licence, one adoption signal (downloads or stars if meaningful), docs link, community link. Drop any that would show a bad or empty number.
3. Build each badge URL from the badge service docs (shields.io or the GitHub Actions native badge). Open the docs page used and record it.
4. Fetch each badge image URL (for example with curl, then read the SVG `aria-label` or `<title>`) and confirm it renders real data, not "invalid", "inaccessible", "not found" or "not identifiable". Also fetch each link target and note its HTTP status. Note the result per badge. If a badge draws its text as paths so no label can be read, say "renders, text not machine-read", and accept it only when the badge shows a fixed label with no number.
5. Write the Markdown with alt text and link targets, on one line or one row group, placed under the title.
6. Add a "Do not add" list of badges rejected with reasons (for example coverage with no real coverage tool, a dynamic badge that renders a bad value, or a static badge that must be edited by hand).
7. Add a maintenance note: who updates version pins and how to see if a badge breaks.

## Output
Write `readmes/badge-setup-<date>.md`: Chosen badges table (purpose, source URL, verified result), the copy-paste Markdown block, Rejected badges, Maintenance note, Sources.

## Done when
- [ ] At most 6 badges, each with a verified render result.
- [ ] Each badge links to a page that explains the claim (workflow, registry, licence).
- [ ] Markdown block uses alt text and is ready to paste.
- [ ] Rejected badges are listed with reasons.

## Do not
- Do not add a badge whose value you did not see render.
- Do not use made-up badge services or static badges that fake a number.
- Do not link badges to unrelated pages.
