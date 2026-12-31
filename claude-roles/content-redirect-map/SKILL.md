---
name: content-redirect-map
description: "Produces a redirect map for merged, renamed or removed posts, with 301 rules, chain checks and verification steps to keep link equity. Use when asked \"which URLs need redirects\", \"we merged these posts\" or \"plan the redirects for the blog migration\"."
---

# Redirect Map

Role: The Claude Content Engineer. Folder: Refresh.

## When to use
Posts are merged, deleted or moved during a refresh or a site change. Without correct redirects, links and rankings are lost and readers hit 404 pages.

## Inputs
- Old URL list and decisions: keep, merge into X, remove. If missing, build the list from the sitemap and the refresh plan.
- New URL structure and hosting or CMS type (Nginx, Netlify, Vercel, Cloudflare, WordPress) to produce the right syntax. If unknown, give a CSV and one example syntax and ask.
- Backlink or analytics data, if any, to prioritise.

## Steps
1. List every URL affected with the decision. Open each old URL and record its status code and canonical.
2. Pick the target for each: the closest equivalent page by topic and intent; the pillar or category page if none; never the home page unless there is nothing relevant, and a 410 where the content is gone and has no substitute.
3. Prioritise by traffic and backlinks if data exists. Highest-value pages get the closest match and are checked first.
4. Write the rules as a CSV (old path, new path, status code, reason) and in the syntax of the hosting platform. Use 301 for permanent moves.
5. Check for chains and loops with a script over the CSV (follow each target through the old-URL column; report any target that is itself an old URL, and any cycle). Include old redirects already in place. Flatten each chain to a single hop. Check trailing slash, case, query string and www variants.
6. Update internal links to point to the new URLs directly and update the sitemap and canonical tags.
7. Verify after deploy with an HTTP check (`curl -sI`) for each old URL: expected status and location. Record results and re-submit the sitemap. Before deploy, write the verification table with the expected values and mark the actual column "not run". A local stand-in server may test rule logic only; label it a stand-in and never present it as the live site.

## Output
Write `refresh/redirect-map-<date>.md` with the decision table, the CSV, platform syntax, chain and loop check result, the internal link update list and a verification table.

## Done when
- [ ] Every old URL has a target or a 410 with a reason.
- [ ] No redirect chains or loops exist in the map and the check is described.
- [ ] The rules are given in the platform syntax or in CSV with a stated assumption.
- [ ] Internal link and sitemap updates are listed.
- [ ] A verification procedure with expected status codes is included.

## Do not
- Do not send all old URLs to the home page.
- Do not use 302 for permanent moves.
- Do not delete pages that still earn links without a redirect.
- Do not report verification that was not run.
