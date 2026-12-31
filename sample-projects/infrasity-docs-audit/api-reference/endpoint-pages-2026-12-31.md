# Endpoint pages: Infrasity Content Hub MCP tools

Run on: the public docs at https://app.infrasity.com/docs on 2026-12-31. Source for every tool: docs/mcp-integrations/available-tools.md, with supporting facts from the Overview, Security and Access, FAQ and Troubleshooting and Connecting Claude Desktop MCP pages, the changelog and the FAQ. I did not call the server (it needs OAuth) and did not open the live site, so nothing here was observed against the running product.

## Read this first

- The product has no REST spec. The brief says the docs describe no CLI, no public REST API and no SDK. Each of the 79 MCP tools is treated as an endpoint. There is one section per tool, grouped by the job a developer is doing.
- The docs list each tool with one line of description. They give no input schemas, no response schemas and no per-tool error lists. So every parameter name below that the docs do not spell out is marked "not stated", every response field list is derived from the description sentence and is marked unconfirmed, and every example is marked not verified.
- Examples are constructed from the docs, not captured. Placeholders are in angle brackets. No credentials appear anywhere. Argument key names in examples are guesses at the shape the docs imply, except these, which the docs name literally: `confirm`, `live_check`, `audit_type` (values domain, page, docs, auto), `stale_after_days`, and the `decide_distribution_recommendation` actions `approve`, `add_to_sprint`, `reject`.
- Curl: there is no curl request to give. The endpoint https://app.infrasity.com/api/mcp accepts POST only (GET and DELETE return 405 with `Allow: POST, OPTIONS`) and requires an OAuth bearer from an interactive browser sign-in, and the docs state neither the wire format nor a header list. Examples therefore show the tool arguments an MCP client would send. A client such as Claude Desktop builds the request for you.

### Shared behaviour that applies to every tool (from the docs)

| Topic | What the docs state |
|---|---|
| Transport | Remote MCP over HTTP at https://app.infrasity.com/api/mcp. POST only. |
| Authentication | OAuth with browser sign-in and consent. No API key. Access tokens are short-lived (Settings says 15 minutes) and refresh silently for up to 30 days. Revoke under Settings, Integrations, AI Connections (MCP), Your connections. |
| Scoping | Every tool is scoped server-side to the signed-in account's company. Infrasity staff accounts can see across companies. |
| Rate limit | 120 calls per minute and 2,000 calls per hour per connection. The docs say "wait a moment and try again". The HTTP status or error body is not stated. |
| Rollout switch | When MCP_ENABLED is off, the endpoint and OAuth endpoints return 404. |
| Audit trail | Every tool call is logged. |
| Data freshness | Reads are mostly served from regularly-synced tables, matching the dashboard, not live provider calls. Exceptions stated: run_geo_audit (live) and get_cluster_reddit_citations (live check by default). |
| Confirmation | Seven tools return a preview and change nothing unless `confirm: true` is passed: `delete_sprint`, `delete_topic`, `set_ga_property`, `set_integration_defaults`, `update_settings`, `update_sprint`, `update_topic`. Other write tools run immediately. |
| Errors in general | The changelog says MCP GEO write tools return structured errors. The structure is not documented. |

Legend used below: "write" = marked as changing data in the docs. "confirm-gated" = enforces `confirm: true` on the server. Parameter location for every tool is "tool argument" (the MCP arguments object).

## Contents

- Find your company: `list_companies`, `get_company`
- Plan and read sprints: `list_sprints`, `get_sprint`, `get_sprint_topics`, `get_sprint_metrics`, `get_sprint_analytics`, `get_sprint_keyword_positions`, `get_sprint_intelligence`, `get_sprint_cluster`, `get_sprint_recommendations`
- Change sprints: `create_sprint`, `update_sprint`, `delete_sprint`
- Read and change topics: `list_topics`, `get_topic`, `create_topic`, `update_topic`, `move_topic`, `delete_topic`
- Check AI visibility: `get_geo_overview`, `get_geo_dashboard`, `get_geo_engines`, `get_geo_listicles`, `get_geo_prompt_detail`, `list_citation_domains`, `list_geo_competitors`, `list_geo_recommendations`, `get_pub_ai_overviews`, `get_page_titles`
- Drill into one GEO cluster: `list_geo_clusters`, `get_cluster_prompt_breakdown`, `get_prompt_content`, `get_cluster_citation_trends`, `get_cluster_content_and_sources`, `get_cluster_reddit_citations`, `get_cluster_reddit_threads`
- Audit a URL for AEO and GEO: `get_geo_audit`, `validate_geo_audit`, `run_geo_audit`
- Set up GEO tracking: `create_geo_cluster`, `add_geo_cluster_prompts`
- Distribution (Infrasity accounts only): `get_distribution_overview`, `get_distribution_scans`, `get_distribution_recommendation`, `scan_distribution_topic`, `decide_distribution_recommendation`, `check_distribution_llm_citation`
- Scope (Infrasity accounts only): `get_scope`, `list_scope_history`, `get_scope_config`
- Report on performance and freshness: `get_dashboard_snapshot`, `get_sprint_performance`, `get_insights_sprints`, `get_marketing_mis`, `get_mis_rows`, `get_mis_paths`, `get_freshness_audit`, `get_intent_score`, `get_cluster_mapping`, `get_checklist`
- Coach: what to fix and what worked: `get_coach_report`, `get_coach_themes`, `get_coach_fixes`, `get_coach_what_worked`, `get_coach_sprint_positives`
- Google Analytics and Search Console: `list_ga_properties`, `set_ga_property`, `get_ga_referrers`, `get_ga_landing_pages`, `get_ga_ai_referrers`, `list_gsc_sites`, `get_gsc_data`, `get_gsc_sitewide`, `set_integration_defaults`
- Settings: `get_settings`, `update_settings`
- Research: `reddit_scout_search`, `get_keyword_volume`

# Find your company

## `list_companies`

**Purpose.** Use this to list the companies your account can access, optionally searching by name or domain.

Type: read-only. Docs description: "List companies you can access. Regular users see only their own company; Infrasity admins see every company. Optional name/domain search"

### When to use

