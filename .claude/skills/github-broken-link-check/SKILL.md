---
name: github-broken-link-check
description: "Audits README, docs and example repos for broken links, redirects and dead anchors and outputs a fix list plus a CI check. Use for \"check our links\", \"find dead links in the repo\" or \"link rot audit\"."
---

# Broken Link Check

Role: The Claude GitHub Marketer. Folder: Code Samples.

## When to use
Repos link to docs, blog posts, badges and partner pages that move. Broken links waste trust. The check covers public pages only, never anything behind a login.

## Inputs
- Repo or file set to check (README, docs, CONTRIBUTING, example READMEs). Ask for the repo if none given.
- Allow list of domains that block bots or rate limit (for example LinkedIn). Default: skip and mark "not checked".
- Optional: known redirects after a rebrand or docs move.

## Steps
1. Extract every URL and relative link from Markdown files with `rg` (or a short Python script if `rg` is missing) using a regex for `](...)` and bare http links, keeping file and line for each. Do not dedupe by line; count every link, and split the count into external and relative.
2. Check each external URL with a HEAD or GET request (`curl -sIL -m 15 -o /dev/null -w "%{http_code} %{num_redirects} %{url_effective}"`) with a polite delay of about 1 second between requests and a user agent that names the project. Record the status and final URL. A DNS failure is "unreachable", never "fine"; report it as it came back.
3. Check relative links by confirming the target file exists and that heading anchors exist in the target using GitHub anchor rules (lowercase, hyphens).
4. Classify results: 200 fine, 301 or 302 update to final URL, 404 or 410 broken, unresolvable host broken, 429 or 403 not checked, timeout retry once then mark. The class counts must add up to the extraction count.
5. For each broken link look for the replacement: the Wayback availability API (`https://archive.org/wayback/available?url=<url>`), the new docs path or a site search. Record the URL found and mark confidence; if nothing exists write "no replacement found" and recommend removal.
6. Prepare a fix list with file, line, old URL, new URL or "remove".
7. Provide a CI workflow using lychee or markdown-link-check (read the tool docs first, record URL), with an ignore file and a weekly schedule.

## Output
Write `code-samples/broken-link-check-<date>.md`: Counts by class, Broken and redirect table with fix, Not checked list with reason, CI workflow YAML, Ignore file.

## Done when
- [ ] The total number of links checked matches the extraction count.
- [ ] Every broken or redirected link has file, line and a replacement or removal.
- [ ] Links not checked are listed with the reason.
- [ ] A CI workflow and ignore file are provided.

## Do not
- Do not hammer one host; keep requests slow.
- Do not call a link fine from memory.
- Do not check links that require login.
