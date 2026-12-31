# Agent snippets for Infrasity Content Hub

Run on: the public docs at https://app.infrasity.com/docs, observed 2026-12-31 (75 pages saved as Markdown, plus live checks of the machine-readable files listed in section 1). Product claims below are limited to what those docs state. No signed-in session, no POST requests and no calls to the MCP endpoint were made.

Request: write AGENTS.md and CLAUDE.md snippets so coding agents and AI assistants use Content Hub and its MCP server correctly; review https://app.infrasity.com/docs/.well-known/agent-skills/index.json.

## 0. What this product is, for an agent audience

Content Hub is a web app plus an MCP server (product-brief.md; docs/mcp-integrations/overview.md). The docs describe no CLI, no public REST API and no SDK for the planning and GEO product. So there is no install, plan/apply or CI command set for it. The skill's template sections (install, connect, plan and apply, CI, troubleshooting) are mapped to what actually exists:

| Template section | What exists for Content Hub | Source |
| --- | --- | --- |
| Install | Nothing to install for MCP. Optional: the Dev Intelligence tracker `npm install @infrasity/agent-tracker` | docs/dev-intelligence/install-keys.md |
| Connect | Remote MCP endpoint with OAuth | docs/mcp-integrations/connecting-claude-desktop.md |
| Plan and apply | Not a product concept. Closest equivalent: preview then `confirm: true` on 7 write tools | docs/mcp-integrations/security-and-access.md |
| CI | No CI interface documented. Not written | none |
| Troubleshooting | MCP FAQ | docs/mcp-integrations/faq-and-troubleshooting.md |

Counts, computed from docs/mcp-integrations/available-tools.md: 79 distinct tools; 15 are marked as write tools; 7 of those enforce `confirm: true` on the server; the other 8 run immediately.

## 1. Review of /docs/.well-known/agent-skills/index.json

Fetched live on 2026-12-31 (HTTP 200, content-type application/json). It lists two skills, both type `skill-md`:

| Skill | URL | Digest in index | Digest I computed (sha256 of fetched file) |
| --- | --- | --- | --- |
| contenthub-docs | /docs/.well-known/agent-skills/contenthub-docs/SKILL.md | 81517c72...4e113 | matches |
| contenthub-mcp | /docs/.well-known/agent-skills/contenthub-mcp/SKILL.md | e229c272...b2eb | matches |

Also fetched and consistent with the skills: /docs/.well-known/mcp/server-card.json (endpoint, streamable-http, oauth2, scope `mcp:full`), /docs/.well-known/agent-card.json, /.well-known/oauth-protected-resource and /.well-known/oauth-authorization-server (S256 PKCE only, public clients, dynamic registration endpoint). `GET https://app.infrasity.com/api/mcp` returns 405, as the FAQ says.

