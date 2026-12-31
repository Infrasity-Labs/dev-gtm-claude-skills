# Content Hub MCP use cases: recipes that chain tools

Run on: the public docs at https://app.infrasity.com/docs, 2026-12-31. Sources used: docs/mcp-integrations/ (overview, available-tools, security-and-access, connecting-claude-desktop, faq-and-troubleshooting), docs/guides/weekly-ai-visibility-review.md, docs/guides/close-a-content-gap.md, docs/dev-intelligence/, docs/geo-dashboard/, plus the public file https://app.infrasity.com/docs/.well-known/mcp/server-card.json (opened; it lists no tools, only server info, OAuth scheme and the scope `mcp:full`).

## Read this first: status of every example

**Nothing here is verified.** The server could not be called (no sign-in, no POST to /api/mcp). All code is **constructed**: the tool names, the confirm flag and a few arguments come from the docs, but the docs publish no input or output schemas. So:

- Tool names are exact, copied from Available Tools.
- Argument names that the docs state are used as written: `confirm`, `live_check`, `audit_type` (`domain`, `page`, `docs`, `auto`), `stale_after_days`, "exact prompt text" for `get_geo_prompt_detail`, and, for `create_sprint`, name, start date, end date, goal notes (the field spellings are not documented).
- Every other argument is a placeholder written `<<GUESS: ...>>`. Check it against the real `tools/list` response before use.
- Response field names are never documented. Where one response feeds the next call, the recipe says which value you read (in words) and the code reads it through a helper `pick(...)` that you must point at the real field. Treat them as unknown.
- The MCP wire format (JSON-RPC `tools/call` over HTTP POST) is the standard Model Context Protocol, not something these docs show. The docs only say the endpoint accepts POST (GET and DELETE return 405) and that the server card says transport `streamable-http`, protocol version `2025-06-18`.

## Authentication and scopes (applies to every recipe)

- Endpoint: `https://app.infrasity.com/api/mcp`, POST only. It returns 404 when MCP is off on the server (`MCP_ENABLED`).
- Auth is OAuth. The docs say there is no API key. The server card lists one scope: `mcp:full`. The docs describe no finer permissions, so a connected app gets every tool its account is allowed to use.
- Access tokens are short-lived and refresh silently for up to 30 days; after that, or after Revoke, the user signs in again.
- Account limits: Distribution tools need Distribution enabled (Infrasity accounts only today); Scope tools are Infrasity accounts only and return "not found" otherwise. None of the recipes below need either, except one optional step marked clearly.
- Gap: the docs do not say how a script (not an interactive client such as Claude Desktop) obtains and refreshes a token. The code below takes a token from `CONTENTHUB_TOKEN` and does not show the OAuth flow. Ask the owner whether non-interactive clients are supported.
- Rate limit: 120 calls per minute and 2,000 per hour per connection (documented). Every call is audit-logged server-side (documented).
- Data freshness: reads come from regularly synced tables, not live calls. Live exceptions: `run_geo_audit` always, `get_cluster_reddit_citations` unless `live_check` is `false`.

## Step 1: candidate jobs, ranked

Evidence note: no sales notes, tickets or design-partner calls were provided. Rank 1 to 3 comes from what the docs themselves give workflow guides for (the two Guides pages are the only multi-step routines the docs publish and the user named them). Everything else is **assumed**, not researched demand. Do not quote this ranking as customer evidence.

