# Infrasity Content Hub release notes: December 2026

Version: not provided (the changelog is organised by month and carries no version tags). Use "December 2026".
Release date: not provided (the changelog gives a month only).
Source: the "December 2026" section of docs/changelog.md in the public docs at https://app.infrasity.com/docs/changelog, read on 2026-12-31. Commits and PRs were not available, so no entry links to a PR or issue (see "What is missing").
Audience: content and SEO teams, marketing leaders, and developer marketing and docs teams who use the web app and the MCP server (product-brief.md). The product has no CLI, public REST API or SDK, so there are no version minimums.

## Summary

- Dev Intelligence is redesigned, and Docs compare now reads each docs page once as a developer and once as an AI agent.
- The whole platform works on mobile screens, and Generate prompts starts from a scan of your site.
- Account security and data isolation improve: email verification, password reset, and client organisations only receive their own company's data.

## Upgrade at a glance

| Item | Status |
| --- | --- |
| Breaking changes | None stated in the source. |
| Required actions | None stated in the source. |
| Minimum versions | Not applicable. The source names no versions, and the product is a hosted web app plus MCP server. |
| Behaviour changes to know about | GEO now prompts Claude "the way claude.ai answers" and counts cited sources, so Claude citation numbers may shift. Dev Intelligence readiness and benchmark scores are described as "more honest", so they may change. The source does not say whether scores are comparable with earlier runs. Confirm with the team. |
| Limits changed | Cluster prompt limit stated as 45 (see the conflict under Improved). |

## Breaking

None listed in the source.

## Security

- **Client organisations only see their own data.** A client organisation now only ever receives its own company's pages and data. Action: none. Why it matters: not stated in the source. Ask the author whether this closed a cross-client exposure and whether it should be called a security fix. PR/issue: not available.
- **Email verification and password reset for accounts.** Action: none stated. Whether existing accounts must verify is not stated. Ask the author. PR/issue: not available.

## New

- **Redesigned Dev Intelligence.** The dashboard now has four tabs with shared filters, plus views for agent sessions, flows, errors, purpose and readiness. The agent flow is an interactive Sankey chart, and clicking a country, IP check, agent, purpose or resource filters the whole Analytics tab. Docs: https://app.infrasity.com/docs/dev-intelligence/agent-analytics (opened, status 200). Note: the Dev Intelligence overview page says "five tabs", not four, so one of the two is out of date.
- **Docs compare for developers and agents.** Give it your docs URL. It finds comparable docs, reads each page as a developer and as an AI agent, checks it against the documentation-and-ADRs norms, judges each job side by side, and opens its report with what to fix first. Docs: https://app.infrasity.com/docs/dev-intelligence/overview (opened, status 200). The page returns 200, but the local copy never mentions Docs compare, so this feature has no documentation behind the link.
- **Content Hub on your phone.** The whole platform now works on mobile screens, so you can check a dashboard or review a sprint without a laptop. No docs page.
- **Prompts that start from your site.** `Generate prompts` now scans your site first, then writes prompts with the OpenAEO method, so suggestions match what you sell. Docs: https://app.infrasity.com/docs/geo-dashboard/clusters (opened, status 200). The clusters page still describes Generate prompts as reading your sitemap, so it has not been updated.
- **Distribution profiles.** Distribution now supports a developer or a finance platform profile for each company.

## Improved

- **Faster first visit.** Workspace and GEO pages stream their first data with the page, so first visits show content sooner, and functions run next to the database. No speed figure given.
- **GEO and Claude.** GEO prompts Claude the way claude.ai answers and counts the sources it cites.
- **Prompts per cluster: 45 (conflicts with the docs).** Each cluster can hold up to 45 prompts, up from 40, and Korean and Japanese prompts are asked from their own country. The docs pages geo-dashboard/clusters/managing-prompts and geo-dashboard/clusters/auto-monitor still say 40 and a 40-prompt auto-monitor limit. Confirm whether auto-monitor also moved to 45.
- **Sprint search volume.** Sprints fetch monthly search volume when you save a topic, and once for topics never looked up when a sprint opens.
- **Scope.** Scope counts Distribution and GitHub hubs toward their lines, counts Final Draft Approved and Writing items toward progress, and reads a docs tracker linked under a bare name such as "Docs".
- **Dev Intelligence checks.** AI checks use the Scrapeless and OpenAEO citation method, with more honest readiness and benchmark scores.

## Fixed

- Brand names written with spaces or in Korean are now detected in answers.
- The answer panel recognises your company under all of its names.
- Generic phrases, such as a product category, are no longer counted as a brand mention.
- Scope no longer errors for organisations without sprints. It shows a "no sprints" state.
- A leading [GitHub] tag in a topic title now counts toward the GitHub line.
- A lone sprint or template card no longer stretches across the page, and Docs compare pages no longer scroll past their content.

## Deprecated

None listed in the source.

## Dropped items

Nothing was dropped as an internal chore. Every December item describes a user-visible change, and all were kept. Two items are very close to internal: "functions run next to the database" (kept, folded into the faster first visit entry) and the card-stretching layout fix (kept). If the team considers them internal, drop them.

## Claims check

- Numbers kept: prompt limit 45 (up from 40) is a limit, not a speed or size claim. It is the source's own claim and conflicts with the docs (see Improved).
- No speed or size numbers appear in the December section, so none were removed. No benchmark is named.
- Not verified: all behaviour claims, since there is no app access or PRs.

## Link check

- Opened with status 200: dev-intelligence/agent-analytics, dev-intelligence/overview, geo-dashboard/clusters, changelog (all under https://app.infrasity.com/docs/).
- PR and issue links: not opened, none available.
- Version number format: no version exists. Release date: not provided.

## What is missing for a good release note

1. Version or release tag and a release date. The changelog gives a month only.
2. PR or issue links for every entry, so each claim can be traced.
3. An explicit upgrade box in the source: breaking changes, required actions, minimums. Each entry should say "no action needed" or the action.
4. The reason for each change where not obvious: client data isolation, email verification, "more honest" scores, and the Claude prompting change. These need a one-line why from the author.
5. Impact on existing data. Scoring and citation-method changes could move trend lines. Say whether history was recomputed.
6. Docs that match the release: Docs compare and the mobile layout have no docs page. Dev Intelligence overview says five tabs, the changelog says four. Cluster docs say 40 prompts, the changelog says 45. Generate prompts docs still say sitemap.
7. Consistent grouping. The source has no Breaking, Security or Deprecated sections. Security-relevant items sit under "Features and improvements".
8. Unclear terms for users: "OpenAEO method", "Scrapeless", "documentation-and-ADRs norms", "streams the first data". Define or link them.
9. Roles. Several items affect only admins or agencies (organisations, Distribution profile). Say who is affected.

## Announcement blurb (blog)

December brings a redesigned Dev Intelligence and a new Docs compare. Give Docs compare your docs URL and it reads each page twice, once as a developer and once as an AI agent, finds comparable docs and tells you what to fix first. Dev Intelligence now shows how AI agents use your docs, with an interactive flow chart and filters across the dashboard. Content Hub also works on your phone, Generate prompts starts from a scan of your site, and accounts gain email verification and password reset. Client organisations now only ever see their own company's data. See the full changelog at https://app.infrasity.com/docs/changelog.

## Social (one line)

Docs compare reads your docs as a developer and as an AI agent, Dev Intelligence is redesigned, and Content Hub now works on your phone: https://app.infrasity.com/docs/changelog