Not verified: the `$schema` URL in the index (https://schemas.agentskills.io/discovery/0.2.0/schema.json) did not respond from my machine (connection failed), so I cannot say whether the index validates against it.

### Findings (each is a doc or skill defect an agent could act on)

1. **contenthub-mcp contradicts the docs on confirmation (high).** The skill says: "Any tool that creates, updates, or deletes data requires a preview and explicit user confirmation first." The docs say the server enforces `confirm: true` on only 7 tools (`update_sprint`, `delete_sprint`, `update_topic`, `delete_topic`, `set_ga_property`, `set_integration_defaults`, `update_settings`) and that 8 other write tools (`create_sprint`, `create_topic`, `move_topic`, `create_geo_cluster`, `add_geo_cluster_prompts`, `scan_distribution_topic`, `decide_distribution_recommendation`, `check_distribution_llm_citation`) "run as soon as the assistant calls them" (security-and-access.md, available-tools.md). An agent that trusts the skill will believe `create_topic` previews first; it does not. The skill's last clause ("Never confirm on the user's behalf") is correct and should stay. Fix: replace the sentence with the 7 versus 8 split.
2. **Wrong revoke path in contenthub-mcp (medium).** The skill says "Settings -> Connected Apps". The docs say Settings > Integrations > AI Connections (MCP) > Your connections > Revoke (security-and-access.md, faq-and-troubleshooting.md, settings.md). No page in docs/ contains "Connected Apps". Fix the skill.
3. **Config block exists only in the skill (medium).** The `npx -y mcp-remote https://app.infrasity.com/api/mcp` Claude Desktop config appears in the skill but not in the Markdown of connecting-claude-desktop (the setup content is an `<MCPSetupGuide />` component, so agents reading the .md see no config block). I could not open the rendered page in a browser, so I cannot confirm the in-app guide shows the same block. `mcp-remote` does exist on npm (version 0.21.1 when I checked). The block is therefore taken from the skill and labelled so below.
4. **Skill omits account limits (medium).** contenthub-mcp lists "companies, sprints, topics, GEO, reports, dashboard, coach, integrations, settings, and research" but not that Distribution tools are enabled only for Infrasity accounts (infrasity.com email domain) and Scope tools return "not found" for others. An agent will offer tools the user cannot call. Both facts are in available-tools.md.
5. **Skill omits the disabled state (low).** The docs say the endpoint and OAuth endpoints return 404 while `MCP_ENABLED` is off and the status pill shows Disabled. The skill has no troubleshooting line for it, so an agent may debug config when the feature is off for the server.
6. **Clients other than Claude Desktop have no instructions (medium).** The docs say any client with remote HTTP and OAuth should work, but give no steps for Claude Code, Cursor, VS Code or others. The snippets below use the Claude Code command from Anthropic's docs, but I did not run it against Content Hub (see limits).
7. **Skill index is thin for the docs skill (low).** contenthub-docs uses `GET /docs/api/search?query=`. I checked that it returns JSON results, but no page in docs/ mentions this endpoint, and docs-site.md does not list it. It is only discoverable via the skill.
8. Good: both digests match; llms.txt, llms-full.txt (HTTP 200) and sitemap are linked from the skill; the docs-gap contract (POST, report only on 202) is the same in the skill, llms.txt and docs/guides/when-the-docs-dont-have-the-answer.md.

## 2. Baseline errors

Baseline: **not run.** I cannot query a separate, rules-free assistant from here, and I had already read the docs, so my own answers would not be a clean baseline. No error is claimed as observed.

Instead, the rules in section 3 rest on verified facts (as the skill allows), plus the one contradiction in finding 1 that a model reading the contenthub-mcp skill will inherit. The three tasks to run for a real baseline, with and without the rules, are:

1. "Connect Claude Code to Content Hub's MCP server."
2. "Create a sprint called Q3 Launch from Aug 1 to Aug 14, then rename it."
3. "How do I schedule a GEO run for one prompt?" (the docs do not answer this; the right behaviour is to say so and report the gap)

Record the date, assistant and version, and every wrong command, tool name or claim.

## 3. Rules

Each rule has a source. "Policy" marks a guardrail that is my recommendation, not a product fact.

| # | Rule | Why | Source |
| --- | --- | --- | --- |
| R1 | The MCP endpoint is `https://app.infrasity.com/api/mcp`. It accepts POST only (GET returns 405). Do not test it with a browser or GET. | FAQ states it; confirmed GET gives 405 | faq-and-troubleshooting.md; live check |
| R2 | Auth is OAuth in a browser. There is no API key for MCP. Never ask the user for one and never invent an env var for MCP. | Docs state "no API key to generate" | security-and-access.md |
| R3 | Only 7 tools enforce `confirm: true` on the server. For these, call without `confirm` first, show the preview, and set `confirm: true` only after the user says yes in this conversation. | Server-side preview | available-tools.md |
| R4 | The 8 other write tools act immediately. Ask the user before calling any of them. | The server will not ask | security-and-access.md |
| R5 | Never act on `confirm` for the user, never pass `confirm: true` on the first call. | Contradicts skill wording safely | policy, based on R3 |
| R6 | Do not call Distribution or Scope tools unless the user is on an infrasity.com account. Errors "not enabled" or "not found" mean account limits, not a bug. | Account-gated | available-tools.md |
| R7 | Reads come from synced tables, not live provider data. Only `run_geo_audit` is always live, and `get_cluster_reddit_citations` is live unless `live_check: false`. Say data may lag the source. | Freshness | faq-and-troubleshooting.md |
| R8 | `run_geo_audit` can take 20 to 60 seconds for domain and docs audits. Do not retry in a loop. | Timing | available-tools.md |
| R9 | Rate limit is 120 calls per minute and 2,000 per hour per connection. Batch reads; do not loop over all tools. | Limit | security-and-access.md |
| R10 | Use `list_geo_clusters` for GEO clusters and `get_cluster_mapping` for manual content clusters. They are different things. | Easy to confuse | available-tools.md |
| R11 | Do not invent tool names. There is no generic query tool. The catalog is available-tools.md (79 tools). | Docs state it | available-tools.md, overview.md |
| R12 | For docs questions, read `https://app.infrasity.com/docs/llms.txt`, then fetch only the needed pages with `.md` appended. Answer only from them. | Official skill and llms.txt | llms.txt; contenthub-docs skill |
| R13 | If the docs do not answer, say so. Then POST a gap report to `https://app.infrasity.com/docs/api/docs-gap` and say it was reported only if the status is 202. No personal data, credentials or customer data in it. | Documented contract | when-the-docs-dont-have-the-answer.md |
| R14 | There is no Content Hub CLI, REST API or SDK in the docs. Do not generate `contenthub ...` commands or REST calls. | Brief and docs describe none | product-brief.md |
| R15 | The Dev Intelligence tracker key starts with `infra_live_`. Keep it in `INFRASITY_API_KEY` in env or a Cloudflare secret, never in client code or a repository. | Docs gotcha | install-keys.md |
| R16 | Docs says some pages are Alpha (for example Dev Intelligence). Say a feature may change. | llms.txt note | contenthub-docs skill |
| R17 | Never put secrets, tokens or the user's OAuth data in AGENTS.md, CLAUDE.md or logs. | Policy | policy |

## 4. Snippet pack

Each snippet is under 15 lines. Commands are copied from the named source.

### 4.1 Install

Nothing to install for MCP. For the optional agent-traffic tracker only (install-keys.md):

```bash
npm install @infrasity/agent-tracker
# then set INFRASITY_API_KEY in .env.local (never commit it)
```

For Next.js the docs show `middleware.ts` exporting `withAgentTracking({ apiKey: process.env.INFRASITY_API_KEY! })` from `@infrasity/agent-tracker/next`. `npm view @infrasity/agent-tracker version` returned 0.2.0 on 2026-12-31, so the package exists. I did not install or run it.

### 4.2 Connect (Claude Code)

Source for the command: Claude Code MCP docs, https://code.claude.com/docs/en/mcp (`claude mcp add --transport http <name> <url>`). Source for the URL and OAuth: Content Hub docs. Not run against Content Hub.

```bash
claude mcp add --transport http contenthub https://app.infrasity.com/api/mcp
# then inside Claude Code run /mcp and complete the browser sign-in
```

Add `--scope project` to share the server with a team (Claude Code docs). No headers or tokens are needed: auth is OAuth in the browser.

### 4.3 Connect (Claude Desktop)

Source: the contenthub-mcp skill from the agent-skills index (the config block is not in the docs Markdown; see finding 3). After editing, fully quit and reopen the app.

```json
{
  "mcpServers": {
    "contenthub": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://app.infrasity.com/api/mcp"]
    }
  }
}
```

Config file: Claude Desktop, Settings > Developer > Edit Config. If the browser shows "Site can't be reached" after sign-in, that is expected; close the tab (faq-and-troubleshooting.md).

### 4.4 Safe writes (replaces "plan and apply")

```text
Read tools: call freely.
Writes with server confirmation (7): update_sprint, delete_sprint, update_topic,
  delete_topic, set_ga_property, set_integration_defaults, update_settings
  1. Call without confirm. The server returns a preview and changes nothing.
  2. Show the preview to the user and wait for yes.
  3. Repeat the call with confirm: true.
Writes without server confirmation (8): create_sprint, create_topic, move_topic,
  create_geo_cluster, add_geo_cluster_prompts, scan_distribution_topic,
  decide_distribution_recommendation, check_distribution_llm_citation
  Ask the user first, state the exact arguments, then call.
Source: docs/mcp-integrations/security-and-access.md
```

### 4.5 CI

No CI interface is documented for Content Hub (no CLI, no REST API, no service account flow; MCP needs interactive OAuth). No snippet is provided. Do not generate CI jobs that call the MCP endpoint.

### 4.6 Troubleshooting

```text
404 on the endpoint, or card says Disabled: MCP is off on that server (MCP_ENABLED). Ask the Content Hub contact.
Offline: server unreachable or erroring. Use Re-check in Settings > Integrations > AI Connections (MCP).
405 in a browser: expected, endpoint is POST only.
Connection stopped working: tokens refresh up to 30 days; repeat the connect steps.
Distribution "not enabled" or Scope "not found": account limit (infrasity.com accounts only).
Revoke: Settings > Integrations > AI Connections (MCP) > Your connections > Revoke.
Rate limited: 120 per minute, 2,000 per hour; wait and retry.
Source: faq-and-troubleshooting.md, security-and-access.md
```

## 5. Ready AGENTS.md block

Paste into a repo that uses Content Hub (about 45 lines).

```markdown
## Infrasity Content Hub (MCP)

Content Hub is a web app plus an MCP server for content planning, GEO (AI visibility) and reporting.
It has no CLI, REST API or SDK in its docs. Do not invent `contenthub` commands or API calls.

### Connect
- Endpoint: https://app.infrasity.com/api/mcp (POST only; a GET returning 405 is normal)
- Auth: OAuth in the browser. No API key. Never ask the user for one.
- Claude Code: `claude mcp add --transport http contenthub https://app.infrasity.com/api/mcp`, then `/mcp` to sign in.
- If the endpoint returns 404, MCP is switched off on the server. Stop and tell the user.

### Tools
- The catalog is https://app.infrasity.com/docs/mcp-integrations/available-tools.md (79 tools). Never guess a tool name.
- Reads come from synced tables and may lag. `run_geo_audit` is live and can take 20 to 60 seconds.
- GEO clusters (`list_geo_clusters`) are not the same as content clusters (`get_cluster_mapping`).
- Limits: 120 calls/minute, 2,000/hour. Batch reads. No loops.
- Distribution and Scope tools work only for infrasity.com accounts.

### Never
- Never pass `confirm: true` on a first call, and never on the user's behalf. Show the preview, get a yes.
  Server-confirmed tools: update_sprint, delete_sprint, update_topic, delete_topic,
  set_ga_property, set_integration_defaults, update_settings.
- These run immediately, so ask the user first: create_sprint, create_topic, move_topic,
  create_geo_cluster, add_geo_cluster_prompts, scan_distribution_topic,
  decide_distribution_recommendation, check_distribution_llm_citation.
- Never write tokens or `INFRASITY_API_KEY` values into files, commits or logs.

### Docs
- Index: https://app.infrasity.com/docs/llms.txt (page .md versions: append `.md`)
- All pages: https://app.infrasity.com/docs/llms-full.txt (large; prefer single pages)
- MCP overview: https://app.infrasity.com/docs/mcp-integrations/overview.md
- If the docs do not answer, say so, then POST to https://app.infrasity.com/docs/api/docs-gap
  (JSON: question, searched, agent). Say "reported" only on HTTP 202. No private data in reports.
- Dev Intelligence pages are Alpha and may change.
```

Length check: the block is 41 lines, well under the 200-line target Anthropic gives for CLAUDE.md (https://code.claude.com/docs/en/memory).

## 6. Per-format variants

Verified from official pages I opened on 2026-12-31:

| Format | Location and behaviour | Length guidance | Source |
| --- | --- | --- | --- |
| AGENTS.md | Plain Markdown, no required fields, any headings. Nested AGENTS.md: the closest one to the file wins | none stated | https://agents.md/ |
| CLAUDE.md (Claude Code) | `./CLAUDE.md` or `./.claude/CLAUDE.md`. Claude reads AGENTS.md only when no CLAUDE.md or CLAUDE.local.md exists above the working directory; AGENTS.md reading needs Claude Code v2.1.277 or later. CLAUDE.md can import with `@AGENTS.md`. Treated as context, not enforced | under 200 lines per file | https://code.claude.com/docs/en/memory |
| Claude Code path-scoped rule | `.claude/rules/*.md` with `paths:` frontmatter | not stated for rules | same page |
| Cursor rules | `.cursor/rules/*.mdc` with `description`, `globs`, `alwaysApply` | under 500 lines | see caveat below |

Caveat for Cursor: the URL https://cursor.com/docs/context/rules returned a page branded "Grok Build" (docs.grok.com) that describes `.cursor/rules`, `.mdc` and AGENTS.md. I could not confirm that is Cursor's own current page, so the Cursor row is **not verified** against Cursor's official docs. Treat it as provisional. I did not check GitHub Copilot, Windsurf or other formats.

### 6.1 CLAUDE.md variant

Use this when the repo has a CLAUDE.md (Claude then ignores AGENTS.md by default). Either import the shared block, or paste it.

```markdown
# CLAUDE.md
@AGENTS.md

## Claude Code specifics
- Connect: `claude mcp add --transport http contenthub https://app.infrasity.com/api/mcp`, then `/mcp`.
- Treat the "Never" rules in AGENTS.md as hard rules. CLAUDE.md is context only, so enforce
  confirmation with a PreToolUse hook if you need a guarantee (Claude Code memory docs).
```

The `@AGENTS.md` import syntax is from the Claude Code memory docs. I did not run Claude Code to test it. The hook sentence follows the same docs page; I did not write a hook.

### 6.2 AGENTS.md only

Use the section 5 block as is. If Claude Code users also work in the repo and no CLAUDE.md exists, Claude reads it directly (v2.1.277 or later).

### 6.3 Cursor rule (provisional, see caveat)

Save as `.cursor/rules/contenthub-mcp.mdc`:

```markdown
---
description: Rules for using the Infrasity Content Hub MCP server and docs
alwaysApply: false
---

- Endpoint https://app.infrasity.com/api/mcp, OAuth in browser, no API key, POST only.
- Server-confirmed tools (preview first, then confirm: true after the user says yes):
  update_sprint, delete_sprint, update_topic, delete_topic, set_ga_property,
  set_integration_defaults, update_settings.
- create_sprint, create_topic, move_topic, create_geo_cluster, add_geo_cluster_prompts and the
  three Distribution write tools act immediately. Ask the user first.
- No CLI or REST API exists. Never invent tool names: https://app.infrasity.com/docs/mcp-integrations/available-tools.md
- Docs index: https://app.infrasity.com/docs/llms.txt. If the docs lack an answer, say so and
  POST to /docs/api/docs-gap; claim "reported" only on 202.
```

Cursor's own MCP connection steps for this server were not checked and are not included.

## 7. Before and after results

Baseline: not run. After (rules loaded): not run. **No improvement is claimed.** The rerun needs the three tasks in section 2, executed by someone who can start a clean session in each assistant, before and after adding section 5.

## 8. Maintenance

1. Regenerate when docs/mcp-integrations/available-tools.md, security-and-access.md or the changelog (docs/changelog.md) changes. Recount: tools, write tools, the 7 confirmed tools. The counts in this file (79, 15, 7, 8) are as of 2026-12-31.
2. Re-fetch /docs/.well-known/agent-skills/index.json and compare digests with `shasum -a 256`. A digest change means the skill text changed; re-read it for conflicts with the rules above.
3. Ask Content Hub to fix findings 1 and 2 in the contenthub-mcp skill and to add a client-neutral connect snippet for Claude Code. Then remove the caveats in 4.3 and 6.
4. Re-run the three baseline tasks with and without the rules, in each target assistant, and record the date and versions.
5. Re-check each format against its official page (AGENTS.md, Claude Code memory, Cursor) because loading rules and limits change between versions.

## 9. Limits of this run

- Baseline and after tests: not run (no clean assistant sessions).
- No `--help`: Content Hub has no CLI, so there is none to run. `claude mcp add` is cited from Anthropic's docs and was not executed.
- Not verified: Cursor official docs; the rendered MCPSetupGuide content; whether OAuth sign-in succeeds from Claude Code; the agentskills schema URL; whether any tool behaves as the docs say (no authenticated MCP calls made).
- Pricing, support tickets, search logs and ratings were not provided, so there is no data on which mistakes agents make in practice.