- Use when you want to list the companies your account can access, optionally searching by name or domain.
- Do not use when: You already know the company and want its details: use get_company.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| search | tool argument | string | no | not stated | not stated | Optional name or domain search. Parameter name not stated. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_companies",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "list_companies",
  "arguments": {
    "search": "<search>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| companies you can access (regular users see only their own; Infrasity admins see all) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_company`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_company`

**Purpose.** Use this to fetch one company by id, exact name, or domain.

Type: read-only. Docs description: "Get one company by id, exact name, or domain. Regular users can only look up their own company"

### When to use

- Use when you want to fetch one company by id, exact name, or domain.
- Do not use when: You need to discover which companies exist: use list_companies.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| id, name or domain | tool argument | string | yes (one of) | exact name match for name | not stated | Lookup key. Regular users can only look up their own company. Parameter names not stated. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_company",
  "arguments": {
    "id__name_or_domain": "<id__name_or_domain>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| one company record (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_companies`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Plan and read sprints

## `list_sprints`

**Purpose.** Use this to list every sprint for your company, most recent first.

Type: read-only. Docs description: "List all sprints for the company, most recent first"

### When to use

- Use when you want to list every sprint for your company, most recent first.
- Do not use when: You need one sprint with its topics: use get_sprint. You need only its topics: use get_sprint_topics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_sprints",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| list of sprints, most recent first (per-sprint fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint`, `get_sprint_metrics`, `create_sprint`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint`

**Purpose.** Use this to read one sprint together with its owner and topics.

Type: read-only. Docs description: "Get one sprint with its owner and topics"

### When to use

- Use when you want to read one sprint together with its owner and topics.
- Do not use when: You need only the topic list: use get_sprint_topics. You need numbers: use get_sprint_metrics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| sprint | unconfirmed |
| owner | unconfirmed |
| topics | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_sprints`, `get_sprint_topics`, `update_sprint`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_topics`

**Purpose.** Use this to list the topics assigned to a sprint.

Type: read-only. Docs description: "List the topics assigned to a sprint"

### When to use

- Use when you want to list the topics assigned to a sprint.
- Do not use when: You need to filter topics by status, content hub or MSV: use list_topics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_topics",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topics assigned to the sprint (per-topic fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint`, `list_topics`, `move_topic`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_metrics`

**Purpose.** Use this to read aggregate pageviews, sessions and Search Console clicks and impressions across a sprint's topics.

Type: read-only. Docs description: "Aggregate pageviews, sessions, and Search Console clicks/impressions across a sprint's topics"

### When to use

- Use when you want to read aggregate pageviews, sessions and Search Console clicks and impressions across a sprint's topics.
- Do not use when: You need change over time (position or CTR deltas): use get_sprint_analytics. You need publish rates: use get_sprint_performance.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_metrics",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| pageviews | unconfirmed |
| sessions | unconfirmed |
| Search Console clicks | unconfirmed |
| Search Console impressions | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_analytics`, `get_sprint_performance`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_analytics`

**Purpose.** Use this to read Search Console clicks, impressions, CTR and position deltas for a sprint's topics.

Type: read-only. Docs description: "Search Console clicks, impressions, CTR, and position deltas for a sprint's topics"

### When to use

- Use when you want to read Search Console clicks, impressions, CTR and position deltas for a sprint's topics.
- Do not use when: You need only totals: use get_sprint_metrics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_analytics",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| clicks | unconfirmed |
| impressions | unconfirmed |
| CTR | unconfirmed |
| position deltas | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_metrics`, `get_sprint_keyword_positions`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_keyword_positions`

**Purpose.** Use this to read cached keyword rankings for a sprint's topics.

Type: read-only. Docs description: "Cached keyword rankings for a sprint's topics"

### When to use

- Use when you want to read cached keyword rankings for a sprint's topics.
- Do not use when: You need click and CTR deltas: use get_sprint_analytics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_keyword_positions",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| cached keyword rankings for the sprint's topics | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_analytics`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_intelligence`

**Purpose.** Use this to read the cached AI-generated sprint intelligence (recommendations and themes).

Type: read-only. Docs description: "Cached AI-generated sprint intelligence (recommendations, themes)"

### When to use

- Use when you want to read the cached AI-generated sprint intelligence (recommendations and themes).
- Do not use when: You need only the recommendations snapshot: use get_sprint_recommendations. You need the topic cluster: use get_sprint_cluster.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_intelligence",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| recommendations | unconfirmed |
| themes | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_recommendations`, `get_sprint_cluster`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_cluster`

**Purpose.** Use this to read the most recent cached topic cluster for a sprint.

Type: read-only. Docs description: "Most recent cached topic cluster for a sprint"

### When to use

- Use when you want to read the most recent cached topic cluster for a sprint.
- Do not use when: You want manually defined content clusters across the company: use get_cluster_mapping. You want GEO clusters: use list_geo_clusters.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_cluster",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| most recent cached topic cluster for the sprint (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_intelligence`, `get_cluster_mapping`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_recommendations`

**Purpose.** Use this to read the most recent cached recommendations snapshot for a sprint.

Type: read-only. Docs description: "Most recent cached recommendations snapshot for a sprint"

### When to use

- Use when you want to read the most recent cached recommendations snapshot for a sprint.
- Do not use when: You want the wider intelligence output including themes: use get_sprint_intelligence.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_recommendations",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| most recent cached recommendations snapshot | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_intelligence`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Change sprints

## `create_sprint`

**Purpose.** Use this to create a sprint.

Type: write. Docs description: "Create a sprint (name, start date, end date, optional goal notes)"

### When to use

- Use when you want to create a sprint.
- Do not use when: You want to change an existing sprint: use update_sprint. This tool has no server-side confirmation, so it runs when called.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| name | tool argument | string | yes | not stated | not stated | Sprint name. |
| start date | tool argument | date | yes | not stated | not stated | First day of the sprint. Date format not stated. |
| end date | tool argument | date | yes | not stated | not stated | Last day of the sprint. Date format not stated. |
| goal notes | tool argument | string | no | not stated | not stated | Optional goal notes stored with the sprint. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "create_sprint",
  "arguments": {
    "name": "<name>",
    "start_date": "<start_date>",
    "end_date": "<end_date>"
  }
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "create_sprint",
  "arguments": {
    "name": "<name>",
    "start_date": "<start_date>",
    "end_date": "<end_date>",
    "goal_notes": "<goal_notes>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| the created sprint (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_sprints`, `create_topic`, `update_sprint`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

## `update_sprint`

**Purpose.** Use this to update an existing sprint.

Type: write, confirm-gated. Docs description: "Update a sprint"

### When to use

- Use when you want to update an existing sprint.
- Do not use when: You want to remove a sprint: use delete_sprint. You want to move one topic: use move_topic.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |
| fields to change | tool argument | object | yes | not stated | not stated | Which fields can be updated is not stated. |
| confirm | tool argument | boolean | yes to apply | must be true to apply | absent (preview only) | Without true the server returns a preview and changes nothing. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "update_sprint",
  "arguments": {
    "sprint": "<sprint>",
    "fields_to_change": "<fields_to_change>",
    "confirm": true
  }
}
```

Preview call (no `confirm`, nothing changes, per Security and Access):

```json
{
  "tool": "update_sprint",
  "arguments": {
    "sprint": "<sprint>",
    "fields_to_change": "<fields_to_change>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| preview of the change when confirm is absent | unconfirmed |
| result of the update when confirm is true (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| preview returned, no change | `confirm: true` missing | Repeat the call with `confirm: true` once you agree with the preview | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint`, `delete_sprint`.
- Side effects and limits: changes data only when confirm is true; logged in the audit trail. Idempotency and events are not stated in the docs.

## `delete_sprint`

**Purpose.** Use this to delete a sprint and unlink its topics.

Type: write, confirm-gated. Docs description: "Delete a sprint and unlink its topics"

### When to use

- Use when you want to delete a sprint and unlink its topics.
- Do not use when: You want to keep the sprint but reassign topics: use move_topic. The docs say topics are unlinked, not deleted.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint (identifier) | tool argument | string | yes | not stated | not stated | Selects which sprint the call reads. The docs do not say whether this is an id or a name and do not give the parameter name. |
| confirm | tool argument | boolean | yes to apply | must be true to apply | absent (preview only) | Without true the server returns a preview and changes nothing. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "delete_sprint",
  "arguments": {
    "sprint": "<sprint>",
    "confirm": true
  }
}
```

Preview call (no `confirm`, nothing changes, per Security and Access):

```json
{
  "tool": "delete_sprint",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| preview when confirm is absent | unconfirmed |
| result of the deletion when confirm is true (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| preview returned, no change | `confirm: true` missing | Repeat the call with `confirm: true` once you agree with the preview | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_topics`, `move_topic`, `list_sprints`.
- Side effects and limits: changes data only when confirm is true; logged in the audit trail. Idempotency and events are not stated in the docs.

# Read and change topics

## `list_topics`

**Purpose.** Use this to list topics, with optional filters and pagination.

Type: read-only. Docs description: "List topics with optional filters (status, sprint, content hub, search, MSV range) and pagination"

### When to use

- Use when you want to list topics, with optional filters and pagination.
- Do not use when: You need one topic with its sprint and author: use get_topic. You only want a sprint's topics: use get_sprint_topics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| status | tool argument | string | no | not stated | not stated | Filter by topic status. |
| sprint | tool argument | string | no | not stated | not stated | Filter to one sprint. |
| content hub | tool argument | string | no | not stated | not stated | Filter by content hub. |
| search | tool argument | string | no | not stated | not stated | Text search. |
| MSV range | tool argument | numbers | no | not stated | not stated | Filter by monthly search volume range. |
| pagination | tool argument | not stated | no | not stated | not stated | Pagination parameters are mentioned but not named. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_topics",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "list_topics",
  "arguments": {
    "status": "<status>",
    "sprint": "<sprint>",
    "content_hub": "<content_hub>",
    "search": "<search>",
    "msv_range": "<msv_range>",
    "pagination": "<pagination>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| page of topics (per-topic fields not stated) | unconfirmed |
| pagination information (shape not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_topic`, `create_topic`, `get_sprint_topics`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_topic`

**Purpose.** Use this to read one topic with its sprint and author.

Type: read-only. Docs description: "Get one topic with its sprint and author"

### When to use

- Use when you want to read one topic with its sprint and author.
- Do not use when: You want many topics: use list_topics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| topic (identifier) | tool argument | string | yes | not stated | not stated | Selects the topic. Parameter name and id type not stated. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_topic",
  "arguments": {
    "topic": "<topic>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topic | unconfirmed |
| sprint | unconfirmed |
| author | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_topics`, `update_topic`, `move_topic`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `create_topic`

**Purpose.** Use this to create a topic; the author is resolved from your account.

Type: write. Docs description: "Create a topic. The author is resolved from your account"

### When to use

- Use when you want to create a topic; the author is resolved from your account.
- Do not use when: You want to change an existing topic: use update_topic. No server-side confirmation, so it runs when called.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| topic fields | tool argument | object | yes | not stated | not stated | Required and optional fields are not listed in the docs. The author is not passed; it is taken from your signed-in account. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "create_topic",
  "arguments": {
    "topic_fields": "<topic_fields>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| the created topic (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `create_sprint`, `move_topic`, `list_topics`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

## `update_topic`

**Purpose.** Use this to update an existing topic.

Type: write, confirm-gated. Docs description: "Update a topic"

### When to use

- Use when you want to update an existing topic.
- Do not use when: You only want to change its sprint: use move_topic (no confirmation step).

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| topic (identifier) | tool argument | string | yes | not stated | not stated | Selects the topic. |
| fields to change | tool argument | object | yes | not stated | not stated | Updatable fields not stated. |
| confirm | tool argument | boolean | yes to apply | must be true to apply | absent (preview only) | Without true the server returns a preview and changes nothing. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "update_topic",
  "arguments": {
    "topic": "<topic>",
    "fields_to_change": "<fields_to_change>",
    "confirm": true
  }
}
```

Preview call (no `confirm`, nothing changes, per Security and Access):

```json
{
  "tool": "update_topic",
  "arguments": {
    "topic": "<topic>",
    "fields_to_change": "<fields_to_change>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| preview when confirm is absent | unconfirmed |
| result of the update when confirm is true | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| preview returned, no change | `confirm: true` missing | Repeat the call with `confirm: true` once you agree with the preview | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_topic`, `move_topic`, `delete_topic`.
- Side effects and limits: changes data only when confirm is true; logged in the audit trail. Idempotency and events are not stated in the docs.

## `move_topic`

**Purpose.** Use this to move a topic to a different sprint, or unassign it by passing no target sprint.

Type: write. Docs description: "Move a topic to a different sprint, or unassign it by passing no target sprint"

### When to use

- Use when you want to move a topic to a different sprint, or unassign it by passing no target sprint.
- Do not use when: You want to edit other topic fields: use update_topic.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| topic (identifier) | tool argument | string | yes | not stated | not stated | Selects the topic. |
| target sprint | tool argument | string | no | omit to unassign | none (topic is unassigned) | Destination sprint. Passing none unassigns the topic. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "move_topic",
  "arguments": {
    "topic": "<topic>"
  }
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "move_topic",
  "arguments": {
    "topic": "<topic>",
    "target_sprint": "<target_sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| the moved topic (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_topics`, `update_topic`, `list_sprints`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

## `delete_topic`

**Purpose.** Use this to delete a topic.

Type: write, confirm-gated. Docs description: "Delete a topic"

### When to use

- Use when you want to delete a topic.
- Do not use when: You want to detach the topic from a sprint but keep it: use move_topic with no target sprint.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| topic (identifier) | tool argument | string | yes | not stated | not stated | Selects the topic. |
| confirm | tool argument | boolean | yes to apply | must be true to apply | absent (preview only) | Without true the server returns a preview and changes nothing. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "delete_topic",
  "arguments": {
    "topic": "<topic>",
    "confirm": true
  }
}
```

Preview call (no `confirm`, nothing changes, per Security and Access):

```json
{
  "tool": "delete_topic",
  "arguments": {
    "topic": "<topic>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| preview when confirm is absent | unconfirmed |
| result of the deletion when confirm is true | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| preview returned, no change | `confirm: true` missing | Repeat the call with `confirm: true` once you agree with the preview | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_topic`, `move_topic`.
- Side effects and limits: changes data only when confirm is true; logged in the audit trail. Idempotency and events are not stated in the docs.

# Check AI visibility

## `get_geo_overview`

**Purpose.** Use this to read the GEO "AI visibility overview" across all clusters.

Type: read-only. Docs description: "The GEO "AI visibility overview" page across all clusters: headline, KPIs with change vs the previous period, citation trend, top cited domains, moved prompts, actions and the per-prompt table. Can be filtered to one cluster and specific engines"

### When to use

- Use when you want to read the GEO "AI visibility overview" across all clusters.
- Do not use when: You want classic per-cluster citation and share-of-voice metrics: use get_geo_dashboard. You want one prompt in depth: use get_geo_prompt_detail.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster | tool argument | string | no | not stated | all clusters | Narrows the overview to one cluster. |
| engines | tool argument | list | no | not stated | all engines | Narrows the overview to specific AI engines. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_geo_overview",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_geo_overview",
  "arguments": {
    "cluster": "<cluster>",
    "engines": "<engines>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| headline | unconfirmed |
| KPIs with change vs previous period | unconfirmed |
| citation trend | unconfirmed |
| top cited domains | unconfirmed |
| moved prompts | unconfirmed |
| actions | unconfirmed |
| per-prompt table | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_geo_dashboard`, `get_geo_prompt_detail`, `list_geo_recommendations`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_geo_dashboard`

**Purpose.** Use this to read classic per-cluster GEO metrics.

Type: read-only. Docs description: "Classic per-cluster GEO metrics: citation rates, share of voice, rank data, and a daily trend"

### When to use

- Use when you want to read classic per-cluster GEO metrics.
- Do not use when: You want the newer overview page: use get_geo_overview.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster | tool argument | string | not stated | not stated | not stated | Cluster scope. The docs do not say whether the tool is company-wide or per cluster by default. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_geo_dashboard",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_geo_dashboard",
  "arguments": {
    "cluster": "<cluster>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| citation rates | unconfirmed |
| share of voice | unconfirmed |
| rank data | unconfirmed |
| daily trend | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_geo_overview`, `get_cluster_prompt_breakdown`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_geo_engines`

**Purpose.** Use this to read the Engines page data.

Type: read-only. Docs description: "The Engines page: per-engine coverage, cluster × engine table, pages each engine cites (90-day window), and the prompt × engine grid"

### When to use

- Use when you want to read the Engines page data.
- Do not use when: You want trend per engine for one cluster: use get_cluster_citation_trends.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_geo_engines",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| per-engine coverage | unconfirmed |
| cluster x engine table | unconfirmed |
| pages each engine cites (90-day window) | unconfirmed |
| prompt x engine grid | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_citation_trends`, `get_geo_overview`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_geo_listicles`

**Purpose.** Use this to read the Listicles page data.

Type: read-only. Docs description: "The Listicles page: "best of" roundups that AI engines cite, whether you are on each list, and who else is"

### When to use

- Use when you want to read the Listicles page data.
- Do not use when: You want Reddit threads: use get_cluster_reddit_threads.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_geo_listicles",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| "best of" roundups that AI engines cite | unconfirmed |
| whether you are on each list | unconfirmed |
| who else is on each list | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_geo_competitors`, `get_geo_overview`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_geo_prompt_detail`

**Purpose.** Use this to read the full detail page for one tracked prompt.

Type: read-only. Docs description: "The full detail page for one tracked prompt (exact prompt text required): stat cards, why you are losing, a suggested fix, who gets cited, position history, related prompts, and per-engine results"

### When to use

- Use when you want to read the full detail page for one tracked prompt.
- Do not use when: You want all prompts for a cluster: use get_cluster_prompt_breakdown.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| prompt | tool argument | string | yes | exact prompt text required | not stated | Exact text of the tracked prompt. Parameter name not stated. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_geo_prompt_detail",
  "arguments": {
    "prompt": "<prompt>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| stat cards | unconfirmed |
| why you are losing | unconfirmed |
| suggested fix | unconfirmed |
| who gets cited | unconfirmed |
| position history | unconfirmed |
| related prompts | unconfirmed |
| per-engine results | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_prompt_breakdown`, `get_geo_overview`, `get_prompt_content`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `list_citation_domains`

**Purpose.** Use this to list external domains cited in recent GEO evaluations.

Type: read-only. Docs description: "List external domains cited in recent GEO evaluations"

### When to use

- Use when you want to list external domains cited in recent GEO evaluations.
- Do not use when: You want competitors by share of voice: use list_geo_competitors.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_citation_domains",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| external domains cited (per-domain fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_geo_competitors`, `get_cluster_content_and_sources`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `list_geo_competitors`

**Purpose.** Use this to list competitors that actually appear in share-of-voice data.

Type: read-only. Docs description: "List the competitors that actually appear in share-of-voice data, with share % and mention count"

### When to use

- Use when you want to list competitors that actually appear in share-of-voice data.
- Do not use when: You want the competitor domains configured on a cluster: use list_geo_clusters.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_geo_competitors",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| competitor | unconfirmed |
| share % | unconfirmed |
| mention count | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_geo_clusters`, `get_geo_dashboard`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `list_geo_recommendations`

**Purpose.** Use this to list prioritized GEO content-gap recommendations.

Type: read-only. Docs description: "List prioritized GEO content-gap recommendations"

### When to use

- Use when you want to list prioritized GEO content-gap recommendations.
- Do not use when: You want sprint-level recommendations: use get_sprint_recommendations.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_geo_recommendations",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| prioritized content-gap recommendations (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `create_topic`, `get_geo_overview`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_pub_ai_overviews`

**Purpose.** Use this to read cached AI Overview appearances for your tracked publication URLs.

Type: read-only. Docs description: "Cached AI Overview appearances for your tracked publication URLs"

### When to use

- Use when you want to read cached AI Overview appearances for your tracked publication URLs.
- Do not use when: You want the list of tracked URLs only: use get_page_titles.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_pub_ai_overviews",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| cached AI Overview appearances per tracked publication URL | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_page_titles`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_page_titles`

**Purpose.** Use this to list tracked publication URLs.

Type: read-only. Docs description: "List tracked publication URLs (URL, cluster, platform). Live title fetching isn't exposed"

### When to use

- Use when you want to list tracked publication URLs.
- Do not use when: You want AI Overview appearances for those URLs: use get_pub_ai_overviews. Live title fetching is not exposed.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_page_titles",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| URL | unconfirmed |
| cluster | unconfirmed |
| platform | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_pub_ai_overviews`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Drill into one GEO cluster

## `list_geo_clusters`

**Purpose.** Use this to list GEO clusters.

Type: read-only. Docs description: "List GEO clusters: slugs, names, target domains, and competitor domains"

### When to use

- Use when you want to list GEO clusters.
- Do not use when: You want manually defined content clusters: use get_cluster_mapping.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_geo_clusters",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| cluster slugs | unconfirmed |
| names | unconfirmed |
| target domains | unconfirmed |
| competitor domains | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_prompt_breakdown`, `create_geo_cluster`, `add_geo_cluster_prompts`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_cluster_prompt_breakdown`

**Purpose.** Use this to read the per-prompt breakdown for a cluster.

Type: read-only. Docs description: "Per-prompt breakdown for a cluster: citation rate, share of voice per domain, current and previous rank, rank change"

### When to use

- Use when you want to read the per-prompt breakdown for a cluster.
- Do not use when: You want one prompt's full page: use get_geo_prompt_detail.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster (identifier) | tool argument | string | yes | not stated | not stated | Selects the GEO cluster. The docs show clusters have slugs and names (see list_geo_clusters) but do not name this parameter. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_cluster_prompt_breakdown",
  "arguments": {
    "cluster": "<cluster>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| citation rate | unconfirmed |
| share of voice per domain | unconfirmed |
| current rank | unconfirmed |
| previous rank | unconfirmed |
| rank change | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_geo_prompt_detail`, `get_cluster_citation_trends`, `list_geo_clusters`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_prompt_content`

**Purpose.** Use this to read prompt to content-URL mappings for a GEO cluster.

Type: read-only. Docs description: "Prompt → content-URL mappings for a GEO cluster"

### When to use

- Use when you want to read prompt to content-URL mappings for a GEO cluster.
- Do not use when: You want the prompt metrics themselves: use get_cluster_prompt_breakdown.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster (identifier) | tool argument | string | yes | not stated | not stated | Selects the GEO cluster. The docs show clusters have slugs and names (see list_geo_clusters) but do not name this parameter. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_prompt_content",
  "arguments": {
    "cluster": "<cluster>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| prompt to content URL mappings | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_prompt_breakdown`, `list_geo_clusters`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_cluster_citation_trends`

**Purpose.** Use this to read the full citation-rate trend for a cluster, split per engine.

Type: read-only. Docs description: "Full citation-rate trend for a cluster, split per engine, with domain presence classification and rank distribution"

### When to use

- Use when you want to read the full citation-rate trend for a cluster, split per engine.
- Do not use when: You want only per-prompt numbers: use get_cluster_prompt_breakdown.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster (identifier) | tool argument | string | yes | not stated | not stated | Selects the GEO cluster. The docs show clusters have slugs and names (see list_geo_clusters) but do not name this parameter. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_cluster_citation_trends",
  "arguments": {
    "cluster": "<cluster>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| citation-rate trend per engine | unconfirmed |
| domain presence classification | unconfirmed |
| rank distribution | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_prompt_breakdown`, `get_geo_engines`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_cluster_content_and_sources`

**Purpose.** Use this to read the content-type and source-platform breakdown for a cluster.

Type: read-only. Docs description: "Content-type and source-platform breakdown for a cluster, including owned vs third-party citations"

### When to use

- Use when you want to read the content-type and source-platform breakdown for a cluster.
- Do not use when: You want Reddit specifically: use get_cluster_reddit_citations.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster (identifier) | tool argument | string | yes | not stated | not stated | Selects the GEO cluster. The docs show clusters have slugs and names (see list_geo_clusters) but do not name this parameter. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_cluster_content_and_sources",
  "arguments": {
    "cluster": "<cluster>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| content-type breakdown | unconfirmed |
| source-platform breakdown | unconfirmed |
| owned vs third-party citations | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_citation_domains`, `get_cluster_reddit_citations`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_cluster_reddit_citations`

**Purpose.** Use this to read the Reddit threads cited for a cluster (the Publication Tracker's Reddit tab).

Type: read-only. Docs description: "Reddit threads cited for a cluster (the Publication Tracker's Reddit tab), with per-engine breakdown and brand-mention flags. By default it live-checks the top threads against Reddit; pass `live_check: false` for a cache-only read"

### When to use

- Use when you want to read the Reddit threads cited for a cluster (the Publication Tracker's Reddit tab).
- Do not use when: You want threads that discuss each prompt, not threads that AI engines cite: use get_cluster_reddit_threads.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster (identifier) | tool argument | string | yes | not stated | not stated | Selects the GEO cluster. The docs show clusters have slugs and names (see list_geo_clusters) but do not name this parameter. |
| live_check | tool argument | boolean | no | false gives a cache-only read | true (live-checks top threads against Reddit) | Set false to skip live Reddit calls. The default live check is slower and calls Reddit. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_cluster_reddit_citations",
  "arguments": {
    "cluster": "<cluster>",
    "live_check": false
  }
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_cluster_reddit_citations",
  "arguments": {
    "cluster": "<cluster>",
    "live_check": true
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| cited Reddit threads | unconfirmed |
| per-engine breakdown | unconfirmed |
| brand-mention flags | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_reddit_threads`, `reddit_scout_search`.
- Side effects and limits: by default makes live calls to Reddit; slower; logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_cluster_reddit_threads`

**Purpose.** Use this to read Reddit threads discussing each prompt in a cluster (the Reddit Threads page).

Type: read-only. Docs description: "Reddit threads discussing each prompt in a cluster (the Reddit Threads page), read from a 24-hour cache with no live Reddit calls"

### When to use

- Use when you want to read Reddit threads discussing each prompt in a cluster (the Reddit Threads page).
- Do not use when: You want threads engines cite, with brand-mention flags: use get_cluster_reddit_citations.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster (identifier) | tool argument | string | yes | not stated | not stated | Selects the GEO cluster. The docs show clusters have slugs and names (see list_geo_clusters) but do not name this parameter. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_cluster_reddit_threads",
  "arguments": {
    "cluster": "<cluster>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| Reddit threads per prompt (served from a 24-hour cache, no live Reddit calls) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_reddit_citations`, `reddit_scout_search`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Audit a URL for AEO and GEO

## `get_geo_audit`

**Purpose.** Use this to read the most recent cached AEO/GEO audit result for a URL.

Type: read-only. Docs description: "The most recent cached AEO/GEO audit result for a URL"

### When to use

- Use when you want to read the most recent cached AEO/GEO audit result for a URL.
- Do not use when: You need a fresh result: use run_geo_audit. You need just the score: use validate_geo_audit.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| url | tool argument | string | yes | not stated | not stated | The page or domain whose audit is read or run. Parameter name not stated in the docs. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_geo_audit",
  "arguments": {
    "url": "<url>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| most recent cached audit result (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `run_geo_audit`, `validate_geo_audit`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `validate_geo_audit`

**Purpose.** Use this to read the cached audit result for a URL reduced to its summary fields; it does not re-run the audit.

Type: read-only. Docs description: "The cached audit result for a URL, reduced to its summary fields: score, passed, total, and checks. It does not re-run the audit"

### When to use

- Use when you want to read the cached audit result for a URL reduced to its summary fields; it does not re-run the audit.
- Do not use when: You need the full audit: use get_geo_audit. You need a fresh run: use run_geo_audit.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| url | tool argument | string | yes | not stated | not stated | The page or domain whose audit is read or run. Parameter name not stated in the docs. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "validate_geo_audit",
  "arguments": {
    "url": "<url>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| score | unconfirmed |
| passed | unconfirmed |
| total | unconfirmed |
| checks | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_geo_audit`, `run_geo_audit`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `run_geo_audit`

**Purpose.** Use this to run a live audit against a URL now.

Type: read-only. Docs description: "Run a live audit against a URL now (not a cached lookup). `audit_type` is `domain`, `page`, `docs`, or `auto`; domain audits can also compare a second URL. Domain and docs audits can take 20 to 60 seconds"

### When to use

- Use when you want to run a live audit against a URL now.
- Do not use when: You only need an existing result: use get_geo_audit or validate_geo_audit, which are cached and fast. Domain and docs audits can take 20 to 60 seconds.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| url | tool argument | string | yes | not stated | not stated | The page or domain whose audit is read or run. Parameter name not stated in the docs. |
| audit_type | tool argument | string | not stated | one of domain, page, docs, auto | not stated | Chooses the kind of audit. Domain audits can also compare a second URL. |
| second URL | tool argument | string | no | domain audits only | not stated | Optional URL to compare against. Parameter name not stated. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "run_geo_audit",
  "arguments": {
    "url": "<url>",
    "audit_type": "page"
  }
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "run_geo_audit",
  "arguments": {
    "url": "<url>",
    "audit_type": "<audit_type>",
    "second_url": "<second_url>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| live audit result (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |
| slow call (no error) | Domain and docs audits can take 20 to 60 seconds | Wait; do not repeat the call | stated in docs |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_geo_audit`, `validate_geo_audit`.
- Side effects and limits: live work, not cached; logged in the audit trail. Idempotency and events are not stated in the docs.

# Set up GEO tracking

## `create_geo_cluster`

**Purpose.** Use this to create a GEO cluster with zero prompts.

Type: write. Docs description: "Create a GEO cluster with zero prompts. Targets default to the company's own domain"

### When to use

- Use when you want to create a GEO cluster with zero prompts.
- Do not use when: You want to add prompts to an existing cluster: use add_geo_cluster_prompts. No server-side confirmation.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster fields | tool argument | object | yes | not stated | targets default to the company's own domain | Required fields are not listed. Changelog says clusters follow prompt hygiene, length, a per-call maximum, reserved ids and a trial notice, with numbers not given. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "create_geo_cluster",
  "arguments": {
    "cluster_fields": "<cluster_fields>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| the created cluster (fields not stated); GEO write tools return structured errors per the changelog | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |
| structured error | Prompt or cluster rules violated (hygiene, length, per-call maximum, reserved ids, paused cluster) per changelog | Read the error and adjust; the limits are not documented | structure and values not verified |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_geo_clusters`, `add_geo_cluster_prompts`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

## `add_geo_cluster_prompts`

**Purpose.** Use this to append prompts to an existing cluster; duplicates are skipped.

Type: write. Docs description: "Append prompts to an existing cluster. Duplicates are skipped"

### When to use

- Use when you want to append prompts to an existing cluster; duplicates are skipped.
- Do not use when: The cluster does not exist yet: use create_geo_cluster first. No server-side confirmation.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| cluster (identifier) | tool argument | string | yes | not stated | not stated | Selects the GEO cluster. The docs show clusters have slugs and names (see list_geo_clusters) but do not name this parameter. |
| prompts | tool argument | list of strings | yes | per-call maximum exists, value not stated | not stated | Prompts to append. Duplicates are skipped rather than erroring. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "add_geo_cluster_prompts",
  "arguments": {
    "cluster": "<cluster>",
    "prompts": "<prompts>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| result of the append (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |
| structured error | Prompt or cluster rules violated (hygiene, length, per-call maximum, reserved ids, paused cluster) per changelog | Read the error and adjust; the limits are not documented | structure and values not verified |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `create_geo_cluster`, `get_cluster_prompt_breakdown`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

# Distribution (Infrasity accounts only)

## `get_distribution_overview`

**Purpose.** Use this to read the company-wide Distribution overview.

Type: read-only. Docs description: "Company-wide Distribution overview: every topic scan and platform recommendation rolled up across sprints"

Availability: Available only if Distribution is enabled for your account (today Infrasity accounts only); otherwise a "not enabled" error is returned.

### When to use

- Use when you want to read the company-wide Distribution overview.
- Do not use when: You want scans for one sprint: use get_distribution_scans.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_distribution_overview",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| every topic scan and platform recommendation rolled up across sprints | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not enabled" | Distribution not enabled for the account | Use an Infrasity account or skip this tool | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_distribution_scans`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_distribution_scans`

**Purpose.** Use this to list topic scans for a company or sprint.

Type: read-only. Docs description: "List topic scans for a company or sprint with verdict, score, matched prompts, and nested platform recommendations"

Availability: Available only if Distribution is enabled for your account (today Infrasity accounts only); otherwise a "not enabled" error is returned.

### When to use

- Use when you want to list topic scans for a company or sprint.
- Do not use when: You want one recommendation in full: use get_distribution_recommendation.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint | tool argument | string | no | not stated | company-wide | Scope to one sprint. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_distribution_scans",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_distribution_scans",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| verdict | unconfirmed |
| score | unconfirmed |
| matched prompts | unconfirmed |
| nested platform recommendations | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not enabled" | Distribution not enabled for the account | Use an Infrasity account or skip this tool | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_distribution_recommendation`, `scan_distribution_topic`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_distribution_recommendation`

**Purpose.** Use this to fetch one distribution recommendation by id.

Type: read-only. Docs description: "Fetch one recommendation by ID, including platform status, citations, score, format, and the generated draft if approved"

Availability: Available only if Distribution is enabled for your account (today Infrasity accounts only); otherwise a "not enabled" error is returned.

### When to use

- Use when you want to fetch one distribution recommendation by id.
- Do not use when: You want to list scans: use get_distribution_scans.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| recommendation id | tool argument | string | yes | not stated | not stated | Id of the recommendation. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_distribution_recommendation",
  "arguments": {
    "recommendation_id": "<recommendation_id>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| platform status | unconfirmed |
| citations | unconfirmed |
| score | unconfirmed |
| format | unconfirmed |
| generated draft (if approved) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not enabled" | Distribution not enabled for the account | Use an Infrasity account or skip this tool | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_distribution_scans`, `decide_distribution_recommendation`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `scan_distribution_topic`

**Purpose.** Use this to run a distribution scan for a sprint's topics or a single custom keyword.

Type: write. Docs description: "Run a distribution scan for a sprint's topics or a single custom keyword"

Availability: Available only if Distribution is enabled for your account (today Infrasity accounts only); otherwise a "not enabled" error is returned.

### When to use

- Use when you want to run a distribution scan for a sprint's topics or a single custom keyword.
- Do not use when: You only want results of earlier scans: use get_distribution_scans. No server-side confirmation.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint or keyword | tool argument | string | yes (one of) | not stated | not stated | Either a sprint (scans its topics) or a single custom keyword. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "scan_distribution_topic",
  "arguments": {
    "sprint_or_keyword": "<sprint_or_keyword>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| scan result (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not enabled" | Distribution not enabled for the account | Use an Infrasity account or skip this tool | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_distribution_scans`, `decide_distribution_recommendation`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

## `decide_distribution_recommendation`

**Purpose.** Use this to act on a distribution recommendation.

Type: write. Docs description: "Act on a recommendation: `approve` (generates a content draft), `add_to_sprint` (adds the keyword as a planned topic), or `reject`"

Availability: Available only if Distribution is enabled for your account (today Infrasity accounts only); otherwise a "not enabled" error is returned.

### When to use

- Use when you want to act on a distribution recommendation.
- Do not use when: You only want to read: use get_distribution_recommendation. No server-side confirmation.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| recommendation id | tool argument | string | yes | not stated | not stated | Recommendation to act on. |
| action | tool argument | string | yes | one of approve, add_to_sprint, reject | not stated | approve generates a content draft; add_to_sprint adds the keyword as a planned topic; reject discards it. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "decide_distribution_recommendation",
  "arguments": {
    "recommendation_id": "<recommendation_id>",
    "action": "approve"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| result of the action; approve generates a draft (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not enabled" | Distribution not enabled for the account | Use an Infrasity account or skip this tool | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_distribution_recommendation`, `get_sprint_topics`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

## `check_distribution_llm_citation`

**Purpose.** Use this to run an asynchronous check of whether search models cite the platform for the prompt.

Type: write. Docs description: "Run an asynchronous check of whether search models cite the platform for the prompt"

Availability: Available only if Distribution is enabled for your account (today Infrasity accounts only); otherwise a "not enabled" error is returned.

### When to use

- Use when you want to run an asynchronous check of whether search models cite the platform for the prompt.
- Do not use when: You want an existing citation result: use get_distribution_recommendation. No server-side confirmation.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| recommendation or prompt | tool argument | string | not stated | not stated | not stated | What the check targets is described only as "the platform for the prompt". Parameters not stated. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "check_distribution_llm_citation",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "check_distribution_llm_citation",
  "arguments": {
    "recommendation_or_prompt": "<recommendation_or_prompt>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| acknowledgement of an asynchronous check (shape not stated; how to read the result is not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not enabled" | Distribution not enabled for the account | Use an Infrasity account or skip this tool | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_distribution_recommendation`.
- Side effects and limits: runs as soon as called, no server confirmation; review what the assistant proposes before approving the call in the MCP client; logged in the audit trail. Idempotency and events are not stated in the docs.

# Scope (Infrasity accounts only)

## `get_scope`

**Purpose.** Use this to read scope tracking data for one sprint.

Type: read-only. Docs description: "Scope tracking data for one sprint (defaults to the current sprint): delivered vs. quota per deliverable type, pace, in-pipeline and overdue counts"

Availability: Available only to Infrasity accounts; for others it returns "not found" as if the tool did not exist.

### When to use

- Use when you want to read scope tracking data for one sprint.
- Do not use when: You want several sprints: use list_scope_history.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| sprint | tool argument | string | no | not stated | current sprint | Which sprint to read. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_scope",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_scope",
  "arguments": {
    "sprint": "<sprint>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| delivered vs quota per deliverable type | unconfirmed |
| pace | unconfirmed |
| in-pipeline counts | unconfirmed |
| overdue counts | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not found" | Account is not an Infrasity account | None for customers; the tool is not offered to them | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_scope_history`, `get_scope_config`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `list_scope_history`

**Purpose.** Use this to list delivered, quota and pace per sprint across recent sprints.

Type: read-only. Docs description: "Delivered, quota, and pace % per sprint across recent sprints"

Availability: Available only to Infrasity accounts; for others it returns "not found" as if the tool did not exist.

### When to use

- Use when you want to list delivered, quota and pace per sprint across recent sprints.
- Do not use when: You want one sprint in detail: use get_scope.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_scope_history",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| delivered | unconfirmed |
| quota | unconfirmed |
| pace % per sprint | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not found" | Account is not an Infrasity account | None for customers; the tool is not offered to them | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_scope`, `get_scope_config`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_scope_config`

**Purpose.** Use this to read per-deliverable monthly targets and rollover settings.

Type: read-only. Docs description: "Per-deliverable monthly targets and rollover settings"

Availability: Available only to Infrasity accounts; for others it returns "not found" as if the tool did not exist. get_scope_config is further restricted to Infrasity agency access.

### When to use

- Use when you want to read per-deliverable monthly targets and rollover settings.
- Do not use when: You want delivery against targets: use get_scope.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_scope_config",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| monthly targets per deliverable | unconfirmed |
| rollover settings | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| "not found" | Account is not an Infrasity account | None for customers; the tool is not offered to them | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_scope`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Report on performance and freshness

## `get_dashboard_snapshot`

**Purpose.** Use this to read the summary KPIs for the company dashboard.

Type: read-only. Docs description: "Summary KPIs for the company dashboard: topic counts by status, latest sprint, recent publishing activity"

### When to use

- Use when you want to read the summary KPIs for the company dashboard.
- Do not use when: You want detailed GEO data: use get_geo_overview.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_dashboard_snapshot",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topic counts by status | unconfirmed |
| latest sprint | unconfirmed |
| recent publishing activity | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_performance`, `get_geo_overview`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_sprint_performance`

**Purpose.** Use this to read per-sprint performance.

Type: read-only. Docs description: "Per-sprint performance: topic counts, publish rates, aggregate Search Console metrics"

### When to use

- Use when you want to read per-sprint performance.
- Do not use when: You want one sprint's topic metrics: use get_sprint_metrics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_sprint_performance",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topic counts | unconfirmed |
| publish rates | unconfirmed |
| aggregate Search Console metrics | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_metrics`, `get_insights_sprints`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_insights_sprints`

**Purpose.** Use this to read sprint-level insights.

Type: read-only. Docs description: "Sprint-level insights: topic counts, publish counts, and roll-up performance"

### When to use

- Use when you want to read sprint-level insights.
- Do not use when: You want Search Console totals: use get_sprint_performance.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_insights_sprints",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topic counts | unconfirmed |
| publish counts | unconfirmed |
| roll-up performance | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_sprint_performance`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_marketing_mis`

**Purpose.** Use this to read the aggregate Marketing MIS summary.

Type: read-only. Docs description: "Aggregate Marketing MIS summary: total published, aggregate clicks and impressions, publish cadence"

### When to use

- Use when you want to read the aggregate Marketing MIS summary.
- Do not use when: You want per-URL rows: use get_mis_rows.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_marketing_mis",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| total published | unconfirmed |
| aggregate clicks | unconfirmed |
| aggregate impressions | unconfirmed |
| publish cadence | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_mis_rows`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_mis_rows`

**Purpose.** Use this to read Marketing MIS rows.

Type: read-only. Docs description: "Marketing MIS rows: published-URL performance with deltas"

### When to use

- Use when you want to read Marketing MIS rows.
- Do not use when: You want only totals: use get_marketing_mis.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_mis_rows",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| published URL performance with deltas | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_mis_paths`, `get_marketing_mis`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_mis_paths`

**Purpose.** Use this to read the configured Marketing MIS URL paths.

Type: read-only. Docs description: "The configured Marketing MIS URL paths"

### When to use

- Use when you want to read the configured Marketing MIS URL paths.
- Do not use when: You want rows of performance: use get_mis_rows.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_mis_paths",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| configured URL paths | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_mis_rows`, `get_marketing_mis`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_freshness_audit`

**Purpose.** Use this to read topics grouped by how stale their last-published content is.

Type: read-only. Docs description: "Topics grouped by how stale their last-published content is (`stale_after_days`, default 180)"

### When to use

- Use when you want to read topics grouped by how stale their last-published content is.
- Do not use when: You want performance changes, not age: use get_coach_fixes.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| stale_after_days | tool argument | number | no | not stated | 180 | Age in days after which content counts as stale. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_freshness_audit",
  "arguments": {
    "stale_after_days": 180
  }
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_freshness_audit",
  "arguments": {
    "stale_after_days": "<stale_after_days>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topics grouped by staleness | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_coach_fixes`, `update_topic`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_intent_score`

**Purpose.** Use this to read the current search intent score and trend.

Type: read-only. Docs description: "Current search intent score and trend"

### When to use

- Use when you want to read the current search intent score and trend.
- Do not use when: You want checklist findings: use get_checklist.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_intent_score",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| current score | unconfirmed |
| trend | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_dashboard_snapshot`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_cluster_mapping`

**Purpose.** Use this to read Cluster Mapping data (manually defined content clusters, not GEO clusters).

Type: read-only. Docs description: "Cluster Mapping data: manually defined content clusters, topic counts, unmapped topics, and topic-to-cluster membership. These are not GEO clusters (use `list_geo_clusters` for those)"

### When to use

- Use when you want to read Cluster Mapping data (manually defined content clusters, not GEO clusters).
- Do not use when: You want GEO clusters: use list_geo_clusters.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_cluster_mapping",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| content clusters | unconfirmed |
| topic counts | unconfirmed |
| unmapped topics | unconfirmed |
| topic to cluster membership | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_geo_clusters`, `get_sprint_cluster`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_checklist`

**Purpose.** Use this to read checklist data for one organization.

Type: read-only. Docs description: "Checklist data for one organization, looked up by name or domain: unindexed pages, meta-tag issues, thin-linking pages, sitemap gaps, and AEO readiness findings. Regular users can only look up their own organization"

### When to use

- Use when you want to read checklist data for one organization.
- Do not use when: You want to audit a single URL: use run_geo_audit.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| organization name or domain | tool argument | string | yes | not stated | not stated | Lookup key. Regular users can only look up their own organization. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_checklist",
  "arguments": {
    "organization_name_or_domain": "<organization_name_or_domain>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| unindexed pages | unconfirmed |
| meta-tag issues | unconfirmed |
| thin-linking pages | unconfirmed |
| sitemap gaps | unconfirmed |
| AEO readiness findings | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `run_geo_audit`, `get_geo_audit`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Coach: what to fix and what worked

## `get_coach_report`

**Purpose.** Use this to read the latest growth-coach report.

Type: read-only. Docs description: "Latest growth-coach report (aggregated performance and published-topics snapshot)"

### When to use

- Use when you want to read the latest growth-coach report.
- Do not use when: You want only what is declining: use get_coach_fixes.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_coach_report",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| aggregated performance | unconfirmed |
| published-topics snapshot | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_coach_fixes`, `get_coach_what_worked`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_coach_themes`

**Purpose.** Use this to list content hubs and topic counts.

Type: read-only. Docs description: "Content hubs for the company and how many topics fall under each"

### When to use

- Use when you want to list content hubs and topic counts.
- Do not use when: You want to filter topics by hub: use list_topics.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_coach_themes",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| content hubs | unconfirmed |
| topics per hub | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_topics`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_coach_fixes`

**Purpose.** Use this to find topics losing Search Console position or CTR against the prior window.

Type: read-only. Docs description: "Topics losing Search Console position or CTR vs the prior window"

### When to use

- Use when you want to find topics losing Search Console position or CTR against the prior window.
- Do not use when: You want winners: use get_coach_what_worked.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_coach_fixes",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topics losing position or CTR | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_coach_what_worked`, `get_freshness_audit`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_coach_what_worked`

**Purpose.** Use this to find topics with the biggest positive clicks or impressions change against the prior window.

Type: read-only. Docs description: "Topics with the biggest positive clicks/impressions change vs the prior window"

### When to use

- Use when you want to find topics with the biggest positive clicks or impressions change against the prior window.
- Do not use when: You want losers: use get_coach_fixes.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_coach_what_worked",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| topics with biggest positive change | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_coach_fixes`, `get_coach_sprint_positives`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_coach_sprint_positives`

**Purpose.** Use this to see per sprint which topics are trending up.

Type: read-only. Docs description: "Per sprint, which topics are trending up"

### When to use

- Use when you want to see per sprint which topics are trending up.
- Do not use when: You want a company-wide list: use get_coach_what_worked.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_coach_sprint_positives",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| per sprint, topics trending up | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_coach_what_worked`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Google Analytics and Search Console

## `list_ga_properties`

**Purpose.** Use this to list the GA4 property ids configured for the company.

Type: read-only. Docs description: "List the GA4 property IDs configured for the company"

### When to use

- Use when you want to list the GA4 property ids configured for the company.
- Do not use when: You want traffic data: use get_ga_landing_pages.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_ga_properties",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| configured GA4 property ids | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `set_ga_property`, `get_ga_landing_pages`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `set_ga_property`

**Purpose.** Use this to set the GA4 property id.

Type: write, confirm-gated. Docs description: "Set the GA4 property ID"

### When to use

- Use when you want to set the GA4 property id.
- Do not use when: You want to set GA4 and Search Console together: use set_integration_defaults.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| property id | tool argument | string | yes | not stated | not stated | GA4 property id. |
| confirm | tool argument | boolean | yes to apply | must be true to apply | absent (preview only) | Without true the server returns a preview and changes nothing. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "set_ga_property",
  "arguments": {
    "property_id": "<property_id>",
    "confirm": true
  }
}
```

Preview call (no `confirm`, nothing changes, per Security and Access):

```json
{
  "tool": "set_ga_property",
  "arguments": {
    "property_id": "<property_id>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| preview when confirm is absent | unconfirmed |
| result when confirm is true | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| preview returned, no change | `confirm: true` missing | Repeat the call with `confirm: true` once you agree with the preview | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_ga_properties`, `set_integration_defaults`.
- Side effects and limits: changes data only when confirm is true; logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_ga_referrers`

**Purpose.** Use this to read cached top referrer sources for your published topics.

Type: read-only. Docs description: "Cached top referrer sources for your published topics"

### When to use

- Use when you want to read cached top referrer sources for your published topics.
- Do not use when: You want only AI referrers: use get_ga_ai_referrers.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_ga_referrers",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| top referrer sources (served from synced tables, no live Google call) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_ga_ai_referrers`, `get_ga_landing_pages`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_ga_landing_pages`

**Purpose.** Use this to read cached landing-page performance.

Type: read-only. Docs description: "Cached landing-page performance (pageviews, sessions)"

### When to use

- Use when you want to read cached landing-page performance.
- Do not use when: You want sources of traffic: use get_ga_referrers.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_ga_landing_pages",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| pageviews | unconfirmed |
| sessions | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_ga_referrers`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_ga_ai_referrers`

**Purpose.** Use this to read cached AI-referrer traffic (ChatGPT, Perplexity, Claude and others).

Type: read-only. Docs description: "Cached AI-referrer traffic (ChatGPT, Perplexity, Claude, and others)"

### When to use

- Use when you want to read cached AI-referrer traffic (ChatGPT, Perplexity, Claude and others).
- Do not use when: You want all referrers: use get_ga_referrers.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_ga_ai_referrers",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| traffic per AI referrer | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_ga_referrers`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `list_gsc_sites`

**Purpose.** Use this to list the Search Console site URLs configured for the company.

Type: read-only. Docs description: "List the Search Console site URLs configured for the company"

### When to use

- Use when you want to list the Search Console site URLs configured for the company.
- Do not use when: You want metrics: use get_gsc_sitewide.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "list_gsc_sites",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| configured Search Console site URLs | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_gsc_sitewide`, `set_integration_defaults`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_gsc_data`

**Purpose.** Use this to read cached Search Console metrics for a topic or across the company.

Type: read-only. Docs description: "Cached Search Console metrics for a topic or across the company"

### When to use

- Use when you want to read cached Search Console metrics for a topic or across the company.
- Do not use when: You want sitewide metrics for the configured site: use get_gsc_sitewide.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| topic | tool argument | string | no | not stated | company-wide | Narrows to one topic. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_gsc_data",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_gsc_data",
  "arguments": {
    "topic": "<topic>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| cached Search Console metrics (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_gsc_sitewide`, `get_topic`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_gsc_sitewide`

**Purpose.** Use this to read cached sitewide Search Console metrics for the configured site.

Type: read-only. Docs description: "Cached sitewide Search Console metrics for the configured site"

### When to use

- Use when you want to read cached sitewide Search Console metrics for the configured site.
- Do not use when: You want topic-level metrics: use get_gsc_data.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_gsc_sitewide",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| sitewide Search Console metrics (fields not stated) | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_gsc_data`, `list_gsc_sites`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `set_integration_defaults`

**Purpose.** Use this to set the default GA4 property and/or Search Console site URL.

Type: write, confirm-gated. Docs description: "Set the default GA4 property and/or Search Console site URL"

### When to use

- Use when you want to set the default GA4 property and/or Search Console site URL.
- Do not use when: You only want GA4: set_ga_property.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| GA4 property | tool argument | string | no | not stated | not stated | Default GA4 property. At least one of the two is presumably needed; not stated. |
| Search Console site URL | tool argument | string | no | not stated | not stated | Default site URL. |
| confirm | tool argument | boolean | yes to apply | must be true to apply | absent (preview only) | Without true the server returns a preview and changes nothing. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "set_integration_defaults",
  "arguments": {
    "confirm": true
  }
}
```

Preview call (no `confirm`, nothing changes, per Security and Access):

```json
{
  "tool": "set_integration_defaults",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| preview when confirm is absent | unconfirmed |
| result when confirm is true | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| preview returned, no change | `confirm: true` missing | Repeat the call with `confirm: true` once you agree with the preview | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_ga_properties`, `list_gsc_sites`, `set_ga_property`.
- Side effects and limits: changes data only when confirm is true; logged in the audit trail. Idempotency and events are not stated in the docs.

# Settings

## `get_settings`

**Purpose.** Use this to read company settings.

Type: read-only. Docs description: "Read company settings, with an optional key prefix filter"

### When to use

- Use when you want to read company settings.
- Do not use when: You want to change a setting: use update_settings.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| key prefix | tool argument | string | no | not stated | all settings | Filters to keys starting with the prefix. The changelog says OAuth tokens are hidden in this tool. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_settings",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "get_settings",
  "arguments": {
    "key_prefix": "<key_prefix>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| settings keys and values | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `update_settings`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `update_settings`

**Purpose.** Use this to upsert a single settings key.

Type: write, confirm-gated. Docs description: "Upsert a single settings key"

### When to use

- Use when you want to upsert a single settings key.
- Do not use when: You want to read settings: use get_settings. Only one key per call.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| key | tool argument | string | yes | not stated | not stated | Settings key to write. |
| value | tool argument | not stated | yes | not stated | not stated | New value. |
| confirm | tool argument | boolean | yes to apply | must be true to apply | absent (preview only) | Without true the server returns a preview and changes nothing. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "update_settings",
  "arguments": {
    "key": "<key>",
    "value": "<value>",
    "confirm": true
  }
}
```

Preview call (no `confirm`, nothing changes, per Security and Access):

```json
{
  "tool": "update_settings",
  "arguments": {
    "key": "<key>",
    "value": "<value>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| preview when confirm is absent | unconfirmed |
| result when confirm is true | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| preview returned, no change | `confirm: true` missing | Repeat the call with `confirm: true` once you agree with the preview | stated in docs |
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_settings`.
- Side effects and limits: changes data only when confirm is true; logged in the audit trail. Idempotency and events are not stated in the docs.

# Research

## `reddit_scout_search`

**Purpose.** Use this to read cached Reddit Scout analyses.

Type: read-only. Docs description: "Cached Reddit Scout analyses, optionally for one keyword"

### When to use

- Use when you want to read cached Reddit Scout analyses.
- Do not use when: You want threads for a GEO cluster: use get_cluster_reddit_threads.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| keyword | tool argument | string | no | not stated | all cached analyses | Narrows to one keyword. |

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "reddit_scout_search",
  "arguments": {}
}
```

Realistic (optional arguments added, names unconfirmed):

```json
{
  "tool": "reddit_scout_search",
  "arguments": {
    "keyword": "<keyword>"
  }
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| cached Reddit Scout analyses | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `get_cluster_reddit_threads`, `get_keyword_volume`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

## `get_keyword_volume`

**Purpose.** Use this to read cached monthly search volume (Ahrefs) for your topic keywords.

Type: read-only. Docs description: "Cached monthly search volume (Ahrefs) for your topic keywords"

### When to use

- Use when you want to read cached monthly search volume (Ahrefs) for your topic keywords.
- Do not use when: You want Search Console performance: use get_gsc_data.

### Request

MCP tool call over POST to https://app.infrasity.com/api/mcp, authenticated by your OAuth session (handled by the MCP client). Parameter names marked not stated are guesses.

### Parameters

The docs list no inputs for this tool. Whether it takes none is not stated.

### Example

Not verified. Constructed from the docs description, not captured from the server.

Minimal (required arguments only, key names unconfirmed unless listed above):

```json
{
  "tool": "get_keyword_volume",
  "arguments": {}
}
```

### Response

Response schema not in docs. Fields below are taken from the description sentence and are all unconfirmed. Which may be absent is not stated.

| Field or content | Status |
|---|---|
| monthly search volume per topic keyword | unconfirmed |

Example body: none shown, because no field names are documented and inventing a JSON body would imply a schema. Not verified.

### Errors

| Code or message | Cause | Caller fix | Status |
|---|---|---|---|
| 404 on the MCP endpoint | MCP_ENABLED is off on the server | Ask your Content Hub contact to enable MCP | stated in docs (endpoint-level, not tool-specific) |
| rate limit hit (status and body not stated) | More than 120 calls per minute or 2,000 per hour on the connection | Wait and retry | limit stated; error shape not stated |

Other tool-specific error codes: not in docs, not verified.

### Related

- Related tools: `list_topics`, `reddit_scout_search`.
- Side effects and limits: logged in the audit trail. Idempotency and events are not stated in the docs.

# Spec gaps that blocked complete documentation

1. No input schema for any tool. Parameter names, types, required flags, constraints and defaults are not documented for almost every tool, apart from the literal names `confirm`, `live_check`, `audit_type`, `stale_after_days` and the three `decide_distribution_recommendation` action values. Needed: the tools/list output (name, description, inputSchema) from the server.
2. No response schema or sample response for any tool. Every response field list here is derived from a description sentence. Needed: captured responses from a sandbox or a real account, with sensitive data removed.
3. No per-tool error list. Only these are documented: preview without confirm, "not enabled" (Distribution), "not found" (Scope), 404 when MCP_ENABLED is off, 405 for GET and DELETE. The rate-limit error status and body are not documented. The changelog mentions structured errors for GEO write tools without showing them.
4. The wire format is not documented (JSON-RPC envelope, headers, session handling, protocol version). Docs only say POST. I did not infer it.
5. Pagination for list_topics is mentioned with no parameter names, page size or cursor format. Also unstated: sort order of other lists.
6. Create and update field lists are missing for create_topic, update_topic, update_sprint, create_geo_cluster (including "a per-call maximum" and prompt length limits mentioned in the changelog without numbers).
7. Identifier types (sprint, topic, cluster, recommendation) are not stated: id, slug or name. list_geo_clusters is said to return slugs.
8. Date format for create_sprint is not stated.
9. check_distribution_llm_citation is asynchronous, but how to retrieve its result is not stated.
10. Whether get_geo_dashboard, get_geo_listicles and similar tools take a cluster filter is not stated (only get_geo_overview is stated to).
11. Idempotency is stated only for add_geo_cluster_prompts (duplicates are skipped). Nothing is stated for other writes, including create_sprint and create_topic retried after a timeout.
12. Cache age is not stated for most cached tools, apart from the 24-hour cache on get_cluster_reddit_threads and the 90-day window in get_geo_engines.
13. No tool annotations list. The FAQ says clients see a destructive hint on destructive tools but not which tools carry it.
14. The docs say "Distribution is currently available to Infrasity accounts only", so those and Scope tools cannot be used by customers; their pages are written from the description only.

# Not verified

- Every example in this file. Nothing was sent to the server.
- That the tool list matches the live site today: I used the local copy of the docs page, dated by the run, and did not open the live page.
- Parameter location and names marked not stated.
- Counts: 79 tools in the catalog table (computed from the file), of which 15 are marked as changing data and 7 enforce confirm.