| Rank | Job (in the user's words) | Basis | Needs only documented tools? |
|---|---|---|---|
| 1 | Run my weekly AI visibility review | Documented guide (weekly-ai-visibility-review); named by the user | Mostly (some guide steps have no tool, see gaps) |
| 2 | Close a content gap | Documented guide (close-a-content-gap); named by the user | Partly |
| 3 | Check who is citing me and where | Named by the user; assumed frequent | Yes for GEO citations; no for Dev Intelligence |
| 4 | Report last sprint's results | Assumed | Yes (`get_sprint_performance`, `get_sprint_metrics`) |
| 5 | Find stale pages to refresh | Assumed; Freshness is in the weekly guide | Yes (`get_freshness_audit`) |
| 6 | Audit a page before I publish | Assumed; appears in the gap guide | Yes (`run_geo_audit`) |
| 7 | Set up a new sprint with topics | Assumed; shown in the MCP overview example prompt | Yes (`create_sprint`, `create_topic`) |
| 8 | Check which AI engines send traffic | Assumed | Yes (`get_ga_ai_referrers`) |

Recipes 4 to 8 are not written. The top 3 follow.

## Index

| # | Job | Tools chained | Difficulty |
|---|---|---|---|
| R1 | [Weekly AI visibility review](#r1-weekly-ai-visibility-review) | `get_geo_overview`, `list_geo_recommendations`, `list_citation_domains`, `list_geo_competitors`, `get_ga_ai_referrers`, `get_freshness_audit` | Medium (read-only, 6 calls, no writes) |
| R2 | [Close a content gap](#r2-close-a-content-gap) | `list_geo_clusters`, `get_cluster_prompt_breakdown`, `get_geo_prompt_detail`, `run_geo_audit`, `list_sprints`, `create_topic`, then later `get_cluster_citation_trends` | Hard (writes data, needs ids from earlier responses, polling over days) |
| R3 | [Check citations](#r3-check-citations) | `list_geo_clusters`, `get_cluster_citation_trends`, `get_cluster_prompt_breakdown`, `get_geo_prompt_detail`, `list_citation_domains`, `get_cluster_reddit_citations`, `get_pub_ai_overviews` | Medium (read-only, 1 live-call option) |

Spec gaps that affect these recipes are listed in section "Spec gaps" at the end.

## Shared client code (constructed, not verified)

Used by all examples. The MCP session handshake (`initialize`, `notifications/initialized`) is standard MCP, not documented in these docs.

```bash
# bash: placeholders in <<...>>
export CONTENTHUB_MCP="https://app.infrasity.com/api/mcp"
export CONTENTHUB_TOKEN="<<OAuth access token, source not documented>>"

# 1) initialize (standard MCP; server card says protocolVersion 2025-06-18)
curl -sS -D /tmp/mcp.hdr "$CONTENTHUB_MCP" \
  -H "Authorization: Bearer $CONTENTHUB_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"recipe-test","version":"0"}}}'
# If the response carries an Mcp-Session-Id header, send it on later calls (standard MCP; not in these docs).

# 2) list the real tool schemas: do this before trusting any argument name below
curl -sS "$CONTENTHUB_MCP" -H "Authorization: Bearer $CONTENTHUB_TOKEN" \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'
```

```python
# Python 3, official `mcp` package (constructed). Run: pip install mcp
import asyncio, os, json
from mcp import ClientSession
from mcp.client.streamable_http import streamablehttp_client

URL = "https://app.infrasity.com/api/mcp"
HEADERS = {"Authorization": f"Bearer {os.environ['CONTENTHUB_TOKEN']}"}  # token source: see Authentication

async def call(session, tool, args=None):
    """Call one tool, return parsed JSON if the text content is JSON, else the raw text."""
    res = await session.call_tool(tool, args or {})
    if res.isError:
        raise RuntimeError(f"{tool} failed: {[c.text for c in res.content if hasattr(c, 'text')]}")
    text = "".join(c.text for c in res.content if hasattr(c, "text"))
    try:
        return json.loads(text)
    except ValueError:
        return text          # [NOT VERIFIED] the docs do not say the result is JSON

def pick(obj, *path):
    """Read a nested value. Replace the paths used below with the real field names from a live response."""
    for p in path:
        obj = obj[p]
    return obj

async def main():
    async with streamablehttp_client(URL, headers=HEADERS) as (r, w, _):
        async with ClientSession(r, w) as session:
            await session.initialize()
            await run(session)   # defined per recipe below

# asyncio.run(main())
```

Rate-limit guard used by recipes (documented limits: 120 per minute, 2,000 per hour):

```python
import time
_calls = []
async def throttled(session, tool, args=None):
    now = time.time()
    _calls[:] = [t for t in _calls if now - t < 60]
    if len(_calls) >= 100:                       # headroom under 120/min
        time.sleep(60 - (now - _calls[0]))
    _calls.append(time.time())
    return await call(session, tool, args)
```

---

## R1: Weekly AI visibility review

### Goal
Do the documented weekly routine from a chat or script: read the headline numbers, find the biggest gap, see who wins instead, check AI referral traffic, list stale content, and end with 1 to 3 candidate sprint topics. Source routine: docs/guides/weekly-ai-visibility-review.md. Read-only; nothing is changed.

### Prerequisites
- Connected MCP client with OAuth (scope `mcp:full`); MCP enabled on the server.
- At least one GEO cluster with scans, and GA4 connected for the referral step (docs/integrations/connect-ga4.md). Without GA4, step 5 has no data.
- Which steps of the guide have no tool (spec gaps, so not in the sequence): **Scan health pill** (step 2 of the guide), **Referrals page crawler visits** (step 5 of the guide; only `get_ga_ai_referrers` is close and it is GA4 referrer traffic, not crawler visits), **Real change / Within noise chip**, and **Add to Sprint** from Freshness (use R2's `create_topic` instead). Say so in the report; do not pretend the tools cover these.

### Sequence

```
Caller            Content Hub MCP (POST /api/mcp)
  |--1 get_geo_overview ---------->|  headline, KPIs vs previous period, moved prompts, actions
  |<-- cluster names / slugs ------|
  |--2 list_geo_recommendations -->|  prioritized content-gap recommendations
  |--3 list_citation_domains ----->|  who is cited
  |--3b list_geo_competitors ----->|  share % and mentions
  |--4 get_ga_ai_referrers ------->|  cached AI referrer traffic
  |--5 get_freshness_audit ------->|  stale topics (stale_after_days)
  |  combine locally -> 1-3 topic candidates (feeds R2)
```

Data passed forward: the cluster slug from step 1 (or `list_geo_clusters`) filters steps 2 and 3 if you want one cluster; the stale topic titles from step 5 are matched against the weak cluster from step 1. Steps 1 to 5 are independent reads so steps 2 to 5 can run in parallel; keep within 120 calls per minute. No polling, no idempotency concern (all reads). Retry only on rate-limit errors (see Failures).

### Code (constructed, not verified)

```python
async def run(session):
    overview = await throttled(session, "get_geo_overview", {})          # [NOT VERIFIED] argument names unknown; docs say it can be filtered to one cluster and to engines
    weak_cluster = pick(overview, "<<GUESS: field naming the weakest cluster>>")

    recs = await throttled(session, "list_geo_recommendations", {})      # <<GUESS: optional cluster filter>>
    domains = await throttled(session, "list_citation_domains", {})
    comps = await throttled(session, "list_geo_competitors", {})
    ai_refs = await throttled(session, "get_ga_ai_referrers", {})        # <<GUESS: date range args>>
    stale = await throttled(session, "get_freshness_audit", {"stale_after_days": 90})
    # 90 matches the guide's "Stale = published 90 or more days ago"; the tool default is 180 (both documented).

    report = {
        "headline": overview, "weak_cluster": weak_cluster,
        "top_recommendations": recs, "winning_domains": domains, "competitors": comps,
        "ai_referrers": ai_refs, "stale_topics": stale,
    }
    print(json.dumps(report, indent=2)[:4000])
    # Human step: pick 1 to 3 topics from top_recommendations; continue with R2 for each.
```

Chat version (what the MCP overview shows users doing): ask the assistant, "Show me the GEO dashboard", then "Which topics are stale, older than 6 months?" The first matches `get_geo_overview` or `get_geo_dashboard`; the second matches `get_freshness_audit` (180 days is the documented default, about 6 months).

### Failures (3 most likely)

| # | Failure | Detect | Recover |
|---|---|---|---|
| 1 | Endpoint returns 404 | HTTP 404 on POST. Docs: means `MCP_ENABLED` is off, and the Settings card shows Disabled | Do not retry. Ask the Content Hub contact whether MCP is enabled for the workspace |
| 2 | Rate limit hit (120/min or 2,000/hour) | Error or throttling response. The docs say only "wait a moment and try again"; the status code and error body are not documented | Back off for 60 seconds; the `throttled` helper stays under 100 per minute. Do not loop on a failing call |
| 3 | Empty or stale data (no scans, GA4 not connected, sync lag) | Empty arrays, zero counts, or dates older than the review window. Docs: reads come from regularly synced tables, not live | Check Settings > Integrations and the cluster's last scan in the UI; state data age in the report. Do not treat zeros as "no traffic" |

Not verified: exact error codes and bodies for 1 to 3 beyond what is quoted above.

### Production notes
- Scope: `mcp:full` only; all calls here are reads and need no `confirm`.
- Rate: this recipe uses 6 calls, well below 120 per minute. Weekly scheduling is not provided by the server ("No scheduled automation"): run it from your own scheduler or by hand, and expect each run to need a valid OAuth token (30-day refresh window; a weekly run keeps it alive, a skipped month does not).
- Pagination: undocumented for GEO tools. `list_topics` is the only tool the docs say paginates.
- Timeouts: none of these are documented as slow. Only `run_geo_audit` (20 to 60 seconds for domain and docs audits) and `get_cluster_reddit_citations` (live check) are slow.
- Log: tool name, date range, cluster, call time, and the data age you saw. The server already logs every call; keep your own log for report reproducibility.

### Links
Guide: [/guides/weekly-ai-visibility-review](https://app.infrasity.com/docs/guides/weekly-ai-visibility-review). Tools: [Available Tools](https://app.infrasity.com/docs/mcp-integrations/available-tools), [Security & Access](https://app.infrasity.com/docs/mcp-integrations/security-and-access). Next recipe: R2.

---

## R2: Close a content gap

### Goal
Take one weak prompt from the GEO data to a planned topic, check the existing page, and later verify the citation trend. Source routine: docs/guides/close-a-content-gap.md. This recipe **writes data** (`create_topic`).

### Prerequisites
- Connected client (`mcp:full`).
- A GEO cluster with prompts, and at least one sprint (or create one with `create_sprint`, which also has no server-side confirm).
- Know that `create_topic` runs immediately with no server confirmation (documented). Show the user the topic title and sprint before calling it.
- Spec gaps (not in the sequence): no tool to read a prompt by id (`get_geo_prompt_detail` needs the **exact prompt text**), no tool to link a created topic to the prompt (the UI's **Add to sprint** button on Prompt Detail does that, the docs list no equivalent argument on `create_topic`), no tool to record the published URL on a topic except possibly `update_topic` (its fields are not documented), and no tool for **Single Page Audit** by name (use `run_geo_audit` with `audit_type: "page"`, which exists).

### Sequence

```
Caller                          Content Hub MCP
  |--1 list_geo_clusters ---------->|  -> cluster slug
  |--2 get_cluster_prompt_breakdown(slug) -->|  -> prompts with citation rate, rank, rank change
  |  choose a prompt with 0% / dropped; copy its EXACT text
  |--3 get_geo_prompt_detail(prompt text) -->|  -> why you are losing, suggested fix, who is cited
  |--4 run_geo_audit(url, audit_type=page) ->|  LIVE; can be slow; (20-60s for domain/docs audits)
  |--5 list_sprints --------------->|  -> sprint id (most recent first)
  |  human confirms title + sprint
  |--6 create_topic(title, sprint) ->|  runs at once; NOT idempotent
  |   ... publish, wait several scans (days) ...
  |--7 get_cluster_citation_trends(slug) ->|  poll weekly, compare trend
```

Data passed forward: cluster slug (1 to 2, 7); exact prompt text (2 to 3); an existing page URL you already know for the topic (to 4); sprint id (5 to 6). Polling: step 7 only, at the cadence of scans, not minutes: the docs say judge the trend over multiple runs. Retries: steps 1 to 5 and 7 are safe to retry; **step 6 is not idempotent**: a blind retry after a timeout can create a duplicate topic. Before retrying, call `list_topics` with a search filter (documented filters: status, sprint, content hub, search, MSV range) and look for the title.

### Code (constructed, not verified)

```python
async def run(session):
    clusters = await throttled(session, "list_geo_clusters")
    slug = pick(clusters, 0, "<<GUESS: slug field>>")          # docs say list_geo_clusters returns slugs, names, target domains

    breakdown = await throttled(session, "get_cluster_prompt_breakdown", {"<<GUESS: cluster arg>>": slug})
    weak = [p for p in pick(breakdown, "<<GUESS: prompts list>>")
            if pick(p, "<<GUESS: citation rate field>>") == 0]
    prompt_text = pick(weak, 0, "<<GUESS: prompt text field>>")   # must be the exact text

    detail = await throttled(session, "get_geo_prompt_detail", {"<<GUESS: prompt arg>>": prompt_text})
    print("Why losing / suggested fix:", json.dumps(detail, indent=2)[:2000])

    existing_url = os.environ.get("EXISTING_PAGE_URL")          # your own page, if any
    if existing_url:
        audit = await throttled(session, "run_geo_audit",
                                {"<<GUESS: url arg>>": existing_url, "audit_type": "page"})
        print("Audit:", json.dumps(audit, indent=2)[:2000])

    sprints = await throttled(session, "list_sprints")           # most recent first (documented)
    sprint_id = pick(sprints, 0, "<<GUESS: id field>>")

    title = input(f"Topic title for sprint {sprint_id} [{prompt_text}]: ") or prompt_text
    if input("Create this topic now? (no server confirm) y/N ") == "y":
        created = await throttled(session, "create_topic",
                                  {"title": title, "<<GUESS: sprint arg>>": sprint_id})
        print("Created:", created)                              # author comes from your account (documented)
```

Verification, run weekly after publishing:

```python
trend = await throttled(session, "get_cluster_citation_trends", {"<<GUESS: cluster arg>>": slug})
# Compare the cluster's citation rate over several scans, per engine. One run is not evidence;
# "Within noise" is a UI label with no matching tool field documented.
```

Curl form of one call (constructed; session header handling as in "Shared client code"):

```bash
curl -sS "$CONTENTHUB_MCP" -H "Authorization: Bearer $CONTENTHUB_TOKEN" \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"list_geo_clusters","arguments":{}}}'
```

### Failures (3 most likely)

| # | Failure | Detect | Recover |
|---|---|---|---|
| 1 | `get_geo_prompt_detail` finds no prompt: text not exact (extra space, rephrased, other cluster) | Error or empty result; docs require exact prompt text | Copy the text straight from step 2's response without editing; do not type it. Re-run step 2 if the cluster was re-scanned |
| 2 | `run_geo_audit` is slow or times out (domain and docs audits take 20 to 60 seconds, always live) | Client timeout, no result | Set a client timeout of at least 90 seconds. For a single page use `audit_type: "page"`. To avoid a repeat live run, `get_geo_audit` returns the most recent cached result for the URL (documented) |
| 3 | Duplicate topic after a retry of `create_topic` (no server confirm, no idempotency key documented) | `list_topics` with search shows two rows with the same title | Check before any retry. Remove the extra with `delete_topic` only through the confirm flow: first call returns a preview, second call with `confirm: true` deletes. Show the user the preview |

Also possible but not ranked: moving a topic with `move_topic` (no confirm); wrong sprint id, so check `get_sprint` before writing. Error names and codes are not documented; the failure descriptions above rely on the documented behavior only.

### Production notes
- Scope: `mcp:full`. Write tools: `create_topic`, `move_topic` run with no server confirm; `update_topic`, `delete_topic` need `confirm: true` (the first call returns a preview and changes nothing).
- Rate: about 8 calls per gap; stay under 120 per minute. A loop over many prompts can hit 2,000 per hour; cap prompts per run.
- Timeouts: 90 s for `run_geo_audit`; others use your client default.
- Pagination: `get_cluster_prompt_breakdown` pagination is undocumented; check whether large clusters truncate.
- Log: prompt text, cluster slug, created topic id (from the response), sprint id, who approved. This is your only duplicate-protection record because no idempotency key is documented.

### Links
Guide: [/guides/close-a-content-gap](https://app.infrasity.com/docs/guides/close-a-content-gap); [Prompt Detail](https://app.infrasity.com/docs/geo-dashboard/prompt-detail); [Single Page Audit](https://app.infrasity.com/docs/geo-dashboard/aeo-audit/single-page-audit); [Sprints](https://app.infrasity.com/docs/content-planning/sprints). Previous recipe: R1.

---

## R3: Check citations

### Goal
Answer "are AI engines citing us, on which prompts, from which sources, and where did it change?" for one GEO cluster, using only citation data the MCP server exposes.

Scope boundary: the product's **Dev Intelligence** tabs (Citation Check on Perplexity Sonar, Agent Citations on Claude/GPT) have **no MCP tool** in Available Tools. This recipe does not cover them; it is listed under spec gaps. The only citation-checking tool that triggers a new run is `check_distribution_llm_citation`, which needs Distribution (Infrasity accounts only today) and is marked optional below.

### Prerequisites
- Connected client (`mcp:full`).
- A GEO cluster with scans.
- Optional step 6 only: Distribution enabled on the account, otherwise a "not enabled" error.

### Sequence

```
Caller                              Content Hub MCP
  |--1 list_geo_clusters ---------------->|  -> slug
  |--2 get_cluster_citation_trends(slug) ->|  rate per engine, rank distribution
  |--3 get_cluster_prompt_breakdown(slug) ->|  -> prompts with the worst rank change
  |--4 get_geo_prompt_detail(exact text) ->|  who gets cited, per-engine result
  |--5 list_citation_domains ------------->|  external domains cited
  |--5b get_cluster_reddit_citations(slug, live_check=false) ->|  cache-only; omit flag to live-check
  |--5c get_pub_ai_overviews ------------->|  cached AI Overview appearances for tracked URLs
  |--6 (optional) check_distribution_llm_citation ->| ASYNC; poll for result with get_distribution_scans / get_distribution_recommendation
```

Data passed forward: cluster slug (1 to 2, 3, 5b); the exact prompt text from step 3 (to 4). Polling and retries: all reads (1 to 5c) are safe to repeat. `get_cluster_reddit_citations` live-checks the top threads against Reddit by default; use `live_check: false` for repeatable, fast, cache-only reads (documented). Step 6 is asynchronous (documented) but the docs do not say what it returns or how to fetch the result; the recipe suggests reading the recommendation again with `get_distribution_recommendation` (by id), which is **assumed**, marked not verified. It also changes data, with no server confirm, so do not retry blindly.

### Code (constructed, not verified)

```python
async def run(session):
    clusters = await throttled(session, "list_geo_clusters")
    slug = pick(clusters, 0, "<<GUESS: slug field>>")

    trends = await throttled(session, "get_cluster_citation_trends", {"<<GUESS: cluster arg>>": slug})
    breakdown = await throttled(session, "get_cluster_prompt_breakdown", {"<<GUESS: cluster arg>>": slug})

    # Prompts that lost rank: the docs say the breakdown has current rank, previous rank and rank change
    worst = sorted(pick(breakdown, "<<GUESS: prompts list>>"),
                   key=lambda p: pick(p, "<<GUESS: rank change field>>"))[:3]

    details = []
    for p in worst:
        text = pick(p, "<<GUESS: prompt text field>>")
        details.append(await throttled(session, "get_geo_prompt_detail", {"<<GUESS: prompt arg>>": text}))

    domains = await throttled(session, "list_citation_domains")
    reddit = await throttled(session, "get_cluster_reddit_citations",
                             {"<<GUESS: cluster arg>>": slug, "live_check": False})
    overviews = await throttled(session, "get_pub_ai_overviews")

    print(json.dumps({"trends": trends, "worst_prompts": details,
                      "domains": domains, "reddit": reddit, "ai_overviews": overviews}, indent=2)[:6000])
```

Curl, cache-only Reddit read (constructed):

```bash
curl -sS "$CONTENTHUB_MCP" -H "Authorization: Bearer $CONTENTHUB_TOKEN" \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":20,"method":"tools/call","params":{"name":"get_cluster_reddit_citations","arguments":{"<<GUESS: cluster arg>>":"<<slug>>","live_check":false}}}'
```

### Failures (3 most likely)

| # | Failure | Detect | Recover |
|---|---|---|---|
| 1 | Distribution step returns "not enabled" | Error mentioning not enabled (documented wording: "not enabled") on `check_distribution_llm_citation` | Skip step 6; the other steps are unaffected. Distribution is Infrasity accounts only today |
| 2 | `get_cluster_reddit_citations` slow or failing because of live Reddit checks | Long call, upstream error | Pass `live_check: false` for a cache-only read. For per-prompt threads without live calls use `get_cluster_reddit_threads` (24-hour cache) |
| 3 | A "0 citations" result is read as "our docs are broken" | Citation rate 0 for a prompt or cluster | Not a defect by itself: check **who** is cited via `get_geo_prompt_detail` and `list_citation_domains` first. For Dev Intelligence the docs warn the same: Citation Check counts only your docs domain and Agent Citations tests training-data recall |

### Production notes
- Scope: `mcp:full`; steps 1 to 5c are reads. Step 6 changes data and has no confirm.
- Rate: 7 to 10 calls per run. A script looping over every cluster multiplies this; keep under 120 per minute and 2,000 per hour per connection.
- Freshness: all reads are cached and synced, not live (except Reddit by default). Record the scan date from the response before comparing weeks.
- Pagination: undocumented for these tools.
- Log: cluster slug, prompt text, engines, whether `live_check` was on, data date.

### Links
[Prompt Detail](https://app.infrasity.com/docs/geo-dashboard/prompt-detail); [Sources](https://app.infrasity.com/docs/geo-dashboard/citation-domains); [Engines](https://app.infrasity.com/docs/geo-dashboard/engines); [Citation Check](https://app.infrasity.com/docs/dev-intelligence/citation-check) (UI only); [Agent Citations](https://app.infrasity.com/docs/dev-intelligence/agent-citations) (UI only); [Available Tools](https://app.infrasity.com/docs/mcp-integrations/available-tools).

---

## Recipe index page and back-links to add on tool pages

There are no per-endpoint pages for MCP tools; the catalog is one page. Add:

**Page to create:** `mcp-integrations/recipes` ("MCP recipes"), listing R1 to R3 with the table above. Add it to the nav under MCP Integrations and to `llms.txt`.

**Back-links to add (suggested):**

| Existing page | Add |
|---|---|
| mcp-integrations/available-tools (Companies/Sprints/Topics/GEO tables) | A "Used in recipes" column or footer: `get_geo_overview`, `list_geo_recommendations`, `get_freshness_audit` link to R1; `get_cluster_prompt_breakdown`, `get_geo_prompt_detail`, `run_geo_audit`, `create_topic` link to R2; `get_cluster_citation_trends`, `get_cluster_reddit_citations`, `get_pub_ai_overviews` link to R3 |
| mcp-integrations/overview | Under "What you can do with it", link to the recipes page |
| guides/weekly-ai-visibility-review | "Do this through an assistant" link to R1 |
| guides/close-a-content-gap | Same, link to R2 |
| geo-dashboard/prompt-detail | Link to R2 and R3 |
| dev-intelligence/citation-check, agent-citations | A note that these tabs have no MCP tool; link to R3 for GEO citations |

## Spec gaps found while writing (each kept out of the sequences)

1. No input or output schemas are published for any of the 79 tools in the Available Tools tables, so all argument and field names except those listed above are guesses. The server card lists no tools. Fix: publish `tools/list` output, or a schema table per tool.
2. No documented way to get a token for a non-interactive script (OAuth flow, client registration, refresh), so scheduled reviews cannot be set up from the docs. The Overview says there is no scheduled automation.
3. Error responses are undocumented: the only specific cases are HTTP 404 (MCP off), 405 (GET/DELETE), "not enabled" (Distribution), "not found" (Scope), and the rate limit (no status code given).
4. No tool for: reading a prompt by id; linking a topic to a prompt; scan health; the Real change / Within noise flag; crawler visits on Referrals; Dev Intelligence (Citation Check, Agent Citations, Agent Analytics, Agent Benchmark); Single Page Audit by that name (`run_geo_audit` is the nearest).
5. No documented idempotency key on `create_topic`, `create_sprint`, `create_geo_cluster` (the last two are documented only as running immediately; `add_geo_cluster_prompts` is documented as skipping duplicates).
6. Pagination is documented only for `list_topics`.
7. `check_distribution_llm_citation` is asynchronous but the docs do not say how to read its result.

## Not verified
- Every code block, argument, response field and call count.
- That the server accepts a bearer token from a script, and the session handshake details.
- Customer demand for the ranked jobs (assumed; no evidence provided). Provide sales notes, tickets or design-partner call notes to replace the assumed ranking.
